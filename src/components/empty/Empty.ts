import { html, LitElement } from 'lit';

import { emptyStyles } from './Empty.styles';

const TAG = 'civic-empty';

export class CivicEmpty extends LitElement {
  static override styles = emptyStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicEmpty);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicEmpty;
  }
}
