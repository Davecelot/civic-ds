import { html, LitElement } from 'lit';

import { breadcrumbStyles } from './Breadcrumb.styles';

const TAG = 'civic-breadcrumb-item';

export class CivicBreadcrumbItem extends LitElement {
  static override styles = breadcrumbStyles;

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  protected override render() {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicBreadcrumbItem);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicBreadcrumbItem;
  }
}
