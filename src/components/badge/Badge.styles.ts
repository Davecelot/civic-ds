// GENERATED from Badge.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const badgeStyles = css`
:host {
  display: inline-flex;
  vertical-align: middle;
}

:host([hidden]) {
  display: none;
}

[part=badge] {
  box-sizing: border-box;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--civic-badge-gap);
  width: fit-content;
  padding-block: var(--civic-badge-padding-y);
  padding-inline: var(--civic-badge-padding-x);
  border: var(--civic-badge-border-width) solid transparent;
  border-radius: var(--civic-badge-radius);
  overflow: hidden;
  background: transparent;
  color: inherit;
  font-family: var(--civic-badge-font-family);
  font-size: var(--civic-badge-font-size);
  font-weight: var(--civic-badge-font-weight);
  line-height: var(--civic-badge-line-height);
  white-space: nowrap;
  text-decoration: none;
  transition-property: background-color, color, box-shadow;
  transition-duration: var(--civic-badge-transition-duration);
  transition-timing-function: var(--civic-badge-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=badge] {
    transition: none;
    animation: none;
  }
}

a[part=badge] {
  min-height: var(--civic-badge-link-min-height);
}
a[part=badge]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-badge-focus-ring-width) var(--civic-badge-focus-ring-color);
}
@media (forced-colors: active) {
  a[part=badge]:focus-visible {
    outline: var(--civic-badge-focus-ring-width) solid CanvasText;
  }
}

::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-badge-icon-size);
  height: var(--civic-badge-icon-size);
  pointer-events: none;
}

:host([variant=primary]) [part=badge] {
  background: var(--civic-badge-default-bg);
  color: var(--civic-badge-default-fg);
}

:host([variant=primary]) a[part=badge]:hover {
  background: color-mix(in oklab, var(--civic-badge-default-bg) 90%, transparent);
}

:host([variant=secondary]) [part=badge] {
  background: var(--civic-badge-secondary-bg);
  color: var(--civic-badge-secondary-fg);
}

:host([variant=secondary]) a[part=badge]:hover {
  background: color-mix(in oklab, var(--civic-badge-secondary-bg) 90%, transparent);
}

:host([variant=destructive]) [part=badge] {
  background: var(--civic-badge-destructive-bg);
  color: var(--civic-badge-destructive-fg);
}

:host([variant=destructive]) a[part=badge]:hover {
  background: color-mix(in oklab, var(--civic-badge-destructive-bg) 90%, transparent);
}

:host([variant=tertiary]) [part=badge] {
  border-color: var(--civic-badge-outline-border);
  color: var(--civic-badge-outline-fg);
}

:host([variant=tertiary]) a[part=badge]:hover {
  background: var(--civic-badge-outline-bg-hover);
  color: var(--civic-badge-outline-fg-hover);
}

:host([variant=ghost]) [part=badge] {
  color: var(--civic-badge-ghost-fg);
}

:host([variant=ghost]) a[part=badge]:hover {
  background: var(--civic-badge-ghost-bg-hover);
  color: var(--civic-badge-ghost-fg-hover);
}

:host([variant=link]) [part=badge] {
  color: var(--civic-badge-link-fg);
  text-underline-offset: var(--civic-badge-link-underline-offset);
}

:host([variant=link]) a[part=badge]:hover {
  text-decoration-line: underline;
}
`;
