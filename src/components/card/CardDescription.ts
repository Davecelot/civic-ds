import { html, LitElement } from 'lit';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-description';

export class CivicCardDescription extends LitElement {
  static override styles = cardStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardDescription;
  }
}
