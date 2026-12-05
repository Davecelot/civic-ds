import type { PropertyValues } from 'lit';
import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { summaryListStyles } from './SummaryList.styles';

const TAG = 'civic-summary-list';

/** A check-your-answers list of question/answer rows, with optional change actions. */
export class CivicSummaryList extends LitElement {
  static override styles = summaryListStyles;

  @property() label = '';

  // The author's own aria-label, put back when label is cleared; null while label has not been applied.
  #authorLabel: string | null | undefined;

  override connectedCallback() {
    super.connectedCallback();
    // SB-0007: list semantics on the host, without an ol that cannot span shadow roots.
    if (!this.hasAttribute('role')) this.setAttribute('role', 'list');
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

  protected override render() {
    return html`<div part="root"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSummaryList);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSummaryList;
  }
}
