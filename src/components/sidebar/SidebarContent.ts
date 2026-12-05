import { html, LitElement } from 'lit';

import { sidebarStyles } from './Sidebar.styles';

const TAG = 'civic-sidebar-content';

export class CivicSidebarContent extends LitElement {
  static override styles = sidebarStyles;

  protected override render() {
    return html`<div part="content"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSidebarContent);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSidebarContent;
  }
}
