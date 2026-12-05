import { html, LitElement } from 'lit';

import { buttonGroupStyles } from './ButtonGroup.styles';

const TAG = 'civic-button-group-separator';

export class CivicButtonGroupSeparator extends LitElement {
  static override styles = buttonGroupStyles;

  protected override render() {
    return html`<div part="separator" aria-hidden="true"></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicButtonGroupSeparator);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicButtonGroupSeparator;
  }
}
