// GENERATED from Kbd.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const kbdStyles = css`
:host {
  display: inline-flex;
  vertical-align: middle;
}

:host([hidden]) {
  display: none;
}

[part=key] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--civic-kbd-gap);
  width: fit-content;
  height: var(--civic-kbd-height);
  min-width: var(--civic-kbd-min-width);
  padding-inline: var(--civic-kbd-padding-x);
  border-radius: var(--civic-kbd-radius);
  background: var(--civic-kbd-bg);
  color: var(--civic-kbd-fg);
  font-family: var(--civic-kbd-font-family);
  font-size: var(--civic-kbd-font-size);
  font-weight: var(--civic-kbd-font-weight);
  pointer-events: none;
  user-select: none;
}

::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-kbd-icon-size);
  height: var(--civic-kbd-icon-size);
}

[part=group] {
  font: inherit;
  display: inline-flex;
  align-items: center;
  gap: var(--civic-kbd-group-gap);
}
`;
