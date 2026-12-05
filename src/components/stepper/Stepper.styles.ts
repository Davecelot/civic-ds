// GENERATED from Stepper.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const stepperStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-stepper) {
  font-family: var(--civic-stepper-font-family);
  font-size: var(--civic-stepper-font-size);
  font-weight: var(--civic-stepper-font-weight);
  line-height: var(--civic-stepper-line-height);
  overflow-wrap: break-word;
  --_stepper-gap: var(--civic-stepper-gap);
  --_stepper-row-direction: column;
  --_stepper-head-direction: row;
  --_stepper-indicator-size: var(--civic-stepper-indicator-size);
  --_stepper-indicator-font-size: var(--civic-stepper-indicator-font-size);
  --_stepper-font-size: var(--civic-stepper-font-size);
  --_stepper-label-gap-top: var(--civic-stepper-label-gap);
  --_stepper-label-gap-start: 0px;
  --_stepper-connector-block: var(--civic-stepper-connector-thickness);
  --_stepper-connector-inline: var(--civic-stepper-connector-length);
  --_stepper-connector-flex: none;
}

:host(civic-stepper[orientation=vertical]) {
  --_stepper-row-direction: row;
  --_stepper-head-direction: column;
  --_stepper-label-gap-top: 0px;
  --_stepper-label-gap-start: var(--civic-stepper-label-gap);
  --_stepper-connector-block: var(--civic-stepper-connector-length);
  --_stepper-connector-inline: var(--civic-stepper-connector-thickness);
  --_stepper-connector-flex: 1 1 auto;
}

:host(civic-stepper[size=small]),
:host(civic-stepper[size=tiny]) {
  --_stepper-indicator-size: var(--civic-stepper-indicator-size-sm);
  --_stepper-indicator-font-size: var(--civic-stepper-indicator-font-size-sm);
  --_stepper-font-size: var(--civic-stepper-font-size-sm);
  --_stepper-gap: var(--civic-stepper-gap-sm);
}

[part=root] {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  column-gap: var(--_stepper-gap, var(--civic-stepper-gap));
  row-gap: var(--_stepper-gap, var(--civic-stepper-gap));
}

:host([orientation=vertical]) [part=root] {
  flex-direction: column;
}

:host(civic-stepper-step) {
  display: flex;
  flex-direction: var(--_stepper-row-direction);
  min-width: 0;
  color: var(--civic-stepper-upcoming-fg);
  transition: color var(--civic-stepper-transition-duration) var(--civic-stepper-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-stepper-step) {
    transition: none;
    animation: none;
  }
}

.head {
  display: flex;
  flex-direction: var(--_stepper-head-direction);
  align-items: center;
  gap: var(--_stepper-gap, var(--civic-stepper-gap));
}

[part=indicator] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  inline-size: var(--_stepper-indicator-size, var(--civic-stepper-indicator-size));
  block-size: var(--_stepper-indicator-size, var(--civic-stepper-indicator-size));
  border-radius: var(--civic-stepper-radius);
  border: var(--civic-stepper-connector-thickness) solid var(--civic-stepper-upcoming-indicator-border);
  background: var(--civic-stepper-upcoming-indicator-bg);
  color: var(--civic-stepper-upcoming-indicator-fg);
  font-size: var(--_stepper-indicator-font-size, var(--civic-stepper-indicator-font-size));
  font-weight: var(--civic-stepper-font-weight-current);
  transition: background-color var(--civic-stepper-transition-duration) var(--civic-stepper-transition-easing), color var(--civic-stepper-transition-duration) var(--civic-stepper-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=indicator] {
    transition: none;
    animation: none;
  }
}

[part=indicator] svg {
  inline-size: var(--civic-stepper-icon-size);
  block-size: var(--civic-stepper-icon-size);
}

[part=connector] {
  flex: var(--_stepper-connector-flex, none);
  inline-size: var(--_stepper-connector-inline, var(--civic-stepper-connector-length));
  block-size: var(--_stepper-connector-block, var(--civic-stepper-connector-thickness));
  border-radius: var(--civic-stepper-radius);
  background: var(--civic-stepper-connector);
}

:host(civic-stepper-step:last-child) [part=connector] {
  display: none;
}

[part=label] {
  display: block;
  margin-top: var(--_stepper-label-gap-top, var(--civic-stepper-label-gap));
  margin-inline-start: var(--_stepper-label-gap-start, 0px);
  color: var(--civic-stepper-upcoming-fg);
}

:host(civic-stepper-step) slot[name=description]::slotted(*) {
  display: block;
  font-size: var(--civic-stepper-font-size-sm);
  color: var(--civic-stepper-current-description-fg);
}

:host(civic-stepper-step) ::slotted(a:focus-visible) {
  outline: none;
  box-shadow: 0 0 0 var(--civic-stepper-focus-ring-width) var(--civic-stepper-focus-ring-color);
}
@media (forced-colors: active) {
  :host(civic-stepper-step) ::slotted(a:focus-visible) {
    outline: var(--civic-stepper-focus-ring-width) solid CanvasText;
  }
}

:host(civic-stepper-step[state=current]) {
  color: var(--civic-stepper-current-fg);
}
:host(civic-stepper-step[state=current]) [part=indicator] {
  background: var(--civic-stepper-current-indicator-bg);
  border-color: var(--civic-stepper-current-indicator-bg);
  color: var(--civic-stepper-current-indicator-fg);
}
:host(civic-stepper-step[state=current]) [part=label] {
  color: var(--civic-stepper-current-fg);
  font-weight: var(--civic-stepper-font-weight-current);
}

:host(civic-stepper-step[state=completed]) {
  color: var(--civic-stepper-completed-fg);
}
:host(civic-stepper-step[state=completed]) [part=indicator] {
  background: var(--civic-stepper-completed-indicator-bg);
  border-color: var(--civic-stepper-completed-indicator-bg);
  color: var(--civic-stepper-completed-indicator-fg);
}
:host(civic-stepper-step[state=completed]) [part=label] {
  color: var(--civic-stepper-completed-fg);
}

.sr-only {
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
