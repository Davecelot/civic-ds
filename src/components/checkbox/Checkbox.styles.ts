// GENERATED from Checkbox.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const checkboxStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--civic-checkbox-gap);
  row-gap: var(--civic-checkbox-content-gap);
  align-items: start;
  font-family: var(--civic-checkbox-font-family);
}

[part=control] {
  position: relative;
  display: inline-flex;
  grid-column: 1;
  grid-row: 1;
  margin-block: calc((var(--civic-checkbox-label-font-size) * var(--civic-checkbox-label-line-height) - var(--civic-checkbox-size)) / 2);
  color: var(--civic-checkbox-checked-fg);
}

[part=input] {
  appearance: none;
  box-sizing: border-box;
  width: var(--civic-checkbox-size);
  height: var(--civic-checkbox-size);
  margin: 0;
  border: var(--civic-checkbox-border-width) solid var(--civic-checkbox-border);
  border-radius: var(--civic-checkbox-radius);
  background: var(--civic-checkbox-bg);
  box-shadow: var(--civic-checkbox-shadow);
  cursor: pointer;
  transition-property: color, background-color, border-color, box-shadow;
  transition-duration: var(--civic-checkbox-transition-duration);
  transition-timing-function: var(--civic-checkbox-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=input] {
    transition: none;
    animation: none;
  }
}
[part=input]:checked, [part=input]:indeterminate {
  border-color: var(--civic-checkbox-checked-border);
  background: var(--civic-checkbox-checked-bg);
}
[part=input]:focus-visible {
  border-color: var(--civic-checkbox-focus-ring-color);
  outline: var(--civic-checkbox-focus-ring-width) solid var(--civic-checkbox-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=input]:focus-visible {
    outline-color: CanvasText;
  }
}
[part=input][aria-invalid=true] {
  border-color: var(--civic-checkbox-border-invalid);
}
[part=input][aria-invalid=true]:focus-visible {
  outline: var(--civic-checkbox-focus-ring-width) solid var(--civic-checkbox-border-invalid);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=input][aria-invalid=true]:focus-visible {
    outline-color: CanvasText;
  }
}
[part=input]:disabled {
  opacity: var(--civic-checkbox-disabled-opacity);
  cursor: not-allowed;
}
[part=input]:checked:not(:indeterminate) ~ [data-icon=check], [part=input]:indeterminate ~ [data-icon=indeterminate] {
  opacity: 1;
  transform: none;
  transition-property: opacity, transform;
  transition-duration: var(--civic-checkbox-indicator-duration);
  transition-timing-function: var(--civic-checkbox-indicator-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=input]:checked:not(:indeterminate) ~ [data-icon=check], [part=input]:indeterminate ~ [data-icon=indeterminate] {
    transition: none;
    animation: none;
  }
}

[data-icon] {
  position: absolute;
  inset: 0;
  display: block;
  opacity: 0;
  /* sketchbook-allow-literal: start scale of the mark's enter; no semantic scale token yet (contract Q3) */
  transform: scale(0.5);
  width: 100%;
  height: 100%;
  pointer-events: none;
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  /* sketchbook-allow-literal: stroke width is in svg user units, not CSS length */
  stroke-width: 2;
}

[part=label] {
  grid-column: 2;
  grid-row: 1;
  color: var(--civic-checkbox-label-fg);
  font-size: var(--civic-checkbox-label-font-size);
  font-weight: var(--civic-checkbox-label-font-weight);
  line-height: var(--civic-checkbox-label-line-height);
  cursor: pointer;
}

:host(:disabled) [part=label] {
  opacity: var(--civic-checkbox-disabled-opacity);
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
  font-size: var(--civic-checkbox-description-font-size);
  line-height: var(--civic-checkbox-description-line-height);
}

[part=description] {
  grid-row: 2;
  color: var(--civic-checkbox-description-fg);
}

[part=error] {
  grid-row: auto;
  color: var(--civic-checkbox-error-fg);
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
`;
