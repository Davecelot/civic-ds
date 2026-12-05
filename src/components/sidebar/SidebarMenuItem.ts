import { html, LitElement } from 'lit';

import { sidebarStyles } from './Sidebar.styles';

const TAG = 'civic-sidebar-menu-item';

export class CivicSidebarMenuItem extends LitElement {
  static override styles = sidebarStyles;

  // Decided once, on first update: an author's role attribute is never overwritten.
  #managesRole?: boolean;

  protected override willUpdate() {
    this.#managesRole ??= !this.hasAttribute('role');
    if (this.#managesRole) this.setAttribute('role', 'listitem');
  }

  protected override render() {
    return html`<div part="item"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSidebarMenuItem);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSidebarMenuItem;
  }
}
