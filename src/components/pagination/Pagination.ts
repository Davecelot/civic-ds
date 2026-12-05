import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { paginationStyles } from './Pagination.styles';

const TAG = 'civic-pagination';

/** A navigation landmark for moving between pages. */
export class CivicPagination extends LitElement {
  static override styles = paginationStyles;

  @property() label = 'pagination';

  protected override render() {
    return html`<nav part="nav" aria-label=${this.label}><slot></slot></nav>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicPagination);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicPagination;
  }
}
