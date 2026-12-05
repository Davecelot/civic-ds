import { html, LitElement } from 'lit';

import { dialogStyles } from './Dialog.styles';

const TAG = 'civic-dialog-footer';

export class CivicDialogFooter extends LitElement {
  static override styles = dialogStyles;

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicDialogFooter);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicDialogFooter;
  }
}
