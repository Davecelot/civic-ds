// GENERATED from DateInput.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const dateInputStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-date-input-fields-gap);
}

[part=legend] {
  color: var(--civic-date-input-label-fg);
  font-family: var(--civic-date-input-font-family);
  font-size: var(--civic-date-input-label-font-size);
  font-weight: var(--civic-date-input-label-font-weight);
  line-height: var(--civic-date-input-label-line-height);
}

:host([hide-label]) [part=legend] {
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

[part=fields] {
  display: flex;
  align-items: flex-end;
  gap: var(--civic-date-input-fields-gap);
}

.segment {
  display: flex;
  flex-direction: column;
  gap: var(--civic-date-input-fields-gap);
}

.sublabel {
  color: var(--civic-date-input-sublabel-fg);
  font-family: var(--civic-date-input-font-family);
  font-size: var(--civic-date-input-sublabel-font-size);
  line-height: var(--civic-date-input-sublabel-line-height);
}

.subfield {
  box-sizing: border-box;
  width: calc(2ch + 2 * var(--civic-date-input-padding-x) + 2 * var(--civic-date-input-border-width));
  height: var(--civic-date-input-height);
  margin: 0;
  padding: 0 var(--civic-date-input-padding-x);
  border: var(--civic-date-input-border-width) solid var(--civic-date-input-border);
  border-radius: var(--civic-date-input-radius);
  background: var(--civic-date-input-bg);
  color: var(--civic-date-input-fg);
  font-family: var(--civic-date-input-font-family);
  font-size: var(--civic-date-input-font-size);
  line-height: var(--civic-date-input-line-height);
  text-align: center;
}
.subfield::placeholder {
  color: var(--civic-date-input-placeholder);
  opacity: 1;
}
.subfield:disabled {
  opacity: var(--civic-date-input-disabled-opacity);
  cursor: not-allowed;
}

[part=year-input] {
  width: calc(4ch + 2 * var(--civic-date-input-padding-x) + 2 * var(--civic-date-input-border-width));
}

[part=fields]:focus-within .subfield:not([aria-invalid=true]) {
  border-color: var(--civic-date-input-focus-ring-color);
}

[part=fields]:focus-within .subfield[aria-invalid=true] {
  border-color: var(--civic-date-input-border-invalid);
}

.subfield:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-date-input-focus-ring-width) var(--civic-date-input-focus-ring-color);
}
@media (forced-colors: active) {
  .subfield:focus-visible {
    outline: var(--civic-date-input-focus-ring-width) solid CanvasText;
  }
}

.subfield[aria-invalid=true] {
  border-color: var(--civic-date-input-border-invalid);
}

.subfield[aria-invalid=true]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-date-input-focus-ring-width) var(--civic-date-input-border-invalid);
}
@media (forced-colors: active) {
  .subfield[aria-invalid=true]:focus-visible {
    outline: var(--civic-date-input-focus-ring-width) solid CanvasText;
  }
}

[part=separator] {
  align-self: flex-end;
  padding-bottom: calc((var(--civic-date-input-height) - var(--civic-date-input-sublabel-font-size)) / 2);
  color: var(--civic-date-input-separator);
  font-family: var(--civic-date-input-font-family);
  font-size: var(--civic-date-input-sublabel-font-size);
  line-height: var(--civic-date-input-sublabel-line-height);
}

[part=description],
[part=error] {
  margin: 0;
  font-family: var(--civic-date-input-font-family);
  font-size: var(--civic-date-input-description-font-size);
  line-height: var(--civic-date-input-description-line-height);
}

[part=description] {
  color: var(--civic-date-input-description-fg);
}

[part=error] {
  color: var(--civic-date-input-error-fg);
  font-size: var(--civic-date-input-error-font-size);
  line-height: var(--civic-date-input-error-line-height);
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
