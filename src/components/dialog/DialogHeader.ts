import { html, LitElement } from 'lit';

import { dialogStyles } from './Dialog.styles';

const TAG = 'civic-dialog-header';

export class CivicDialogHeader extends LitElement {
  static override styles = dialogStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicDialogHeader);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicDialogHeader;
  }
}
