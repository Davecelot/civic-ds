import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-header';

export class CivicItemHeader extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemHeader);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemHeader;
  }
}
