// GENERATED from Collapsible.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const collapsibleStyles = css`
:host {
  display: block;
  color: var(--civic-collapsible-fg);
}

:host([hidden]) {
  display: none;
}

:host(civic-collapsible-trigger) {
  display: inline-block;
}

[part=trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--civic-collapsible-trigger-min-size);
  min-height: var(--civic-collapsible-trigger-min-size);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--civic-collapsible-radius);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
[part=trigger]:focus-visible {
  outline: var(--civic-collapsible-focus-ring-width) solid var(--civic-collapsible-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=trigger]:focus-visible {
    outline-color: CanvasText;
  }
}
[part=trigger]:disabled {
  opacity: var(--civic-collapsible-disabled-opacity);
  cursor: not-allowed;
}

[part=content] {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition-property: grid-template-rows, visibility;
  transition-duration: var(--civic-collapsible-exit-duration);
  transition-timing-function: var(--civic-collapsible-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=content] {
    transition: none;
    animation: none;
  }
}

:host([data-state=open]) [part=content] {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-duration: var(--civic-collapsible-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  :host([data-state=open]) [part=content] {
    transition: none;
    animation: none;
  }
}

::slotted([data-indicator]) {
  transition: transform var(--civic-collapsible-exit-duration) var(--civic-collapsible-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  ::slotted([data-indicator]) {
    transition: none;
    animation: none;
  }
}

:host([data-state=open]) ::slotted([data-indicator]) {
  transform: rotate(180deg);
  transition-duration: var(--civic-collapsible-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  :host([data-state=open]) ::slotted([data-indicator]) {
    transition: none;
    animation: none;
  }
}

[part=inner] {
  min-height: 0;
  overflow: hidden;
}
`;
