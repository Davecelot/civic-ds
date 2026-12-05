import { html, LitElement } from 'lit';

import { emptyStyles } from './Empty.styles';

const TAG = 'civic-empty-title';

export class CivicEmptyTitle extends LitElement {
  static override styles = emptyStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicEmptyTitle);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicEmptyTitle;
  }
}
