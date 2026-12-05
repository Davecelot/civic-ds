// GENERATED from Toggle.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const toggleStyles = css`
:host {
  display: inline-flex;
  vertical-align: middle;
}

:host([hidden]) {
  display: none;
}

[part=button] {
  box-sizing: border-box;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--civic-toggle-gap);
  height: var(--civic-toggle-height-default);
  min-width: var(--civic-toggle-height-default);
  margin: 0;
  padding-block: 0;
  padding-inline: var(--civic-toggle-padding-x-default);
  border: var(--civic-toggle-border-width) solid transparent;
  border-radius: var(--civic-toggle-radius);
  background: transparent;
  color: var(--civic-toggle-fg);
  font-family: var(--civic-toggle-font-family);
  font-size: var(--civic-toggle-font-size);
  font-weight: var(--civic-toggle-font-weight);
  line-height: var(--civic-toggle-line-height);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition-property: background-color, color, box-shadow, opacity;
  transition-duration: var(--civic-toggle-transition-duration);
  transition-timing-function: var(--civic-toggle-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=button] {
    transition: none;
    animation: none;
  }
}
[part=button]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-toggle-focus-ring-width) var(--civic-toggle-focus-ring-color);
}
@media (forced-colors: active) {
  [part=button]:focus-visible {
    outline: var(--civic-toggle-focus-ring-width) solid CanvasText;
  }
}
[part=button]:hover:not(:disabled) {
  background: var(--civic-toggle-hover-bg);
  color: var(--civic-toggle-hover-fg);
}
[part=button]:disabled {
  opacity: var(--civic-toggle-disabled-opacity);
  cursor: not-allowed;
}

::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-toggle-icon-size);
  height: var(--civic-toggle-icon-size);
}

:host([variant=tertiary]) [part=button] {
  border-color: var(--civic-toggle-outline-border);
  box-shadow: var(--civic-toggle-outline-shadow);
}

:host([variant=tertiary]) [part=button]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-toggle-focus-ring-width) var(--civic-toggle-focus-ring-color);
}
@media (forced-colors: active) {
  :host([variant=tertiary]) [part=button]:focus-visible {
    outline: var(--civic-toggle-focus-ring-width) solid CanvasText;
  }
}

:host([variant=tertiary]) [part=button]:hover:not(:disabled) {
  background: var(--civic-toggle-outline-bg-hover);
  color: var(--civic-toggle-outline-fg-hover);
}

:host([selected]) [part=button],
:host([selected]) [part=button]:hover:not(:disabled) {
  border-color: var(--civic-toggle-on-border);
  background: var(--civic-toggle-on-bg);
  color: var(--civic-toggle-on-fg);
}
@media (forced-colors: active) {
  :host([selected]) [part=button],
  :host([selected]) [part=button]:hover:not(:disabled) {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
}

:host([size=small]) [part=button] {
  height: var(--civic-toggle-height-sm);
  min-width: var(--civic-toggle-height-sm);
  padding-inline: var(--civic-toggle-padding-x-sm);
}

:host([size=large]) [part=button] {
  height: var(--civic-toggle-height-lg);
  min-width: var(--civic-toggle-height-lg);
  padding-inline: var(--civic-toggle-padding-x-lg);
}
`;
