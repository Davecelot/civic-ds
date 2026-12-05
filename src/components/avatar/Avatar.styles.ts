// GENERATED from Avatar.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const avatarStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-avatar) {
  --_size: var(--civic-avatar-size);
  --_font-size: var(--civic-avatar-fallback-font-size);
  position: relative;
  display: flex;
  flex-shrink: 0;
  box-sizing: border-box;
  width: var(--_size);
  height: var(--_size);
  border-radius: var(--civic-avatar-radius);
  font-family: var(--civic-avatar-font-family);
  user-select: none;
}

:host(civic-avatar[size=small]) {
  --_size: var(--civic-avatar-size-sm);
  --_font-size: var(--civic-avatar-fallback-font-size-sm);
  --_badge-icon-display: none;
}

:host(civic-avatar[size=large]) {
  --_size: var(--civic-avatar-size-lg);
}

:host(civic-avatar-image) {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--civic-avatar-radius);
}

[part=image] {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

:host(civic-avatar-fallback),
:host(civic-avatar-group-count) {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-radius: var(--civic-avatar-radius);
  background: var(--civic-avatar-fallback-bg);
  color: var(--civic-avatar-fallback-fg);
  font-family: var(--civic-avatar-font-family);
  font-size: var(--_font-size, var(--civic-avatar-fallback-font-size));
}

:host(civic-avatar-fallback) {
  width: 100%;
  height: 100%;
}

:host(civic-avatar-badge) {
  position: absolute;
  inset-block-end: 0;
  inset-inline-end: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--_size, var(--civic-avatar-size)) * 0.3);
  height: calc(var(--_size, var(--civic-avatar-size)) * 0.3);
  border-radius: var(--civic-avatar-radius);
  background: var(--civic-avatar-badge-bg);
  color: var(--civic-avatar-badge-fg);
  box-shadow: 0 0 0 var(--civic-avatar-badge-ring-width) var(--civic-avatar-badge-ring-color);
  user-select: none;
}

:host(civic-avatar-badge) ::slotted(svg) {
  display: var(--_badge-icon-display, block);
  width: 80%;
  height: 80%;
}

:host(civic-avatar-group) {
  --_size: var(--civic-avatar-size);
  --_font-size: var(--civic-avatar-fallback-font-size);
  --_icon-size: var(--civic-avatar-icon-size);
  display: flex;
}

:host(civic-avatar-group[data-size=small]) {
  --_size: var(--civic-avatar-size-sm);
  --_font-size: var(--civic-avatar-fallback-font-size-sm);
  --_icon-size: var(--civic-avatar-icon-size-sm);
}

:host(civic-avatar-group[data-size=large]) {
  --_size: var(--civic-avatar-size-lg);
  --_icon-size: var(--civic-avatar-icon-size-lg);
}

:host(civic-avatar-group) ::slotted(:not(:first-child)) {
  margin-inline-start: calc(-1 * var(--civic-avatar-group-overlap));
}

:host(civic-avatar-group) ::slotted(civic-avatar) {
  box-shadow: 0 0 0 var(--civic-avatar-group-ring-width) var(--civic-avatar-group-ring-color);
}

:host(civic-avatar-group-count) {
  position: relative;
  width: var(--_size, var(--civic-avatar-size));
  height: var(--_size, var(--civic-avatar-size));
  background: var(--civic-avatar-count-bg);
  color: var(--civic-avatar-count-fg);
  box-shadow: 0 0 0 var(--civic-avatar-group-ring-width) var(--civic-avatar-group-ring-color);
}

:host(civic-avatar-group-count) ::slotted(svg) {
  width: var(--_icon-size, var(--civic-avatar-icon-size));
  height: var(--_icon-size, var(--civic-avatar-icon-size));
}

@media (forced-colors: active) {
  :host(civic-avatar-fallback),
  :host(civic-avatar-group-count) {
    outline: thin solid CanvasText;
  }
  :host(civic-avatar-badge) {
    background: CanvasText;
  }
}
`;
