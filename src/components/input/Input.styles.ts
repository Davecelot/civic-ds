// GENERATED from Input.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const inputStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-input-gap);
}

[part=label] {
  color: var(--civic-input-label-fg);
  font-family: var(--civic-input-font-family);
  font-size: var(--civic-input-label-font-size);
  font-weight: var(--civic-input-label-font-weight);
  line-height: var(--civic-input-label-line-height);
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

[part=input] {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--civic-input-height);
  margin: 0;
  padding: var(--civic-input-padding-y) var(--civic-input-padding-x);
  border: var(--civic-input-border-width) solid var(--civic-input-border);
  border-radius: var(--civic-input-radius);
  background: var(--civic-input-bg);
  color: var(--civic-input-fg);
  font-family: var(--civic-input-font-family);
  font-size: var(--civic-input-font-size);
  line-height: var(--civic-input-line-height);
  box-shadow: var(--civic-input-shadow);
  transition-property: color, border-color, box-shadow;
  transition-duration: var(--civic-input-transition-duration);
  transition-timing-function: var(--civic-input-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=input] {
    transition: none;
    animation: none;
  }
}
[part=input]::placeholder {
  color: var(--civic-input-placeholder);
  opacity: 1;
}
[part=input]:focus-visible {
  border-color: var(--civic-input-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-input-focus-ring-width) var(--civic-input-focus-ring-color);
}
@media (forced-colors: active) {
  [part=input]:focus-visible {
    outline: var(--civic-input-focus-ring-width) solid CanvasText;
  }
}
[part=input][aria-invalid=true] {
  border-color: var(--civic-input-border-invalid);
}
[part=input][aria-invalid=true]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-input-focus-ring-width) var(--civic-input-border-invalid);
}
@media (forced-colors: active) {
  [part=input][aria-invalid=true]:focus-visible {
    outline: var(--civic-input-focus-ring-width) solid CanvasText;
  }
}
[part=input]:disabled {
  opacity: var(--civic-input-disabled-opacity);
  cursor: not-allowed;
}

[part=description],
[part=error] {
  margin: 0;
  font-family: var(--civic-input-font-family);
  font-size: var(--civic-input-description-font-size);
  line-height: var(--civic-input-description-line-height);
}

[part=description] {
  color: var(--civic-input-description-fg);
}

[part=error] {
  color: var(--civic-input-error-fg);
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
