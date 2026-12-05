import { html, LitElement } from 'lit';

import { itemStyles } from './Item.styles';

const TAG = 'civic-item-group';

export class CivicItemGroup extends LitElement {
  static override styles = itemStyles;

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'list');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicItemGroup);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicItemGroup;
  }
}
