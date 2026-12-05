// GENERATED from Label.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const labelStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=label] {
  display: flex;
  align-items: center;
  gap: var(--civic-label-gap);
  color: var(--civic-label-fg);
  font-family: var(--civic-label-font-family);
  font-size: var(--civic-label-font-size);
  font-weight: var(--civic-label-font-weight);
  line-height: var(--civic-label-line-height);
  user-select: none;
}

::slotted(svg) {
  flex-shrink: 0;
}

:host([disabled]) [part=label] {
  opacity: var(--civic-label-disabled-opacity);
  cursor: not-allowed;
}
`;
