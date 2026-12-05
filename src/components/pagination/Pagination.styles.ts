// GENERATED from Pagination.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const paginationStyles = css`
:host {
  display: block;
  font-family: var(--civic-pagination-font-family);
}

:host([hidden]) {
  display: none;
}

[part=nav] {
  display: flex;
  justify-content: center;
  width: 100%;
}

:host(civic-pagination-content) {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--civic-pagination-gap);
}

:host(civic-pagination-item),
:host(civic-pagination-link),
:host(civic-pagination-previous),
:host(civic-pagination-next),
:host(civic-pagination-ellipsis) {
  display: block;
}

[part=link] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--civic-pagination-link-gap);
  min-width: var(--civic-pagination-link-size);
  height: var(--civic-pagination-link-size);
  margin: 0;
  padding: 0;
  border: var(--civic-pagination-link-border-width) solid transparent;
  border-radius: var(--civic-pagination-link-radius);
  background: transparent;
  color: var(--civic-pagination-link-fg);
  font-size: var(--civic-pagination-font-size);
  font-weight: var(--civic-pagination-font-weight);
  line-height: var(--civic-pagination-line-height);
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition-property: background-color, color, box-shadow;
  transition-duration: var(--civic-pagination-transition-duration);
  transition-timing-function: var(--civic-pagination-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=link] {
    transition: none;
    animation: none;
  }
}
[part=link]:hover {
  background: var(--civic-pagination-link-hover-bg);
  color: var(--civic-pagination-link-hover-fg);
}
[part=link]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-pagination-focus-ring-width) var(--civic-pagination-focus-ring-color);
}
@media (forced-colors: active) {
  [part=link]:focus-visible {
    outline: var(--civic-pagination-focus-ring-width) solid CanvasText;
  }
}

:host([size=medium]) [part=link],
:host(civic-pagination-previous) [part=link],
:host(civic-pagination-next) [part=link] {
  padding-inline: var(--civic-pagination-link-padding-x);
}

:host([active]) [part=link] {
  border-color: var(--civic-pagination-link-active-border);
  background: var(--civic-pagination-link-active-bg);
  box-shadow: var(--civic-pagination-link-active-shadow);
}
@media (forced-colors: active) {
  :host([active]) [part=link] {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
}
:host([active]) [part=link]:hover {
  background: var(--civic-pagination-link-hover-bg);
}
:host([active]) [part=link]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-pagination-focus-ring-width) var(--civic-pagination-focus-ring-color);
}
@media (forced-colors: active) {
  :host([active]) [part=link]:focus-visible {
    outline: var(--civic-pagination-focus-ring-width) solid CanvasText;
  }
}

[part=icon] {
  display: inline-flex;
  flex-shrink: 0;
  width: var(--civic-pagination-link-icon-size);
  height: var(--civic-pagination-link-icon-size);
}
[part=icon]:dir(rtl) {
  transform: scaleX(-1);
}
[part=icon] svg {
  width: 100%;
  height: 100%;
}

:host(civic-pagination-ellipsis) {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--civic-pagination-link-size);
  height: var(--civic-pagination-link-size);
  color: var(--civic-pagination-link-fg);
}

[part=text] {
  display: inline;
}

:host(civic-pagination-ellipsis) [part=text] {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
`;
