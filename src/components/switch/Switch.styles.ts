// GENERATED from Switch.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const switchStyles = css`
:host {
  display: block;
  --_width: var(--civic-switch-width);
  --_height: var(--civic-switch-height);
  --_thumb: var(--civic-switch-thumb-size);
}

:host([size=small]) {
  --_width: var(--civic-switch-sm-width);
  --_height: var(--civic-switch-sm-height);
  --_thumb: var(--civic-switch-sm-thumb-size);
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--civic-switch-gap);
  row-gap: var(--civic-switch-content-gap);
  align-items: start;
  font-family: var(--civic-switch-font-family);
}

[part=control] {
  position: relative;
  display: inline-flex;
  grid-column: 1;
  grid-row: 1;
  margin-block: calc((var(--civic-switch-label-font-size) * var(--civic-switch-label-line-height) - var(--_height)) / 2);
}

[part=input] {
  appearance: none;
  box-sizing: border-box;
  width: var(--_width);
  height: var(--_height);
  margin: 0;
  border: var(--civic-switch-border-width) solid var(--civic-switch-border);
  border-radius: var(--civic-switch-radius);
  background: var(--civic-switch-track-bg);
  box-shadow: var(--civic-switch-shadow);
  cursor: pointer;
  transition-property: background-color, border-color, box-shadow;
  transition-duration: var(--civic-switch-transition-duration);
  transition-timing-function: var(--civic-switch-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=input] {
    transition: none;
    animation: none;
  }
}
[part=input]:checked {
  border-color: var(--civic-switch-checked-bg);
  background: var(--civic-switch-checked-bg);
}
[part=input]:focus-visible {
  border-color: var(--civic-switch-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-switch-focus-ring-width) var(--civic-switch-focus-ring-color);
}
@media (forced-colors: active) {
  [part=input]:focus-visible {
    outline: var(--civic-switch-focus-ring-width) solid CanvasText;
  }
}
[part=input][aria-invalid=true] {
  border-color: var(--civic-switch-border-invalid);
}
[part=input][aria-invalid=true]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-switch-focus-ring-width) var(--civic-switch-border-invalid);
}
@media (forced-colors: active) {
  [part=input][aria-invalid=true]:focus-visible {
    outline: var(--civic-switch-focus-ring-width) solid CanvasText;
  }
}
[part=input]:disabled {
  opacity: var(--civic-switch-disabled-opacity);
  cursor: not-allowed;
}
[part=input]:checked ~ [part=thumb] {
  transform: translateX(calc(var(--_width) - var(--_thumb) - 2 * var(--civic-switch-inset)));
  background: var(--civic-switch-thumb-checked-bg);
}
[part=input]:disabled ~ [part=thumb] {
  opacity: var(--civic-switch-disabled-opacity);
}

[part=thumb] {
  position: absolute;
  top: calc((var(--_height) - var(--_thumb)) / 2);
  left: var(--civic-switch-inset);
  width: var(--_thumb);
  height: var(--_thumb);
  border-radius: var(--civic-switch-radius);
  background: var(--civic-switch-thumb-bg);
  pointer-events: none;
  transition: transform var(--civic-switch-transition-duration) var(--civic-switch-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=thumb] {
    transition: none;
    animation: none;
  }
}

[part=label] {
  grid-column: 2;
  grid-row: 1;
  color: var(--civic-switch-label-fg);
  font-size: var(--civic-switch-label-font-size);
  font-weight: var(--civic-switch-label-font-weight);
  line-height: var(--civic-switch-label-line-height);
  cursor: pointer;
}

:host(:disabled) [part=label] {
  opacity: var(--civic-switch-disabled-opacity);
  cursor: not-allowed;
}

:host([hide-label]) [part=label] {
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

[part=description],
[part=error] {
  grid-column: 2;
  margin: 0;
  font-size: var(--civic-switch-description-font-size);
  line-height: var(--civic-switch-description-line-height);
}

[part=description] {
  grid-row: 2;
  color: var(--civic-switch-description-fg);
}

[part=error] {
  grid-row: auto;
  color: var(--civic-switch-error-fg);
}

[part=error]:empty {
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

@media (forced-colors: active) {
  [part=thumb] {
    background: CanvasText;
  }
  [part=input]:checked {
    background: Highlight;
  }
  [part=input]:checked ~ [part=thumb] {
    background: HighlightText;
  }
}
`;
