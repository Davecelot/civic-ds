// GENERATED from Dialog.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const dialogStyles = css`
:host {
  display: contents;
}

:host([hidden]) {
  display: none;
}

[part=dialog] {
  position: fixed;
  inset-block: 0;
  gap: var(--civic-dialog-gap);
  box-sizing: border-box;
  width: var(--civic-dialog-max-width);
  max-width: calc(100% - 2 * var(--civic-dialog-viewport-margin));
  max-height: calc(100% - 2 * var(--civic-dialog-viewport-margin));
  margin: auto;
  padding: var(--civic-dialog-padding);
  overflow-y: auto;
  border: var(--civic-dialog-border-width) solid var(--civic-dialog-border);
  border-radius: var(--civic-dialog-radius);
  background: var(--civic-dialog-bg);
  box-shadow: var(--civic-dialog-shadow);
  color: var(--civic-dialog-fg);
  font-family: var(--civic-dialog-font-family);
  opacity: 0;
  transform: translateY(var(--civic-dialog-enter-offset));
  transition-property: opacity, transform, display, overlay;
  transition-duration: var(--civic-dialog-exit-duration);
  transition-timing-function: var(--civic-dialog-exit-easing);
  transition-behavior: allow-discrete;
}
@media (prefers-reduced-motion: reduce) {
  [part=dialog] {
    transition: none;
    animation: none;
  }
}
@media (forced-colors: active) {
  [part=dialog] {
    border-color: CanvasText;
  }
}

[part=dialog][open] {
  display: grid;
  opacity: 1;
  transform: none;
  transition-duration: var(--civic-dialog-enter-duration);
  transition-timing-function: var(--civic-dialog-enter-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=dialog][open] {
    transition: none;
    animation: none;
  }
}

[part=dialog]::backdrop {
  background: var(--civic-dialog-backdrop);
  opacity: 0;
  transition-property: opacity, display, overlay;
  transition-duration: var(--civic-dialog-exit-duration);
  transition-timing-function: var(--civic-dialog-exit-easing);
  transition-behavior: allow-discrete;
}
@media (prefers-reduced-motion: reduce) {
  [part=dialog]::backdrop {
    transition: none;
    animation: none;
  }
}

[part=dialog][open]::backdrop {
  opacity: 1;
  transition-duration: var(--civic-dialog-enter-duration);
  transition-timing-function: var(--civic-dialog-enter-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=dialog][open]::backdrop {
    transition: none;
    animation: none;
  }
}

@starting-style {
  [part=dialog][open] {
    opacity: 0;
    transform: translateY(var(--civic-dialog-enter-offset));
  }
  [part=dialog][open]::backdrop {
    opacity: 0;
  }
}
[part=close] {
  position: absolute;
  inset-block-start: var(--civic-dialog-close-inset);
  inset-inline-end: var(--civic-dialog-close-inset);
}

:host(civic-dialog-content:not([hide-close-button])) ::slotted(civic-dialog-header) {
  padding-inline-end: var(--civic-dialog-header-close-space);
}

:host(civic-dialog-header) {
  display: flex;
  flex-direction: column;
  gap: var(--civic-dialog-header-gap);
  text-align: center;
}
@media (min-width: 40em) {
  :host(civic-dialog-header) {
    text-align: start;
  }
}

:host(civic-dialog-footer) {
  display: flex;
  flex-direction: column;
  gap: var(--civic-dialog-footer-gap);
}
@media (min-width: 40em) {
  :host(civic-dialog-footer) {
    flex-direction: row;
    justify-content: flex-end;
  }
}

:host(civic-dialog-title) {
  display: block;
  font-size: var(--civic-dialog-title-font-size);
  font-weight: var(--civic-dialog-title-font-weight);
  line-height: var(--civic-dialog-title-line-height);
}

:host(civic-dialog-description) {
  display: block;
  color: var(--civic-dialog-description-fg);
  font-size: var(--civic-dialog-description-font-size);
  line-height: var(--civic-dialog-description-line-height);
}
`;
