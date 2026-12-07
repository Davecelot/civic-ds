// GENERATED from ScrollArea.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const scrollAreaStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=viewport] {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-height: inherit;
  overflow-x: hidden;
  overflow-y: hidden;
  border-radius: inherit;
  scrollbar-width: thin;
  scrollbar-color: var(--civic-scroll-area-thumb) transparent;
  outline: none;
}
[part=viewport]:focus-visible {
  outline: var(--civic-scroll-area-focus-ring-width) solid var(--civic-scroll-area-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=viewport]:focus-visible {
    outline-color: CanvasText;
  }
}

:host([data-axis-x]) [part=viewport] {
  overflow-x: auto;
}

:host([data-axis-y]) [part=viewport] {
  overflow-y: auto;
}

:host([data-axis-x]) [part=content] {
  width: max-content;
  min-width: 100%;
}

:host(civic-scroll-bar) {
  display: none;
}
`;
