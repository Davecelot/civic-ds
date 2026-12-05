// GENERATED from Sidebar.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const sidebarStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-sidebar-provider) {
  display: flex;
  min-height: 100svh;
}

[part=wrapper] {
  display: flex;
  flex: 1;
  min-width: 0;
}

:host(civic-sidebar-provider) ::slotted(:not(civic-sidebar)) {
  flex: 1;
  min-width: 0;
}

:host(civic-sidebar) {
  display: flex;
  flex: none;
  justify-content: flex-end;
  width: var(--civic-sidebar-width);
  overflow: clip;
  font-family: var(--civic-sidebar-font-family);
  transition: width var(--civic-sidebar-transition-duration) var(--civic-sidebar-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-sidebar) {
    transition: none;
    animation: none;
  }
}

:host(civic-sidebar[data-state=collapsed]) {
  width: 0;
}

@media (width < 768px) {
  :host(civic-sidebar) {
    width: 0;
  }
}
[part=root] {
  box-sizing: border-box;
  position: sticky;
  top: 0;
  display: flex;
  flex: none;
  flex-direction: column;
  width: var(--civic-sidebar-width);
  height: 100svh;
  border-inline-end: var(--civic-sidebar-border-width) solid var(--civic-sidebar-border-color);
  background: var(--civic-sidebar-bg);
  color: var(--civic-sidebar-fg);
  transition: visibility var(--civic-sidebar-transition-duration);
}
@media (prefers-reduced-motion: reduce) {
  [part=root] {
    transition: none;
    animation: none;
  }
}

:host([data-state=collapsed]) [part=root] {
  visibility: hidden;
}

[part=nav] {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

[part=drawer] {
  box-sizing: border-box;
  inset-block: 0;
  inset-inline-start: 0;
  inset-inline-end: auto;
  width: var(--civic-sidebar-drawer-width);
  max-width: 100%;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: var(--civic-sidebar-bg);
  color: var(--civic-sidebar-fg);
  box-shadow: var(--civic-sidebar-drawer-shadow);
  transition: translate var(--civic-sidebar-transition-duration) var(--civic-sidebar-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=drawer] {
    transition: none;
    animation: none;
  }
}
[part=drawer][open] {
  display: flex;
  flex-direction: column;
}
@starting-style {
  [part=drawer][open] {
    translate: -100% 0;
  }
}
[part=drawer]::backdrop {
  background: var(--civic-sidebar-backdrop);
}

@starting-style {
  :host(:dir(rtl)) [part=drawer][open] {
    translate: 100% 0;
  }
}

:host(civic-sidebar-header),
:host(civic-sidebar-footer),
:host(civic-sidebar-group),
:host(civic-sidebar-group-label),
:host(civic-sidebar-menu),
:host(civic-sidebar-menu-item),
:host(civic-sidebar-menu-button) {
  display: block;
}

[part=header],
[part=footer],
[part=content] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-sidebar-gap);
}

[part=header],
[part=footer],
[part=group] {
  padding: var(--civic-sidebar-padding);
}

:host(civic-sidebar-content) {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
}

[part=group] {
  display: flex;
  flex-direction: column;
}

[part=label] {
  display: flex;
  align-items: center;
  min-height: var(--civic-sidebar-group-label-height);
  padding-inline: var(--civic-sidebar-group-label-padding-x);
  color: var(--civic-sidebar-group-label-fg);
  font-size: var(--civic-sidebar-group-label-font-size);
  font-weight: var(--civic-sidebar-group-label-font-weight);
  line-height: var(--civic-sidebar-group-label-line-height);
}

[part=menu] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-sidebar-menu-gap);
}

[part=button] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--civic-sidebar-menu-button-gap);
  width: 100%;
  min-height: var(--civic-sidebar-menu-button-height);
  margin: 0;
  padding-block: calc((var(--civic-sidebar-menu-button-height) - 1lh) / 2);
  padding-inline: var(--civic-sidebar-menu-button-padding);
  border: 0;
  border-radius: var(--civic-sidebar-menu-button-radius);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: var(--civic-sidebar-menu-button-font-size);
  font-weight: var(--civic-sidebar-menu-button-font-weight);
  line-height: var(--civic-sidebar-menu-button-line-height);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}
[part=button]:hover {
  background: var(--civic-sidebar-menu-button-hover-bg);
  color: var(--civic-sidebar-menu-button-hover-fg);
}
[part=button]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-sidebar-focus-ring-width) var(--civic-sidebar-focus-ring-color);
}
@media (forced-colors: active) {
  [part=button]:focus-visible {
    outline: var(--civic-sidebar-focus-ring-width) solid CanvasText;
  }
}

:host(civic-sidebar-menu-button) ::slotted(svg) {
  flex: none;
  width: var(--civic-sidebar-menu-button-icon-size);
  height: var(--civic-sidebar-menu-button-icon-size);
}

:host([active]) a[part=button] {
  background: var(--civic-sidebar-menu-button-active-bg);
  color: var(--civic-sidebar-menu-button-active-fg);
  font-weight: var(--civic-sidebar-menu-button-active-font-weight);
}
@media (forced-colors: active) {
  :host([active]) a[part=button] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
}

:host(civic-sidebar-trigger) {
  display: inline-block;
}

:host(civic-sidebar-trigger[data-hidden]) {
  display: none;
}

[part=trigger] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--civic-sidebar-trigger-size);
  height: var(--civic-sidebar-trigger-size);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--civic-sidebar-trigger-radius);
  background: transparent;
  color: var(--civic-sidebar-trigger-fg);
  cursor: pointer;
}
[part=trigger]:hover {
  background: var(--civic-sidebar-trigger-hover-bg);
}
[part=trigger]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--civic-sidebar-focus-ring-width) var(--civic-sidebar-focus-ring-color);
}
@media (forced-colors: active) {
  [part=trigger]:focus-visible {
    outline: var(--civic-sidebar-focus-ring-width) solid CanvasText;
  }
}

[part=icon] {
  width: var(--civic-sidebar-trigger-icon-size);
  height: var(--civic-sidebar-trigger-icon-size);
}
`;
