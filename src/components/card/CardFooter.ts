import { html, LitElement } from 'lit';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-footer';

export class CivicCardFooter extends LitElement {
  static override styles = cardStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardFooter);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardFooter;
  }
}
