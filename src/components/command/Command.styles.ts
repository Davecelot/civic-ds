// GENERATED from Command.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const commandStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

:host(civic-command) {
  height: 100%;
  font-family: var(--civic-command-font-family);
  font-size: var(--civic-command-font-size);
  line-height: var(--civic-command-line-height);
  color: var(--civic-command-fg);
}

[part=root] {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--civic-command-radius);
  background: var(--civic-command-bg);
  color: var(--civic-command-fg);
}

.status {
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

[part=input-row] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--civic-command-input-gap);
  height: var(--civic-command-input-height);
  padding-inline: var(--civic-command-input-padding-x);
  border-block-end: var(--civic-command-input-border-width) solid var(--civic-command-input-border);
}
[part=input-row].idle:focus-within {
  outline: var(--civic-command-item-active-ring-width) solid var(--civic-command-item-active-ring-color);
  outline-offset: calc(-1 * var(--civic-command-item-active-ring-width));
}

[part=icon] {
  flex-shrink: 0;
  width: var(--civic-command-input-icon-size);
  height: var(--civic-command-input-icon-size);
  color: var(--civic-command-input-icon-fg);
}

[part=input] {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
}
[part=input]::placeholder {
  color: var(--civic-command-input-placeholder);
}

[part=list] {
  max-height: var(--civic-command-list-max-height);
  overflow-x: hidden;
  overflow-y: auto;
  scroll-padding-block: var(--civic-command-list-scroll-padding);
}

[part=empty] {
  padding-block: var(--civic-command-empty-padding-y);
  text-align: center;
}

[part=group] {
  padding: var(--civic-command-group-padding);
  overflow: hidden;
}

[part=heading] {
  padding-block: var(--civic-command-group-heading-padding-y);
  padding-inline: var(--civic-command-group-heading-padding-x);
  color: var(--civic-command-group-heading-fg);
  font-size: var(--civic-command-group-heading-font-size);
  font-weight: var(--civic-command-group-heading-font-weight);
}

[part=separator] {
  border-block-start: var(--civic-command-separator-width) solid var(--civic-command-separator-color);
}

:host(civic-command-item) {
  --_shortcut-fg: var(--civic-command-shortcut-fg);
  --_icon-fg: var(--civic-command-item-icon-fg);
}

[part=item] {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--civic-command-item-gap);
  padding-block: var(--civic-command-item-padding-y);
  padding-inline: var(--civic-command-item-padding-x);
  border-radius: var(--civic-command-item-radius);
  cursor: default;
  user-select: none;
}
[part=item] ::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-command-item-icon-size);
  height: var(--civic-command-item-icon-size);
  color: var(--_icon-fg);
}

:host(civic-command-item[aria-selected=true]) {
  --_shortcut-fg: var(--civic-command-item-active-shortcut-fg);
}
@media (forced-colors: active) {
  :host(civic-command-item[aria-selected=true]) {
    --_shortcut-fg: HighlightText;
    --_icon-fg: HighlightText;
  }
}

:host([aria-selected=true]) [part=item] {
  background: var(--civic-command-item-active-bg);
  color: var(--civic-command-item-active-fg);
  box-shadow: inset 0 0 0 var(--civic-command-item-active-ring-width) var(--civic-command-item-active-ring-color);
}
@media (forced-colors: active) {
  :host([aria-selected=true]) [part=item] {
    background: Highlight;
    color: HighlightText;
  }
}

:host([disabled]) [part=item] {
  opacity: var(--civic-command-item-disabled-opacity);
}

:host(civic-command-shortcut) {
  display: inline-block;
  margin-inline-start: auto;
}

[part=shortcut] {
  color: var(--_shortcut-fg, var(--civic-command-shortcut-fg));
  font-size: var(--civic-command-shortcut-font-size);
  letter-spacing: var(--civic-command-shortcut-letter-spacing);
}
`;
