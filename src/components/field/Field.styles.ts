// GENERATED from Field.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const fieldStyles = css`
:host {
  display: block;
  font-family: var(--civic-field-font-family);
}

:host([hidden]),
:host(civic-field-error[data-empty]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-field-gap);
}

:host([orientation=horizontal]) [part=field] {
  flex-direction: row;
  align-items: flex-start;
}

[part=group] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-field-group-gap);
}

[part=fieldset] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-field-set-gap);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

[part=legend] {
  margin-bottom: var(--civic-field-legend-margin-bottom);
  padding: 0;
  color: var(--civic-field-legend-fg);
  font-size: var(--civic-field-legend-font-size);
  font-weight: var(--civic-field-legend-font-weight);
  line-height: var(--civic-field-legend-line-height);
}

:host(civic-field-label) {
  width: fit-content;
}

[part=label] {
  display: flex;
  color: var(--civic-field-label-fg);
  font-size: var(--civic-field-label-font-size);
  font-weight: var(--civic-field-label-font-weight);
  line-height: var(--civic-field-label-line-height);
}

:host(civic-field-label[data-invalid]) [part=label] {
  color: var(--civic-field-label-fg-invalid);
}

[part=title] {
  color: var(--civic-field-title-fg);
  font-size: var(--civic-field-title-font-size);
  font-weight: var(--civic-field-title-font-weight);
  line-height: var(--civic-field-title-line-height);
}

[part=description] {
  margin: 0;
  color: var(--civic-field-description-fg);
  font-size: var(--civic-field-description-font-size);
  line-height: var(--civic-field-description-line-height);
}

[part=error] {
  color: var(--civic-field-error-fg);
  font-size: var(--civic-field-error-font-size);
  font-weight: var(--civic-field-error-font-weight);
  line-height: var(--civic-field-error-line-height);
}

:host(civic-field-content) {
  flex: 1;
}

[part=content] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-field-content-gap);
}

[part=separator] {
  display: flex;
  align-items: center;
}

[part=line] {
  flex: 1;
  height: var(--civic-field-separator-thickness);
  background: var(--civic-field-separator-line);
}
@media (forced-colors: active) {
  [part=line] {
    background: CanvasText;
  }
}

[part=text] {
  display: none;
  padding-inline: var(--civic-field-separator-text-padding-x);
  background: var(--civic-field-separator-text-bg);
  color: var(--civic-field-separator-text-fg);
  font-size: var(--civic-field-separator-font-size);
  line-height: var(--civic-field-separator-line-height);
}

:host([data-has-text]) [part=text] {
  display: block;
}

:host(:not([data-has-text])) [part=line]:last-child {
  display: none;
}
`;
