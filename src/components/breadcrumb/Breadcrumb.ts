import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { breadcrumbStyles } from './Breadcrumb.styles';

const TAG = 'civic-breadcrumb';

export class CivicBreadcrumb extends LitElement {
  static override styles = breadcrumbStyles;

  @property() label = 'Breadcrumb';

  protected override render() {
    return html`<nav part="nav" aria-label=${this.label}><slot></slot></nav>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicBreadcrumb);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicBreadcrumb;
  }
}
