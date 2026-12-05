import { html, LitElement, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';

import { stepperStyles } from './Stepper.styles';

const TAG = 'civic-stepper-step';

const CHECK = html`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

/** One step of the journey: an indicator (number or check), a label and an optional description. */
export class CivicStepperStep extends LitElement {
  static override styles = stepperStyles;

  // Where the journey stands; current adds aria-current="step" on the host.
  @property({ reflect: true }) state: 'completed' | 'current' | 'upcoming' = 'upcoming';

  // The step's position in the list, shown in the current indicator.
  #number = 0;

  override connectedCallback() {
    super.connectedCallback();
    // SB-0007: listitem semantics on the host.
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  // The step name, from the default slot only (the description slot is excluded).
  get labelText() {
  const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot:not([name])');
    return (slot?.assignedNodes({ flatten: true }) ?? [])
      .map((node) => node.textContent ?? '')
      .join('')
      .trim();
  }

  // The polite live region for "Step N of M" announcements; the owning Stepper writes it
  // here, inside the current step, so the role=list host keeps only listitem children.
  announce(text: string) {
    const region = this.shadowRoot?.querySelector('[aria-live="polite"]');
    if (region) region.textContent = text;
  }

  #updateNumber() {
    const steps = this.parentElement ? [...this.parentElement.children].filter((el) => el.localName === TAG) : [];
    const number = steps.indexOf(this) + 1;
    if (number !== this.#number) {
      this.#number = number;
      this.requestUpdate();
    }
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    if (changed.has('state')) this.setAttribute('aria-current', this.state === 'current' ? 'step' : 'false');
  }

  protected override firstUpdated() {
    // The siblings may not all be parsed when this step upgrades, so count after a frame.
    requestAnimationFrame(() => this.#updateNumber());
  }

  protected override updated(changed: PropertyValues<this>) {
    if (changed.has('state')) this.#updateNumber();
  }

  protected override render() {
    return html`<span class="head">
      <span part="indicator" aria-hidden="true">${this.state === 'completed' ? CHECK : this.state === 'current' && this.#number ? this.#number : nothing}</span
      ><span part="connector" aria-hidden="true"></span></span
    ><span part="label"><slot></slot><slot name="description"></slot></span>
    <span class="sr-only" aria-live="polite"></span>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicStepperStep);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicStepperStep;
  }
}
