import { html, LitElement } from 'lit';

import { breadcrumbStyles } from './Breadcrumb.styles';

const TAG = 'civic-breadcrumb-list';

export class CivicBreadcrumbList extends LitElement {
  static override styles = breadcrumbStyles;

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'list');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicBreadcrumbList);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicBreadcrumbList;
  }
}
