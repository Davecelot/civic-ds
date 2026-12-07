import { html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { keyed } from 'lit/directives/keyed.js';
import { styleMap } from 'lit/directives/style-map.js';

import { illustrations } from '../../../generated/illustration/registry.js';
import { illustrationStyles } from './Illustration.styles';

const TAG = 'civic-illustration';

// Box proportions for an id the registry doesn't know, so the empty box still matches its kind (Q3).
const FALLBACK_RATIO = { pictogram: '1 / 1', spot: '3 / 2' } as const;

// Owned by the template, so the asset file can't override them.
const OWN = new Set(['part', 'aria-hidden', 'focusable', 'data-flip-rtl', 'xmlns']);

const parsed = new Map<string, SVGSVGElement | null>();

function parse(markup: string): SVGSVGElement | null {
  if (!parsed.has(markup)) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    const root = template.content.firstElementChild;
    parsed.set(markup, root instanceof SVGSVGElement ? root : null);
  }
  return parsed.get(markup) ?? null;
}

const ratioOf = (viewBox: string) => {
  const [, , w, h] = viewBox.split(/[\s,]+/).map(Number);
  return w && h ? `${w} / ${h}` : null;
};

export class CivicIllustration extends LitElement {
  static override styles = illustrationStyles;

  @property({ reflect: true }) asset = '';

  @property({ reflect: true }) size: 'small' | 'medium' | 'large' | 'fluid' = 'medium';

  @property() label?: string;

  @state() private source: SVGSVGElement | null = null;

  private readonly internals = this.attachInternals();

  private get entry() {
    return illustrations[this.asset];
  }

  private get kind() {
    return this.entry?.kind ?? (this.asset.startsWith('spot/') ? 'spot' : 'pictogram');
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>) {
    if (this.label) {
      this.setAttribute('role', 'img');
      this.setAttribute('aria-label', this.label);
      this.removeAttribute('aria-hidden');
    } else {
      this.removeAttribute('role');
      this.removeAttribute('aria-label');
      this.setAttribute('aria-hidden', 'true');
    }
    if (changed.has('asset')) this.load();
  }

  private load() {
    const kind = this.kind;
    this.internals.states.delete(kind === 'spot' ? 'pictogram' : 'spot');
    this.internals.states.add(kind);
    this.source = null;
    const entry = this.entry;
    if (!entry) {
      if (this.asset) console.warn(`civic-illustration: unknown asset "${this.asset}".`);
      return;
    }
    const requested = this.asset;
    void entry.load().then((markup) => {
      if (this.asset === requested) this.source = parse(markup);
    });
  }

  // The template owns the <svg part="art"> element; the asset's own root attributes and drawing are copied in.
  protected override updated() {
    const art = this.renderRoot.querySelector('svg[part="art"]');
    if (!art || !this.source || art.hasChildNodes()) return;
    for (const { name, value } of this.source.attributes) if (!OWN.has(name)) art.setAttribute(name, value);
    art.append(...[...this.source.childNodes].map((n) => n.cloneNode(true)));
  }

  protected override render() {
    const entry = this.entry;
    const ratio = (entry && ratioOf(entry.viewBox)) ?? FALLBACK_RATIO[this.kind];
    return html`<span part="root" style=${styleMap({ '--_ratio': ratio })}
      >${entry && this.source
        ? keyed(
            this.asset,
            html`<svg part="art" aria-hidden="true" focusable="false" ?data-flip-rtl=${entry.flipRtl}></svg>`,
          )
        : nothing}</span
    >`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicIllustration);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicIllustration;
  }
}
