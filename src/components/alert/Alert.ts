import type { PropertyValues } from 'lit';
import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { alertStyles } from './Alert.styles';

const TAG = 'civic-alert';

export type AlertFeedback = 'neutral' | 'danger';
export type AlertLayout = 'inline' | 'banner';

// SB-0137: an alert connected after the page has painted (inserted by script) plays one enter; alerts present at
// load connect before this flag is set and never animate.
let painted = false;
const markPainted = () => requestAnimationFrame(() => (painted = true));
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markPainted, { once: true });
  else markPainted();
}
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class CivicAlert extends LitElement {
  static override styles = alertStyles;

  @property({ reflect: true }) feedback: AlertFeedback = 'neutral';

  // Presentation only: the banner changes how the alert is laid out, never its role or announcement.
  @property({ reflect: true }) layout: AlertLayout = 'inline';

  // Decided once, on first update: an author's role attribute is never overwritten.
  #managesRole?: boolean;

  // The enter plays on the first connection only; moving or re-rendering does not replay it.
  #connectedBefore = false;

  #endEnter = () => this.removeAttribute('data-enter');

  override connectedCallback() {
    super.connectedCallback();
    if (!this.#connectedBefore && painted && !reducedMotion()) {
      this.setAttribute('data-enter', '');
      this.addEventListener('animationend', this.#endEnter, { once: true });
      this.addEventListener('animationcancel', this.#endEnter, { once: true });
    }
    this.#connectedBefore = true;
  }

  #syncSlots = () => {
    const assigned = (name: string) => this.shadowRoot?.querySelector<HTMLSlotElement>(`slot${name}`)?.assignedElements() ?? [];
    this.toggleAttribute('data-has-icon', assigned('[name="icon"]').length > 0);
    this.toggleAttribute('data-has-action', assigned(':not([name])').some((el) => el.localName === 'civic-alert-action'));
  };

  // The live region must exist, with its role, before content changes, so the role is set before first render.
  protected override willUpdate(changed: PropertyValues<this>) {
    this.#managesRole ??= !this.hasAttribute('role');
    if (this.#managesRole && changed.has('feedback')) this.setAttribute('role', this.feedback === 'danger' ? 'alert' : 'status');
  }

  protected override render() {
    return html`<slot name="icon" @slotchange=${this.#syncSlots}></slot><slot @slotchange=${this.#syncSlots}></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicAlert);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicAlert;
  }
}
