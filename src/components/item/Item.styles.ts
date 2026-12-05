// GENERATED from Item.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const itemStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-item) {
  display: block;
  font-family: var(--civic-item-font-family);
}

[part=item] {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--civic-item-gap);
  padding: var(--civic-item-padding);
  border: var(--civic-item-border-width) solid transparent;
  border-radius: var(--civic-item-radius);
  background: transparent;
  color: var(--civic-item-fg);
  font-size: var(--civic-item-font-size);
  line-height: var(--civic-item-line-height);
  text-decoration: none;
  outline: none;
  transition-property: background-color, border-color, box-shadow;
  transition-duration: var(--civic-item-transition-duration);
  transition-timing-function: var(--civic-item-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=item] {
    transition: none;
    animation: none;
  }
}

:host(civic-item[variant=tertiary]) [part=item] {
  border-color: var(--civic-item-border);
}

:host(civic-item[variant=muted]) [part=item] {
  background: color-mix(in oklab, var(--civic-item-muted-bg) 50%, transparent);
}

:host(civic-item[size=small]) [part=item] {
  gap: var(--civic-item-gap-sm);
  padding: var(--civic-item-padding-block-sm) var(--civic-item-padding-inline-sm);
}

:host(civic-item) a[part=item]:hover {
  background: color-mix(in oklab, var(--civic-item-hover-bg) 50%, transparent);
}

:host(civic-item) a[part=item]:focus-visible {
  border-color: var(--civic-item-focus-ring-color);
  outline: none;
  box-shadow: 0 0 0 var(--civic-item-focus-ring-width) var(--civic-item-focus-ring-color);
}
@media (forced-colors: active) {
  :host(civic-item) a[part=item]:focus-visible {
    outline: var(--civic-item-focus-ring-width) solid CanvasText;
  }
}

:host(civic-item-group) {
  display: flex;
  flex-direction: column;
}

:host(civic-item-separator) {
  display: block;
  height: var(--civic-item-separator-height);
  margin: 0;
  background: var(--civic-item-separator-bg);
}
@media (forced-colors: active) {
  :host(civic-item-separator) {
    background: CanvasText;
  }
}

:host(civic-item-media) {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--civic-item-media-gap);
}

:host(civic-item-media[variant=icon]) {
  box-sizing: border-box;
  width: var(--civic-item-media-icon-size);
  height: var(--civic-item-media-icon-size);
  border: var(--civic-item-border-width) solid var(--civic-item-media-icon-border);
  border-radius: var(--civic-item-media-icon-radius);
  background: var(--civic-item-media-icon-bg);
  color: var(--civic-item-media-icon-fg);
}

:host(civic-item-media[variant=icon]) ::slotted(svg) {
  width: var(--civic-item-media-icon-svg-size);
  height: var(--civic-item-media-icon-svg-size);
  pointer-events: none;
}

:host(civic-item-media[variant=image]) {
  width: var(--civic-item-media-image-size);
  height: var(--civic-item-media-image-size);
  overflow: hidden;
  border-radius: var(--civic-item-media-icon-radius);
}

:host(civic-item-media[variant=image]) ::slotted(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

:host(civic-item[data-has-description]) ::slotted(civic-item-media) {
  align-self: flex-start;
  translate: 0 var(--civic-item-media-offset);
}

:host(civic-item-content) {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--civic-item-content-gap);
}

:host(civic-item-content[data-fixed]) {
  flex: none;
}

:host(civic-item-title) {
  display: flex;
  align-items: center;
  gap: var(--civic-item-title-gap);
  width: fit-content;
  font-weight: var(--civic-item-title-font-weight);
}

:host(civic-item-description) {
  display: block;
  color: var(--civic-item-description-fg);
  line-height: var(--civic-item-description-line-height);
  text-wrap: balance;
}

:host(civic-item-description) ::slotted(a) {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: var(--civic-item-description-link-underline-offset);
}

:host(civic-item-description) ::slotted(a:hover) {
  color: var(--civic-item-description-link-hover-fg);
}

:host(civic-item-actions) {
  display: flex;
  align-items: center;
  gap: var(--civic-item-actions-gap);
}

:host(civic-item-header),
:host(civic-item-footer) {
  display: flex;
  flex-basis: 100%;
  align-items: center;
  justify-content: space-between;
  gap: var(--civic-item-row-gap);
}
`;
