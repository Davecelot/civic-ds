import { html, LitElement } from 'lit';

import { dialogStyles } from './Dialog.styles';

const TAG = 'civic-dialog-description';

export class CivicDialogDescription extends LitElement {
  static override styles = dialogStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicDialogDescription);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicDialogDescription;
  }
}
