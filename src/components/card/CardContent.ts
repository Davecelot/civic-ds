import { html, LitElement } from 'lit';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-content';

export class CivicCardContent extends LitElement {
  static override styles = cardStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardContent);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardContent;
  }
}
