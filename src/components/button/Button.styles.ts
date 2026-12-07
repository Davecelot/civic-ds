// GENERATED from Button.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const buttonStyles = css`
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
  gap: var(--civic-button-gap-default);
  height: var(--civic-button-height-default);
  margin: 0;
  padding-block: 0;
  padding-inline: var(--civic-button-padding-x-default);
  border: var(--civic-button-border-width) solid transparent;
  border-radius: var(--civic-button-radius);
  background: transparent;
  color: inherit;
  font-family: var(--civic-button-font-family);
  font-size: var(--civic-button-font-size);
  font-weight: var(--civic-button-font-weight);
  line-height: var(--civic-button-line-height);
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  transition-property: background-color, color, box-shadow, opacity, transform;
  transition-duration: var(--civic-button-transition-duration), var(--civic-button-transition-duration), var(--civic-button-transition-duration), var(--civic-button-transition-duration), var(--civic-button-press-duration);
  transition-timing-function: var(--civic-button-transition-easing), var(--civic-button-transition-easing), var(--civic-button-transition-easing), var(--civic-button-transition-easing), var(--civic-button-press-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=button] {
    transition: none;
    animation: none;
  }
}
[part=button]:focus-visible {
  outline: var(--civic-button-focus-ring-width) solid var(--civic-button-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=button]:focus-visible {
    outline-color: CanvasText;
  }
}

[part=leading-icon],
[part=label],
[part=trailing-icon] {
  display: contents;
}

::slotted(svg),
civic-spinner {
  flex-shrink: 0;
  width: var(--civic-button-icon-size);
  height: var(--civic-button-icon-size);
  --civic-spinner-size: var(--civic-button-icon-size);
}

:host([variant=primary]) [part=button] {
  background: var(--civic-button-default-bg);
  color: var(--civic-button-default-fg);
}

:host([variant=primary]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  background: color-mix(in oklab, var(--civic-button-default-bg) 90%, transparent);
}

:host([variant=destructive]) [part=button] {
  background: var(--civic-button-destructive-bg);
  color: var(--civic-button-destructive-fg);
}

:host([variant=destructive]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  background: color-mix(in oklab, var(--civic-button-destructive-bg) 90%, transparent);
}

:host([variant=secondary]) [part=button] {
  background: var(--civic-button-secondary-bg);
  color: var(--civic-button-secondary-fg);
}

:host([variant=secondary]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  background: color-mix(in oklab, var(--civic-button-secondary-bg) 80%, transparent);
}

:host([variant=tertiary]) [part=button] {
  border-color: var(--civic-button-outline-border);
  background: var(--civic-button-outline-bg);
  color: var(--civic-button-outline-fg);
  box-shadow: var(--civic-button-outline-shadow);
}

:host([variant=tertiary]) [part=button]:focus-visible {
  outline: var(--civic-button-focus-ring-width) solid var(--civic-button-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  :host([variant=tertiary]) [part=button]:focus-visible {
    outline-color: CanvasText;
  }
}

:host([variant=tertiary]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  background: var(--civic-button-outline-bg-hover);
  color: var(--civic-button-outline-fg-hover);
}

:host([variant=ghost]) [part=button] {
  color: var(--civic-button-ghost-fg);
}

:host([variant=ghost]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  background: var(--civic-button-ghost-bg-hover);
  color: var(--civic-button-ghost-fg-hover);
}

:host([variant=link]) [part=button] {
  color: var(--civic-button-link-fg);
  text-underline-offset: var(--civic-button-link-underline-offset);
}

:host([variant=link]) [part=button]:hover:not(:disabled, [aria-disabled=true]) {
  text-decoration-line: underline;
}

:host([size=tiny]) [part=button] {
  gap: var(--civic-button-gap-xs);
  height: var(--civic-button-height-xs);
  padding-inline: var(--civic-button-padding-x-xs);
  font-size: var(--civic-button-font-size-xs);
}

:host([size=small]) [part=button] {
  gap: var(--civic-button-gap-sm);
  height: var(--civic-button-height-sm);
  padding-inline: var(--civic-button-padding-x-sm);
}

:host([size=large]) [part=button] {
  height: var(--civic-button-height-lg);
  padding-inline: var(--civic-button-padding-x-lg);
}

:host([data-has-icon]) [part=button] {
  padding-inline: var(--civic-button-padding-x-icon-default);
}

:host([data-has-icon][size=tiny]) [part=button] {
  padding-inline: var(--civic-button-padding-x-icon-xs);
}

:host([data-has-icon][size=small]) [part=button] {
  padding-inline: var(--civic-button-padding-x-icon-sm);
}

:host([data-has-icon][size=large]) [part=button] {
  padding-inline: var(--civic-button-padding-x-icon-lg);
}

:host([size=tiny]),
:host([size=icon-tiny]) {
  --civic-button-icon-size: var(--civic-button-icon-size-xs);
}

:host([size^=icon]) [part=button] {
  width: var(--civic-button-height-default);
  height: var(--civic-button-height-default);
  padding: 0;
}

:host([size=icon-tiny]) [part=button] {
  width: var(--civic-button-height-xs);
  height: var(--civic-button-height-xs);
}

:host([size=icon-small]) [part=button] {
  width: var(--civic-button-height-sm);
  height: var(--civic-button-height-sm);
}

:host([size=icon-large]) [part=button] {
  width: var(--civic-button-height-lg);
  height: var(--civic-button-height-lg);
}

:host([disabled]) [part=button],
:host([loading]) [part=button] {
  opacity: var(--civic-button-disabled-opacity);
}

:host([disabled]) [part=button] {
  cursor: not-allowed;
}

:host([loading]:not([disabled])) [part=button] {
  cursor: progress;
}

@media (prefers-reduced-motion: no-preference) {
  :host(:not([variant=link], [disabled], [loading])) [part=button]:active {
    /* sketchbook-allow-literal: press scale; no semantic scale token yet (contract Q5) */
    transform: scale(0.98);
  }
}
civic-spinner {
  transition: opacity var(--civic-button-transition-duration) var(--civic-button-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  civic-spinner {
    transition: none;
    animation: none;
  }
}

@starting-style {
  civic-spinner {
    opacity: 0;
  }
}
`;
