// GENERATED from Card.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const cardStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-card) {
  --_inset: var(--civic-card-padding);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  gap: var(--civic-card-gap);
  padding-block: var(--civic-card-padding);
  border: var(--civic-card-border-width) solid var(--civic-card-border);
  border-radius: var(--civic-card-radius);
  background: var(--civic-card-bg);
  color: var(--civic-card-fg);
  font-family: var(--civic-card-font-family);
  box-shadow: var(--civic-card-shadow);
}

:host(civic-card[size=small]) {
  --_inset: var(--civic-card-padding-sm);
  gap: var(--civic-card-gap-sm);
  padding-block: var(--civic-card-padding-sm);
}

:host(civic-card-header),
:host(civic-card-content),
:host(civic-card-footer) {
  padding-inline: var(--_inset, var(--civic-card-padding));
}

:host(civic-card-header) {
  display: grid;
  grid-template-rows: auto auto;
  grid-auto-rows: min-content;
  align-items: start;
  gap: var(--civic-card-header-gap);
}

:host(civic-card-header[data-has-action]) {
  grid-template-columns: 1fr auto;
}

::slotted(civic-card-action) {
  grid-column: 2;
  grid-row: 1/span 2;
  align-self: start;
  justify-self: end;
}

:host(civic-card-title) {
  display: block;
  font-size: var(--civic-card-title-font-size);
  font-weight: var(--civic-card-title-font-weight);
  line-height: var(--civic-card-title-line-height);
}

:host(civic-card-description) {
  display: block;
  color: var(--civic-card-description-fg);
  font-size: var(--civic-card-description-font-size);
  line-height: var(--civic-card-description-line-height);
}

:host(civic-card-action),
:host(civic-card-content) {
  display: block;
}

:host(civic-card-footer) {
  display: flex;
  align-items: center;
}
`;
