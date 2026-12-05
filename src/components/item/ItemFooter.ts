import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-footer';

export class CivicItemFooter extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemFooter);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemFooter;
  }
}
