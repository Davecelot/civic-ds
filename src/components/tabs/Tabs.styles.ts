// GENERATED from Tabs.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const tabsStyles = css`
:host {
  display: block;
  font-family: var(--civic-tabs-font-family);
}

:host([hidden]) {
  display: none;
}

[part=root] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-tabs-gap);
}

:host([orientation=vertical]) [part=root] {
  flex-direction: row;
}

:host(civic-tabs-list) {
  display: block;
  width: fit-content;
}

[part=list] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--civic-tabs-list-height);
  padding: var(--civic-tabs-list-padding);
  border-radius: var(--civic-tabs-list-radius);
  background: var(--civic-tabs-list-bg);
  color: var(--civic-tabs-trigger-fg);
  --_active-bg: var(--civic-tabs-trigger-active-bg);
  --_active-border: var(--civic-tabs-trigger-active-border);
  --_active-shadow: var(--civic-tabs-trigger-active-shadow);
  --_active-fg: var(--civic-tabs-trigger-active-fg);
  --_indicator-color: transparent;
}
@media (forced-colors: active) {
  [part=list] {
    --_active-bg: Highlight;
    --_active-fg: HighlightText;
    --_active-border: Highlight;
    --_active-adjust: none;
  }
}

:host([data-orientation=vertical]) [part=list] {
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  height: fit-content;
}

:host([variant=line]) [part=list] {
  gap: var(--civic-tabs-list-gap-line);
  border-radius: 0;
  background: transparent;
  --_active-bg: transparent;
  --_active-border: transparent;
  --_active-shadow: none;
  --_active-fg: var(--civic-tabs-trigger-active-fg);
  --_indicator-color: var(--civic-tabs-indicator-color);
}
@media (forced-colors: active) {
  :host([variant=line]) [part=list] {
    --_active-bg: transparent;
    --_indicator-color: Highlight;
    --_active-adjust: auto;
  }
}

:host(civic-tabs-trigger) {
  display: inline-flex;
  flex: 1;
  align-self: stretch;
}

[part=trigger] {
  position: relative;
  box-sizing: border-box;
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: var(--civic-tabs-trigger-gap);
  margin: 0;
  padding-block: var(--civic-tabs-trigger-padding-y);
  padding-inline: var(--civic-tabs-trigger-padding-x);
  border: var(--civic-tabs-trigger-border-width) solid transparent;
  border-radius: var(--civic-tabs-trigger-radius);
  background: transparent;
  color: var(--civic-tabs-trigger-fg);
  font-family: var(--civic-tabs-font-family);
  font-size: var(--civic-tabs-font-size);
  font-weight: var(--civic-tabs-font-weight);
  line-height: var(--civic-tabs-line-height);
  white-space: nowrap;
  cursor: pointer;
  transition-property: color, background-color, box-shadow;
  transition-duration: var(--civic-tabs-transition-duration);
  transition-timing-function: var(--civic-tabs-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=trigger] {
    transition: none;
    animation: none;
  }
}
[part=trigger]::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: var(--civic-tabs-indicator-width);
  background: var(--_indicator-color);
  opacity: 0;
}
[part=trigger]:hover:not(:disabled) {
  color: var(--civic-tabs-trigger-active-fg);
}
[part=trigger]:disabled {
  opacity: var(--civic-tabs-disabled-opacity);
  cursor: not-allowed;
}
[part=trigger] ::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-tabs-trigger-icon-size);
  height: var(--civic-tabs-trigger-icon-size);
}

:host([data-orientation=vertical]) [part=trigger] {
  justify-content: flex-start;
}
:host([data-orientation=vertical]) [part=trigger]::after {
  inset-inline: auto 0;
  inset-block: 0;
  width: var(--civic-tabs-indicator-width);
  height: auto;
}

:host([data-state=active]) [part=trigger] {
  border-color: var(--_active-border);
  background: var(--_active-bg);
  color: var(--_active-fg);
  box-shadow: var(--_active-shadow);
}
@media (forced-colors: active) {
  :host([data-state=active]) [part=trigger] {
    forced-color-adjust: var(--_active-adjust, auto);
  }
}
:host([data-state=active]) [part=trigger]::after {
  opacity: 1;
  transition: opacity var(--civic-tabs-transition-duration) var(--civic-tabs-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host([data-state=active]) [part=trigger]::after {
    transition: none;
    animation: none;
  }
}

:host([data-state]) [part=trigger]:focus-visible {
  outline: var(--civic-tabs-focus-ring-width) solid var(--civic-tabs-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  :host([data-state]) [part=trigger]:focus-visible {
    outline-color: CanvasText;
  }
}

:host(civic-tabs-content) {
  flex: 1;
  border-radius: var(--civic-tabs-trigger-radius);
  outline: none;
}

:host(civic-tabs-content:not([data-state=active])) {
  display: none;
}

:host(civic-tabs-content:focus-visible) {
  outline: var(--civic-tabs-focus-ring-width) solid var(--civic-tabs-focus-ring-color);
  outline-offset: var(--civic-focus-ring-offset);
}
@media (forced-colors: active) {
  :host(civic-tabs-content:focus-visible) {
    outline-color: CanvasText;
  }
}
`;
