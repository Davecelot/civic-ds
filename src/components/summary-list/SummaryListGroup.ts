import type { PropertyValues } from 'lit';
import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { summaryListStyles } from './SummaryList.styles';

const TAG = 'civic-summary-list-group';

/** A labelled group of rows: the label is a heading, the rows stay in the same outer list. */
export class CivicSummaryListGroup extends LitElement {
  static override styles = summaryListStyles;

  @property() label = '';

  readonly #internals = this.attachInternals();

  constructor() {
    super();
    // The group's heading gives the page a heading structure for the grouped answers;
    // level 3 is the contract's proposal (Q3), via ElementInternals like Dialog's title.
    this.#internals.role = 'heading';
    this.#internals.ariaLevel = '3';
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    if (changed.has('label')) this.#internals.ariaLabel = this.label || null;
  }

  protected override render() {
    return html`<div part="group"><span part="label">${this.label}</span><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSummaryListGroup);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSummaryListGroup;
  }
}
