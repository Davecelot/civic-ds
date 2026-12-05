// GENERATED from Breadcrumb.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const breadcrumbStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-breadcrumb) {
  display: block;
  font-family: var(--civic-breadcrumb-font-family);
}

:host(civic-breadcrumb-list) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--civic-breadcrumb-gap);
  color: var(--civic-breadcrumb-fg);
  font-size: var(--civic-breadcrumb-font-size);
  font-weight: var(--civic-breadcrumb-font-weight);
  line-height: var(--civic-breadcrumb-line-height);
  overflow-wrap: break-word;
}
@media (min-width: 40em) {
  :host(civic-breadcrumb-list) {
    gap: var(--civic-breadcrumb-gap-wide);
  }
}

:host(civic-breadcrumb-item) {
  display: inline-flex;
  align-items: center;
  gap: var(--civic-breadcrumb-gap);
}

:host(civic-breadcrumb-separator) {
  display: inline-flex;
  align-items: center;
}

:host(civic-breadcrumb-separator) svg:dir(rtl) {
  transform: scaleX(-1);
}

:host(civic-breadcrumb-separator) ::slotted(svg),
:host(civic-breadcrumb-separator) svg {
  width: var(--civic-breadcrumb-separator-size);
  height: var(--civic-breadcrumb-separator-size);
}

[part=link] {
  border-radius: var(--civic-breadcrumb-focus-ring-radius);
  color: inherit;
  text-decoration: none;
  transition-property: color, box-shadow;
  transition-duration: var(--civic-breadcrumb-transition-duration);
  transition-timing-function: var(--civic-breadcrumb-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=link] {
    transition: none;
    animation: none;
  }
}
[part=link]:hover {
  color: var(--civic-breadcrumb-link-fg-hover);
}
[part=link]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-breadcrumb-focus-ring-width) var(--civic-breadcrumb-focus-ring-color);
}
@media (forced-colors: active) {
  [part=link]:focus-visible {
    outline: var(--civic-breadcrumb-focus-ring-width) solid CanvasText;
  }
}

[part=page] {
  color: var(--civic-breadcrumb-fg-current);
}

:host(civic-breadcrumb-ellipsis) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--civic-breadcrumb-ellipsis-size);
  height: var(--civic-breadcrumb-ellipsis-size);
}

[part=icon] {
  display: inline-flex;
  width: var(--civic-breadcrumb-ellipsis-icon-size);
  height: var(--civic-breadcrumb-ellipsis-icon-size);
}

[part=icon] svg {
  width: 100%;
  height: 100%;
}

[part=label] {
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
