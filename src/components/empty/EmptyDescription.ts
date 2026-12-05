import { html, LitElement } from 'lit';

import { emptyStyles } from './Empty.styles';

const TAG = 'civic-empty-description';

export class CivicEmptyDescription extends LitElement {
  static override styles = emptyStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicEmptyDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicEmptyDescription;
  }
}
