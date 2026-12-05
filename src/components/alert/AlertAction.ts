import { html, LitElement } from 'lit';

import { alertStyles } from './Alert.styles';

const TAG = 'civic-alert-action';

export class CivicAlertAction extends LitElement {
  static override styles = alertStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicAlertAction);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicAlertAction;
  }
}
