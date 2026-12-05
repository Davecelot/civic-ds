import { html, LitElement } from 'lit';

import { tableStyles } from './Table.styles';

const TAG = 'civic-table-cell';

/** A data cell. */
export class CivicTableCell extends LitElement {
  static override styles = tableStyles;

  protected override willUpdate() {
    if (!this.hasAttribute('role')) this.setAttribute('role', 'cell');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicTableCell);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicTableCell;
  }
}
