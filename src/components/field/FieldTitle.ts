import { html, LitElement } from 'lit';

import { fieldStyles } from './Field.styles';

const TAG = 'civic-field-title';

export class CivicFieldTitle extends LitElement {
  static override styles = fieldStyles;

  protected override render() {
    return html`<div part="title"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicFieldTitle);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicFieldTitle;
  }
}
