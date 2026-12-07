// GENERATED from RadioGroup.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const radioGroupStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=group] {
  display: grid;
  gap: var(--civic-radio-group-gap);
}

:host([orientation=horizontal]) [part=group] {
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  gap: var(--civic-radio-group-gap-horizontal);
}

:host(civic-radio-group-item) {
  display: block;
}

[part=root] {
  display: inline-flex;
  align-items: center;
  gap: var(--civic-radio-group-item-gap);
  min-height: var(--civic-radio-group-size);
  color: var(--civic-radio-group-label-fg);
  font-family: var(--civic-radio-group-label-font-family);
  font-size: var(--civic-radio-group-label-font-size);
  font-weight: var(--civic-radio-group-label-font-weight);
  line-height: var(--civic-radio-group-label-line-height);
  cursor: pointer;
}

[part=control] {
  appearance: none;
  box-sizing: border-box;
  display: grid;
  flex-shrink: 0;
  place-content: center;
  width: var(--civic-radio-group-size);
  height: var(--civic-radio-group-size);
  margin: 0;
  border: var(--civic-radio-group-border-width) solid var(--civic-radio-group-border);
  border-radius: var(--civic-radio-group-radius);
  background: var(--civic-radio-group-bg);
  box-shadow: var(--civic-radio-group-shadow);
  cursor: inherit;
  transition-property: box-shadow, opacity;
  transition-duration: var(--civic-radio-group-transition-duration);
  transition-timing-function: var(--civic-radio-group-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=control] {
    transition: none;
    animation: none;
  }
}
[part=control]::before {
  content: "";
  width: 50%;
  height: 50%;
  min-width: 50%;
  min-height: 50%;
  border-radius: inherit;
  background: transparent;
  transform: scale(0);
}
[part=control]:checked::before {
  background: var(--civic-radio-group-dot);
  transform: none;
  transition: transform var(--civic-radio-group-dot-duration) var(--civic-radio-group-dot-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=control]:checked::before {
    transition: none;
    animation: none;
  }
}
@media (forced-colors: active) {
  [part=control]:checked::before {
    background: CanvasText;
  }
}
[part=control]:focus-visible {
  outline: var(--civic-radio-group-focus-ring-width) solid var(--civic-radio-group-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  [part=control]:focus-visible {
    outline-color: CanvasText;
  }
}
[part=control]:disabled {
  cursor: not-allowed;
}

[part=root]:has([part=control]:disabled) {
  opacity: var(--civic-radio-group-disabled-opacity);
  cursor: not-allowed;
}
`;
