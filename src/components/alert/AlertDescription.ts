import { html, LitElement } from 'lit';

import { alertStyles } from './Alert.styles';

const TAG = 'civic-alert-description';

export class CivicAlertDescription extends LitElement {
  static override styles = alertStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicAlertDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicAlertDescription;
  }
}
