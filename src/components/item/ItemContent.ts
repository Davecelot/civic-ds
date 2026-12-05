import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-content';

export class CivicItemContent extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemContent);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemContent;
  }
}
