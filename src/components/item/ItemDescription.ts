import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-description';

export class CivicItemDescription extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemDescription;
  }
}
