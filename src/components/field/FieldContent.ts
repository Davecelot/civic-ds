import { html, LitElement } from 'lit';

import { fieldStyles } from './Field.styles';

const TAG = 'civic-field-content';

export class CivicFieldContent extends LitElement {
  static override styles = fieldStyles;

  protected override render() {
    return html`<div part="content"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicFieldContent);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicFieldContent;
  }
}
