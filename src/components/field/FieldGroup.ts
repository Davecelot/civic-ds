import { html, LitElement } from 'lit';

import { fieldStyles } from './Field.styles';

const TAG = 'civic-field-group';

export class CivicFieldGroup extends LitElement {
  static override styles = fieldStyles;

  protected override render() {
    return html`<div part="group"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicFieldGroup);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicFieldGroup;
  }
}
