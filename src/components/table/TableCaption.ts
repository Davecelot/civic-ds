import { html, LitElement } from 'lit';

import { tableStyles } from './Table.styles';

const TAG = 'civic-table-caption';

/** The caption of a table. */
export class CivicTableCaption extends LitElement {
  static override styles = tableStyles;

  protected override willUpdate() {
    if (!this.hasAttribute('role')) this.setAttribute('role', 'caption');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicTableCaption);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicTableCaption;
  }
}
