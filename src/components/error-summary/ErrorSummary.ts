import type { PropertyValues } from 'lit';
import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

import { errorSummaryStyles } from './ErrorSummary.styles';

const TAG = 'civic-error-summary';

/**
 * A focusable block at the top of a form that announces validation errors and
 * lists a link to each invalid field. The items are consumer <li> elements
 * holding their own links: the component never builds or wires them (SB-0009).
 */
export class CivicErrorSummary extends LitElement {
  static override styles = errorSummaryStyles;

  @property() heading = 'There is a problem';

  @property() description = '';

  // Decided once, on first update: an author's role attribute is never overwritten.
  #managesRole?: boolean;

  readonly #internals = this.attachInternals();

  // Dev-only warning, once per element, when heading or items are empty.
  #warned = false;

  override connectedCallback() {
    super.connectedCallback();
    // The role must exist before the first render so an insertion with items is announced;
    // it is also a focusable region via tabindex=-1 (the app calls focus() after a failed submit).
    this.#managesRole ??= !this.hasAttribute('role');
    if (this.#managesRole && !this.getAttribute('role')) this.setAttribute('role', 'alert');
    if (!this.hasAttribute('tabindex')) this.setAttribute('tabindex', '-1');
  }

  protected override firstUpdated() {
    requestAnimationFrame(this.#warnIfEmpty);
  }

  protected override updated(changed: PropertyValues<this>) {
    if (changed.has('heading')) this.#warnIfEmpty();
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    // role=alert is named from the author, not from its contents, so the heading (with the
    // description when set) becomes the host's accessible name; an authored aria-label wins.
    if ((changed.has('heading') || changed.has('description')) && !this.hasAttribute('aria-label')) {
      this.#internals.ariaLabel = [this.heading, this.description].filter(Boolean).join(', ') || null;
    }
  }

  #items() {
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot');
    return slot?.assignedElements().filter((el) => el.localName === 'li') ?? [];
  }

  #warnIfEmpty = () => {
    if (this.#warned) return;
    const missing: string[] = [];
    if (!this.heading.trim()) missing.push('heading');
    if (this.#items().length === 0) missing.push('items');
    if (!missing.length) return;
    this.#warned = true;
    console.warn(`<${TAG}> has no ${missing.join(' or ')}. Set heading, and slot one <li> per invalid field.`);
  };

  protected override render() {
    return html`<div part="root">
      <p part="heading">${this.heading}</p>
      ${this.description ? html`<p part="description">${this.description}</p>` : nothing}
      <div part="items" role="list"><slot></slot></div>
    </div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicErrorSummary);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicErrorSummary;
  }
}
