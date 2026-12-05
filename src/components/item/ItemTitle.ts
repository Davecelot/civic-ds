import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-title';

export class CivicItemTitle extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemTitle);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemTitle;
  }
}
