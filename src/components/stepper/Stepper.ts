import type { PropertyValues } from 'lit';
import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { stepperStyles } from './Stepper.styles';

const TAG = 'civic-stepper';
const STEP_TAG = 'civic-stepper-step';

/** A persistent list of the steps of a journey, each marked completed, current or upcoming. */
export class CivicStepper extends LitElement {
  static override styles = stepperStyles;

  @property({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';

  @property({ reflect: true }) size: 'tiny' | 'small' | 'medium' | 'large' = 'medium';

  @property() label = '';

  // The author's own aria-label, put back when label is cleared; null while label has not been applied.
  #authorLabel: string | null | undefined;

  // The announcement already in the live region; null until the first pass has recorded the
  // starting state, so page load does not announce.
  #announced: string | null = null;

  // A microtask-collapsed sync, so a burst of mutations announces the final state once.
  #syncQueued = false;

  #observer = new MutationObserver(() => this.#queueSync());

  override connectedCallback() {
    super.connectedCallback();
    // SB-0007: list semantics on the host, without an ol that cannot span shadow roots.
    if (!this.hasAttribute('role')) this.setAttribute('role', 'list');
    this.#observer.observe(this, { subtree: true, childList: true, attributes: true, attributeFilter: ['state'] });
  }

  override disconnectedCallback() {
    this.#observer.disconnect();
    super.disconnectedCallback();
  }

  get #steps() {
    return [...this.children].filter((el) => el.localName === STEP_TAG) as HTMLElement[];
  }

  #queueSync() {
    if (this.#syncQueued) return;
    this.#syncQueued = true;
    queueMicrotask(() => {
      this.#syncQueued = false;
      this.#sync();
    });
  }

  // Tracks the current step and keeps the polite live region at "Step N of M: label".
  // The live region lives in the current step's shadow root: a live region next to the
  // slot would be a non-listitem child of the role=list host, which axe rejects as an
  // unallowed owned child (deviation from the contract's "owned by the root" proposal).
  #sync() {
    const steps = this.#steps;
    const index = steps.findIndex((step) => step.getAttribute('state') === 'current');
    const text =
      index < 0
        ? ''
        : `Step ${index + 1} of ${steps.length}: ${(
            (steps[index] as HTMLElement & { labelText?: string }).labelText ?? steps[index]!.textContent ?? ''
          ).trim()}`;
    if (this.#announced === null) {
      this.#announced = text;
      return;
    }
    if (text === this.#announced) return;
    this.#announced = text;
    for (const step of steps) (step as HTMLElement & { announce?: (text: string) => void }).announce?.('');
    (steps[index] as HTMLElement & { announce?: (text: string) => void })?.announce?.(text);
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    if (changed.has('label')) {
      if (this.label) {
        if (this.#authorLabel === undefined) this.#authorLabel = this.getAttribute('aria-label');
        this.setAttribute('aria-label', this.label);
      } else if (this.#authorLabel !== undefined) {
        if (this.#authorLabel === null) this.removeAttribute('aria-label');
        else this.setAttribute('aria-label', this.#authorLabel);
        this.#authorLabel = undefined;
      }
    }
  }

  protected override firstUpdated() {
    this.#queueSync();
  }

  protected override render() {
    return html`<div part="root"><slot @slotchange=${this.#queueSync}></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicStepper);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicStepper;
  }
}
