import { html, LitElement } from 'lit';

import { tableStyles } from './Table.styles';

const TAG = 'civic-table-footer';

/** The footer row group. */
export class CivicTableFooter extends LitElement {
  static override styles = tableStyles;

  protected override willUpdate() {
    if (!this.hasAttribute('role')) this.setAttribute('role', 'rowgroup');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicTableFooter);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicTableFooter;
  }
}
