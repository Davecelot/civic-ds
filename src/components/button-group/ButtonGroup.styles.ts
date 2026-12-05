// GENERATED from ButtonGroup.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const buttonGroupStyles = css`
:host {
  display: inline-flex;
}

:host([hidden]) {
  display: none;
}

[part=group] {
  --_r: var(--civic-button-group-radius);
  display: flex;
  flex-direction: row;
  align-items: stretch;
}
[part=group][data-orientation=vertical] {
  flex-direction: column;
}

::slotted(*) {
  --_radius: var(--_r);
  --civic-button-radius: var(--_radius);
}

::slotted([data-position=middle]) {
  --_radius: 0;
}

::slotted([data-position=first]) {
  --_radius: var(--_r) 0 0 var(--_r);
}

::slotted([data-position=last]) {
  --_radius: 0 var(--_r) var(--_r) 0;
}

:host(:dir(rtl)) ::slotted([data-position=first]) {
  --_radius: 0 var(--_r) var(--_r) 0;
}

:host(:dir(rtl)) ::slotted([data-position=last]) {
  --_radius: var(--_r) 0 0 var(--_r);
}

[part=group][data-orientation=vertical] ::slotted([data-position=first]) {
  --_radius: var(--_r) var(--_r) 0 0;
}

[part=group][data-orientation=vertical] ::slotted([data-position=last]) {
  --_radius: 0 0 var(--_r) var(--_r);
}

::slotted(civic-button[variant=tertiary][data-overlap]),
::slotted(civic-button-group-text[data-overlap]) {
  margin-inline-start: calc(-1 * var(--civic-button-group-border-width));
}

[part=group][data-orientation=vertical] ::slotted(civic-button[variant=tertiary][data-overlap]),
[part=group][data-orientation=vertical] ::slotted(civic-button-group-text[data-overlap]) {
  margin-inline-start: 0;
  margin-block-start: calc(-1 * var(--civic-button-group-border-width));
}

::slotted(:focus-within) {
  position: relative;
}

:host(civic-button-group-separator) {
  display: block;
  align-self: stretch;
}

[part=separator] {
  width: var(--civic-button-group-border-width);
  height: 100%;
  background: var(--civic-button-group-separator-bg);
}
@media (forced-colors: active) {
  [part=separator] {
    background: CanvasText;
  }
}

:host(civic-button-group-separator[data-orientation=vertical]) [part=separator] {
  width: 100%;
  height: var(--civic-button-group-border-width);
}

:host(civic-button-group-text) {
  display: inline-flex;
}

[part=text] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--civic-button-group-text-gap);
  height: var(--civic-button-group-text-height);
  padding-inline: var(--civic-button-group-text-padding-x);
  border: var(--civic-button-group-border-width) solid var(--civic-button-group-text-border);
  border-radius: var(--_radius, var(--civic-button-group-radius));
  background: var(--civic-button-group-text-bg);
  color: var(--civic-button-group-text-fg);
  box-shadow: var(--civic-button-group-text-shadow);
  font-family: var(--civic-button-group-text-font-family);
  font-size: var(--civic-button-group-text-font-size);
  font-weight: var(--civic-button-group-text-font-weight);
  line-height: var(--civic-button-group-text-line-height);
  white-space: nowrap;
}

::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-button-group-text-icon-size);
  height: var(--civic-button-group-text-icon-size);
}
`;
