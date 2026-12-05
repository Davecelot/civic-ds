import { html, LitElement } from 'lit';

import { sidebarStyles } from './Sidebar.styles';

const TAG = 'civic-sidebar-footer';

export class CivicSidebarFooter extends LitElement {
  static override styles = sidebarStyles;

  protected override render() {
    return html`<div part="footer"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSidebarFooter);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSidebarFooter;
  }
}
