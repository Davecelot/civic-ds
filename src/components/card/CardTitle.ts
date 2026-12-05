import { html, LitElement } from 'lit';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-title';

export class CivicCardTitle extends LitElement {
  static override styles = cardStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardTitle);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardTitle;
  }
}
