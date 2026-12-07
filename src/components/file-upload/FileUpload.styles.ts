// GENERATED from FileUpload.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const fileUploadStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-file-upload-list-gap);
}

[part=label] {
  color: var(--civic-file-upload-label-fg);
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-label-font-size);
  font-weight: var(--civic-file-upload-label-font-weight);
  line-height: var(--civic-file-upload-label-line-height);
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

[part=dropzone] {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--civic-file-upload-list-gap);
  min-height: var(--civic-file-upload-min-height);
  padding: var(--civic-file-upload-padding);
  border: var(--civic-file-upload-border-width) dashed var(--civic-file-upload-border);
  border-radius: var(--civic-file-upload-radius);
  background: var(--civic-file-upload-bg);
  color: var(--civic-file-upload-fg);
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-font-size);
  line-height: var(--civic-file-upload-line-height);
  cursor: pointer;
}
[part=dropzone]:focus-within {
  border-color: var(--civic-file-upload-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-file-upload-focus-ring-width) var(--civic-file-upload-focus-ring-color);
}
@media (forced-colors: active) {
  [part=dropzone]:focus-within {
    outline: var(--civic-file-upload-focus-ring-width) solid CanvasText;
  }
}
[part=dropzone][data-dragover] {
  border-color: var(--civic-file-upload-border-dragover);
  background: var(--civic-file-upload-dragover-bg);
}
[part=dropzone]:hover {
  border-color: var(--civic-file-upload-border-dragover);
}

:host([aria-invalid=true]) [part=dropzone] {
  border-color: var(--civic-file-upload-border-invalid);
}
:host([aria-invalid=true]) [part=dropzone]:focus-within {
  border-color: var(--civic-file-upload-border-invalid);
  outline: none;
  box-shadow: 0 0 0 var(--civic-file-upload-focus-ring-width) var(--civic-file-upload-border-invalid);
}
@media (forced-colors: active) {
  :host([aria-invalid=true]) [part=dropzone]:focus-within {
    outline: var(--civic-file-upload-focus-ring-width) solid CanvasText;
  }
}

[part=file-input] {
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

[part=guidance] {
  color: var(--civic-file-upload-description-fg);
}

[part=file-list] {
  margin: var(--civic-file-upload-list-margin-top) 0 0;
  padding: 0;
  list-style: none;
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-font-size);
  line-height: var(--civic-file-upload-line-height);
}

:host([disabled]) [part=dropzone] {
  cursor: not-allowed;
  opacity: var(--civic-file-upload-disabled-opacity);
}

:host([disabled]) [part=file-list] {
  opacity: var(--civic-file-upload-disabled-opacity);
}

[part=file-row] {
  display: flex;
  align-items: center;
  gap: var(--civic-file-upload-list-gap);
  padding: var(--civic-file-upload-row-padding-y) 0;
  border-bottom: var(--civic-file-upload-border-width) solid var(--civic-file-upload-row-divider);
  color: var(--civic-file-upload-row-fg);
}

[part=row-name] {
  min-width: 0;
  overflow-wrap: anywhere;
}

[part=row-size] {
  color: var(--civic-file-upload-description-fg);
  white-space: nowrap;
}

[part=remove-action] {
  box-sizing: border-box;
  min-height: calc(var(--civic-file-upload-row-padding-y) * 12);
  margin-inline-start: auto;
  padding: 0 var(--civic-file-upload-row-padding-y);
  border: 0;
  border-radius: var(--civic-file-upload-radius);
  background: transparent;
  color: var(--civic-file-upload-remove-fg);
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-font-size);
  line-height: var(--civic-file-upload-line-height);
  cursor: pointer;
}
[part=remove-action]:hover {
  text-decoration: underline;
}
[part=remove-action]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-file-upload-focus-ring-width) var(--civic-file-upload-focus-ring-color);
}
@media (forced-colors: active) {
  [part=remove-action]:focus-visible {
    outline: var(--civic-file-upload-focus-ring-width) solid CanvasText;
  }
}
[part=remove-action]:disabled {
  cursor: not-allowed;
  opacity: var(--civic-file-upload-disabled-opacity);
}

[part=description],
[part=error] {
  margin: 0;
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-description-font-size);
  line-height: var(--civic-file-upload-description-line-height);
}

[part=description] {
  color: var(--civic-file-upload-description-fg);
}

[part=error] {
  color: var(--civic-file-upload-error-fg);
  font-size: var(--civic-file-upload-error-font-size);
  line-height: var(--civic-file-upload-error-line-height);
}

[part=status] {
  margin: 0;
  color: var(--civic-file-upload-description-fg);
  font-family: var(--civic-file-upload-font-family);
  font-size: var(--civic-file-upload-description-font-size);
  line-height: var(--civic-file-upload-description-line-height);
}

[part=error]:empty,
[part=status]:empty {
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
