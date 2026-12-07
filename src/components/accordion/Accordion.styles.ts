// GENERATED from Accordion.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const accordionStyles = css`
:host {
  display: block;
  font-family: var(--civic-accordion-font-family);
  font-size: var(--civic-accordion-font-size);
  color: var(--civic-accordion-fg);
}

:host([hidden]) {
  display: none;
}

:host(civic-accordion-item) {
  border-block-end: var(--civic-accordion-border-width) solid var(--civic-accordion-border);
}
:host(civic-accordion-item):last-child {
  border-block-end: 0;
}

[part=header] {
  display: flex;
  margin: 0;
}

[part=trigger] {
  display: flex;
  flex: 1;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--civic-accordion-trigger-gap);
  box-sizing: border-box;
  margin: 0;
  padding-block: var(--civic-accordion-trigger-padding-y);
  padding-inline: 0;
  border: 0;
  border-radius: var(--civic-accordion-radius);
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: var(--civic-accordion-trigger-font-weight);
  line-height: var(--civic-accordion-trigger-line-height);
  text-align: start;
  cursor: pointer;
}
[part=trigger]:hover:not(:disabled) {
  text-decoration: underline;
}
[part=trigger]:focus-visible {
  outline: var(--civic-accordion-focus-ring-width) solid var(--civic-accordion-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=trigger]:focus-visible {
    outline-color: CanvasText;
  }
}
[part=trigger]:disabled {
  opacity: var(--civic-accordion-disabled-opacity);
  cursor: not-allowed;
}

[part=chevron] {
  flex-shrink: 0;
  width: var(--civic-accordion-chevron-size);
  height: var(--civic-accordion-chevron-size);
  color: var(--civic-accordion-chevron-color);
  transition: transform var(--civic-accordion-exit-duration) var(--civic-accordion-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=chevron] {
    transition: none;
    animation: none;
  }
}
@media (forced-colors: active) {
  [part=chevron] {
    color: ButtonText;
  }
}

:host([data-state=open]) [part=chevron] {
  transform: rotate(180deg);
  transition-duration: var(--civic-accordion-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  :host([data-state=open]) [part=chevron] {
    transition: none;
    animation: none;
  }
}

:host(civic-accordion-content) {
  visibility: hidden;
  transition: visibility var(--civic-accordion-exit-duration) var(--civic-accordion-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-accordion-content) {
    transition: none;
    animation: none;
  }
}

:host(civic-accordion-content[data-state=open]) {
  visibility: visible;
  transition-duration: var(--civic-accordion-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-accordion-content[data-state=open]) {
    transition: none;
    animation: none;
  }
}

[part=content] {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--civic-accordion-exit-duration) var(--civic-accordion-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=content] {
    transition: none;
    animation: none;
  }
}

:host([data-state=open]) [part=content] {
  grid-template-rows: 1fr;
  transition-duration: var(--civic-accordion-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  :host([data-state=open]) [part=content] {
    transition: none;
    animation: none;
  }
}

[part=inner] {
  min-height: 0;
  overflow: hidden;
}

[part=body] {
  padding-block-end: var(--civic-accordion-content-padding-bottom);
  line-height: var(--civic-accordion-content-line-height);
}
`;
