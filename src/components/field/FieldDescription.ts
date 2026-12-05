import { html, LitElement } from 'lit';

import { fieldStyles } from './Field.styles';

const TAG = 'civic-field-description';

export class CivicFieldDescription extends LitElement {
  static override styles = fieldStyles;

  protected override render() {
    return html`<p part="description"><slot></slot></p>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicFieldDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicFieldDescription;
  }
}
