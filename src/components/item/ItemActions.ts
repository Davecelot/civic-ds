import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-actions';

export class CivicItemActions extends LitElement {
  static override styles = itemStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemActions);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemActions;
  }
}
