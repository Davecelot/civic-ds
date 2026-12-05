// GENERATED from Table.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const tableStyles = css`
:host {
  display: block;
  font-family: var(--civic-table-font-family);
  font-size: var(--civic-table-font-size);
  line-height: var(--civic-table-line-height);
}

:host([hidden]) {
  display: none;
}

:host(civic-table) {
  display: table;
  width: 100%;
  border-collapse: collapse;
  caption-side: bottom;
}

:host(civic-table-header) {
  display: table-header-group;
}

:host(civic-table-body) {
  display: table-row-group;
}

:host(civic-table-footer) {
  display: table-footer-group;
  border-block-start: var(--civic-table-border-width) solid var(--civic-table-border);
  background: color-mix(in oklab, var(--civic-table-footer-bg) 50%, transparent);
  font-weight: var(--civic-table-footer-font-weight);
}

::slotted(civic-table-row) {
  border-block-end: var(--civic-table-border-width) solid var(--civic-table-border);
}

:host(civic-table-body) ::slotted(civic-table-row:last-child),
:host(civic-table-footer) ::slotted(civic-table-row:last-child) {
  border-block-end: 0;
}

:host(civic-table-row) {
  display: table-row;
  transition: background-color var(--civic-table-transition-duration) var(--civic-table-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-table-row) {
    transition: none;
  }
}

:host(civic-table-row:hover) {
  background: color-mix(in oklab, var(--civic-table-row-hover-bg) 50%, transparent);
}

:host(civic-table-row[selected]) {
  background: var(--civic-table-row-selected-bg);
  outline: var(--civic-table-border-width) solid var(--civic-table-row-selected-border);
  outline-offset: calc(-1 * var(--civic-table-border-width));
}
@media (forced-colors: active) {
  :host(civic-table-row[selected]) {
    outline: medium solid Highlight;
    /* sketchbook-allow-literal: inset by the outline's own width (medium = 3px) so the table edge doesn't clip its sides */
    outline-offset: -3px;
  }
}

:host(civic-table-head) {
  display: table-cell;
  height: var(--civic-table-head-height);
  padding-inline: var(--civic-table-head-padding-x);
  color: var(--civic-table-head-fg);
  font-weight: var(--civic-table-head-font-weight);
  text-align: start;
  vertical-align: middle;
  white-space: nowrap;
}

:host(civic-table-cell) {
  display: table-cell;
  padding: var(--civic-table-cell-padding);
  color: var(--civic-table-cell-fg);
  vertical-align: middle;
  white-space: nowrap;
}

:host(civic-table-caption) {
  display: table-caption;
  caption-side: bottom;
  padding-block-start: var(--civic-table-caption-margin);
  color: var(--civic-table-caption-fg);
  text-align: center;
}
`;
