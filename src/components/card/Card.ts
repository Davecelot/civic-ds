import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card';

export type CardSize = 'medium' | 'small';

export class CivicCard extends LitElement {
  static override styles = cardStyles;

  @property({ reflect: true }) size: CardSize = 'medium';

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCard);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCard;
  }
}
