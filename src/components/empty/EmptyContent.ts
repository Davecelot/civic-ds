import { html, LitElement } from 'lit';

import { emptyStyles } from './Empty.styles';

const TAG = 'civic-empty-content';

export class CivicEmptyContent extends LitElement {
  static override styles = emptyStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicEmptyContent);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicEmptyContent;
  }
}
