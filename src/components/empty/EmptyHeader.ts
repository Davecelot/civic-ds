import { html, LitElement } from 'lit';

import { emptyStyles } from './Empty.styles';

const TAG = 'civic-empty-header';

export class CivicEmptyHeader extends LitElement {
  static override styles = emptyStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicEmptyHeader);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicEmptyHeader;
  }
}
