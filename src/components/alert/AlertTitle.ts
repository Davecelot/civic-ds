import { html, LitElement } from 'lit';

import { alertStyles } from './Alert.styles';

const TAG = 'civic-alert-title';

export class CivicAlertTitle extends LitElement {
  static override styles = alertStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicAlertTitle);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicAlertTitle;
  }
}
