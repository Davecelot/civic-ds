import { html, LitElement } from 'lit';

import { sidebarStyles } from './Sidebar.styles';

const TAG = 'civic-sidebar-group-label';

export class CivicSidebarGroupLabel extends LitElement {
  static override styles = sidebarStyles;

  protected override render() {
    return html`<div part="label"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSidebarGroupLabel);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSidebarGroupLabel;
  }
}
