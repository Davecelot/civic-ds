// GENERATED from ErrorSummary.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const errorSummaryStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

:host(civic-error-summary) {
  box-sizing: border-box;
  padding: var(--civic-error-summary-padding-y) var(--civic-error-summary-padding-x);
  border: var(--civic-error-summary-border-width) solid var(--civic-error-summary-border);
  border-radius: var(--civic-error-summary-radius);
  background: var(--civic-error-summary-bg);
  color: var(--civic-error-summary-fg);
  font-family: var(--civic-error-summary-font-family);
  font-size: var(--civic-error-summary-font-size);
  line-height: var(--civic-error-summary-line-height);
}

:host(civic-error-summary:focus) {
  border-color: var(--civic-error-summary-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-error-summary-focus-ring-width) var(--civic-error-summary-focus-ring-color);
}
@media (forced-colors: active) {
  :host(civic-error-summary:focus) {
    outline: var(--civic-error-summary-focus-ring-width) solid CanvasText;
  }
}

[part=heading] {
  margin: 0;
  color: var(--civic-error-summary-heading-fg);
  font-family: var(--civic-error-summary-font-family);
  font-size: var(--civic-error-summary-heading-font-size);
  font-weight: var(--civic-error-summary-heading-font-weight);
  line-height: var(--civic-error-summary-heading-line-height);
}

[part=description] {
  margin: 0;
  color: var(--civic-error-summary-description-fg);
}

[part=items] {
  margin: var(--civic-error-summary-list-margin-top) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  row-gap: var(--civic-error-summary-list-gap);
}

::slotted(li) {
  color: var(--civic-error-summary-item-fg);
  font-weight: var(--civic-error-summary-item-font-weight);
  overflow-wrap: anywhere;
}
`;
