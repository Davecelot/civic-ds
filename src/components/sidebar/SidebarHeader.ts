import { html, LitElement } from 'lit';

import { sidebarStyles } from './Sidebar.styles';

const TAG = 'civic-sidebar-header';

export class CivicSidebarHeader extends LitElement {
  static override styles = sidebarStyles;

  protected override render() {
    return html`<div part="header"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSidebarHeader);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSidebarHeader;
  }
}
