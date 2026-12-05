import { html, LitElement } from 'lit';

import { buttonGroupStyles } from './ButtonGroup.styles';

const TAG = 'civic-button-group-text';

export class CivicButtonGroupText extends LitElement {
  static override styles = buttonGroupStyles;

  protected override render() {
    return html`<div part="text"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicButtonGroupText);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicButtonGroupText;
  }
}
