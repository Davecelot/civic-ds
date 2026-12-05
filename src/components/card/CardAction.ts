import { html, LitElement } from 'lit';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-action';

export class CivicCardAction extends LitElement {
  static override styles = cardStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardAction);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardAction;
  }
}
