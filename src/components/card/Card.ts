import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card';

export type CardSize = 'medium' | 'small';

export class CivicCard extends LitElement {
  static override styles = cardStyles;

  @property({ reflect: true }) size: CardSize = 'medium';

  // Media comes first and runs to the border: the card marks itself so CSS can drop the top padding.
  #syncMedia = () => {
    this.toggleAttribute('data-has-media', this.firstElementChild?.localName === 'civic-card-media');
  };

  protected override render() {
    return html`<slot @slotchange=${this.#syncMedia}></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCard);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCard;
  }
}
