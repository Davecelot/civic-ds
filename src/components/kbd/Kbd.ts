import { html, LitElement } from 'lit';

import { kbdStyles } from './Kbd.styles';

const TAG = 'civic-kbd';

/** Displays a keyboard key. */
export class CivicKbd extends LitElement {
  static override styles = kbdStyles;

  protected override render() {
    return html`<kbd part="key"><slot></slot></kbd>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicKbd);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicKbd;
  }
}
