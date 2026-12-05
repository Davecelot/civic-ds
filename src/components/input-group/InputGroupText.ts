import { html, LitElement } from 'lit';

import { inputGroupStyles } from './InputGroup.styles';

const TAG = 'civic-input-group-text';

export class CivicInputGroupText extends LitElement {
  static override styles = inputGroupStyles;

  protected override render() {
    return html`<span part="text"><slot></slot></span>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicInputGroupText);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicInputGroupText;
  }
}
