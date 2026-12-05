// GENERATED from SummaryList.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const summaryListStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-summary-list) {
  font-family: var(--civic-summary-list-font-family);
  font-size: var(--civic-summary-list-font-size);
  line-height: var(--civic-summary-list-line-height);
}

[part=root] {
  display: flex;
  flex-direction: column;
  row-gap: var(--civic-summary-list-row-gap);
}

:host(civic-summary-list-row) {
  display: block;
  padding-block: var(--civic-summary-list-row-padding-y);
  border-bottom: var(--civic-summary-list-divider-thickness) solid var(--civic-summary-list-divider);
  color: var(--civic-summary-list-answer-fg);
}

:host(civic-summary-list-row:last-child) {
  border-bottom: none;
}

[part=row] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: var(--civic-summary-list-gap);
  row-gap: var(--civic-summary-list-action-gap);
}

[part=question] {
  color: var(--civic-summary-list-question-fg);
  font-weight: var(--civic-summary-list-question-font-weight);
}

[part=answer] {
  overflow-wrap: anywhere;
  color: var(--civic-summary-list-answer-fg);
}

.fallback {
  color: var(--civic-summary-list-unanswered-fg);
}

[part=action] {
  grid-column: 2;
  color: var(--civic-summary-list-action-fg);
}

[part=action] ::slotted(*) {
  text-underline-offset: var(--civic-summary-list-action-underline-offset);
}

:host(civic-summary-list-group) {
  display: block;
}

[part=label] {
  display: block;
  margin-top: var(--civic-summary-list-group-label-margin-top);
  color: var(--civic-summary-list-group-label-fg);
  font-size: var(--civic-summary-list-group-label-font-size);
  font-weight: var(--civic-summary-list-group-label-font-weight);
  line-height: var(--civic-summary-list-group-label-line-height);
}
`;
