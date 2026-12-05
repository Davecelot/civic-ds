// GENERATED from Textarea.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const textareaStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-textarea-gap);
}

[part=label] {
  color: var(--civic-textarea-label-fg);
  font-family: var(--civic-textarea-font-family);
  font-size: var(--civic-textarea-label-font-size);
  font-weight: var(--civic-textarea-label-font-weight);
  line-height: var(--civic-textarea-label-line-height);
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

[part=textarea] {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  display: block;
  min-height: var(--civic-textarea-min-height);
  resize: vertical;
  margin: 0;
  padding: var(--civic-textarea-padding-y) var(--civic-textarea-padding-x);
  border: var(--civic-textarea-border-width) solid var(--civic-textarea-border);
  border-radius: var(--civic-textarea-radius);
  background: var(--civic-textarea-bg);
  color: var(--civic-textarea-fg);
  font-family: var(--civic-textarea-font-family);
  font-size: var(--civic-textarea-font-size);
  line-height: var(--civic-textarea-line-height);
  box-shadow: var(--civic-textarea-shadow);
  transition-property: color, border-color, box-shadow;
  transition-duration: var(--civic-textarea-transition-duration);
  transition-timing-function: var(--civic-textarea-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=textarea] {
    transition: none;
    animation: none;
  }
}
[part=textarea]::placeholder {
  color: var(--civic-textarea-placeholder);
  opacity: 1;
}
[part=textarea]:focus-visible {
  border-color: var(--civic-textarea-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-textarea-focus-ring-width) var(--civic-textarea-focus-ring-color);
}
@media (forced-colors: active) {
  [part=textarea]:focus-visible {
    outline: var(--civic-textarea-focus-ring-width) solid CanvasText;
  }
}
[part=textarea][aria-invalid=true] {
  border-color: var(--civic-textarea-border-invalid);
}
[part=textarea][aria-invalid=true]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-textarea-focus-ring-width) var(--civic-textarea-border-invalid);
}
@media (forced-colors: active) {
  [part=textarea][aria-invalid=true]:focus-visible {
    outline: var(--civic-textarea-focus-ring-width) solid CanvasText;
  }
}
[part=textarea]:disabled {
  opacity: var(--civic-textarea-disabled-opacity);
  cursor: not-allowed;
}

[part=description],
[part=error] {
  margin: 0;
  font-family: var(--civic-textarea-font-family);
  font-size: var(--civic-textarea-description-font-size);
  line-height: var(--civic-textarea-description-line-height);
}

[part=description] {
  color: var(--civic-textarea-description-fg);
}

[part=error] {
  color: var(--civic-textarea-error-fg);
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
