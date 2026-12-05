// GENERATED from InputGroup.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const inputGroupStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=group] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--civic-input-group-height);
  border: var(--civic-input-group-border-width) solid var(--civic-input-group-border);
  border-radius: var(--civic-input-group-radius);
  background: var(--civic-input-group-bg);
  box-shadow: var(--civic-input-group-shadow);
  transition-property: border-color, box-shadow;
  transition-duration: var(--civic-input-group-transition-duration);
  transition-timing-function: var(--civic-input-group-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=group] {
    transition: none;
    animation: none;
  }
}
[part=group][data-focused] {
  border-color: var(--civic-input-group-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-input-group-focus-ring-width) var(--civic-input-group-focus-ring-color);
}
@media (forced-colors: active) {
  [part=group][data-focused] {
    outline: var(--civic-input-group-focus-ring-width) solid CanvasText;
  }
}
[part=group][data-invalid] {
  border-color: var(--civic-input-group-border-invalid);
}
[part=group][data-invalid][data-focused] {
  outline: none;
  box-shadow: 0 0 0 var(--civic-input-group-focus-ring-width) var(--civic-input-group-border-invalid);
}
@media (forced-colors: active) {
  [part=group][data-invalid][data-focused] {
    outline: var(--civic-input-group-focus-ring-width) solid CanvasText;
  }
}

[part=group][data-block] {
  flex-direction: column;
  align-items: stretch;
}

::slotted(civic-input-group-addon[align$=-start]) {
  order: -1;
}

::slotted(civic-input-group-addon[align$=-end]) {
  order: 1;
}

::slotted(civic-input) {
  --civic-input-border: transparent;
  --civic-input-border-invalid: transparent;
  --civic-input-bg: transparent;
  --civic-input-shadow: none;
  --civic-input-radius: 0;
  --civic-input-focus-ring-color: transparent;
  --civic-input-focus-ring-width: 0;
  --civic-input-height: calc(var(--civic-input-group-height) - 2 * var(--civic-input-group-border-width));
  flex: 1;
  min-width: 0;
}

::slotted(civic-textarea) {
  --civic-textarea-border: transparent;
  --civic-textarea-border-invalid: transparent;
  --civic-textarea-bg: transparent;
  --civic-textarea-shadow: none;
  --civic-textarea-radius: 0;
  --civic-textarea-focus-ring-color: transparent;
  --civic-textarea-focus-ring-width: 0;
  --civic-textarea-padding-x: var(--civic-input-group-input-padding-x);
  --civic-textarea-padding-y: var(--civic-input-group-addon-block-padding);
  flex: 1;
  min-width: 0;
}

::slotted(input),
::slotted(textarea) {
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  margin: 0;
  padding-block: var(--civic-input-group-input-padding-y);
  padding-inline: var(--civic-input-group-input-padding-x);
  border: 0;
  border-radius: 0;
  outline: none;
  background: transparent;
  color: var(--civic-input-group-input-fg);
  font-family: var(--civic-input-group-input-font-family);
  font-size: var(--civic-input-group-input-font-size);
  line-height: var(--civic-input-group-input-line-height);
  box-shadow: none;
}

::slotted(input) {
  height: calc(var(--civic-input-group-height) - 2 * var(--civic-input-group-border-width));
}

::slotted(input:disabled),
::slotted(textarea:disabled) {
  opacity: var(--civic-input-group-disabled-opacity);
  cursor: not-allowed;
}

::slotted(textarea) {
  padding-block: var(--civic-input-group-addon-block-padding);
  resize: none;
}

:host(civic-input-group-addon) {
  display: flex;
}

[part=addon] {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: var(--civic-input-group-addon-gap);
  padding-block: var(--civic-input-group-addon-padding-y);
  color: var(--civic-input-group-addon-fg);
  font-family: var(--civic-input-group-addon-font-family);
  font-size: var(--civic-input-group-addon-font-size);
  font-weight: var(--civic-input-group-addon-font-weight);
  line-height: var(--civic-input-group-addon-line-height);
  cursor: text;
  user-select: none;
}

:host([align=inline-start]) [part=addon] {
  padding-inline-start: var(--civic-input-group-addon-padding-x);
}

:host([align=inline-end]) [part=addon] {
  padding-inline-end: var(--civic-input-group-addon-padding-x);
}

:host([align^=block-]) [part=addon] {
  justify-content: space-between;
  padding-inline: var(--civic-input-group-addon-padding-x);
}

:host([align=block-start]) [part=addon] {
  padding-block-start: var(--civic-input-group-addon-block-padding);
}

:host([align=block-end]) [part=addon] {
  padding-block-end: var(--civic-input-group-addon-block-padding);
}

::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-input-group-icon-size);
  height: var(--civic-input-group-icon-size);
}

:host(civic-input-group-text),
:host(civic-input-group-button) {
  display: inline-flex;
}

[part=text] {
  display: flex;
  align-items: center;
  gap: var(--civic-input-group-addon-gap);
  color: var(--civic-input-group-addon-fg);
}
`;
