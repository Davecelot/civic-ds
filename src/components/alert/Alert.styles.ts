// GENERATED from Alert.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const alertStyles = css`
@charset "UTF-8";
:host([hidden]) {
  display: none;
}

:host(civic-alert) {
  --_cols: 0 1fr;
  display: grid;
  grid-template-columns: var(--_cols);
  align-items: start;
  box-sizing: border-box;
  width: 100%;
  row-gap: var(--civic-alert-row-gap);
  padding: var(--civic-alert-padding-y) var(--civic-alert-padding-x);
  border: var(--civic-alert-border-width) solid var(--civic-alert-border);
  border-radius: var(--civic-alert-radius);
  background: var(--civic-alert-bg);
  color: var(--civic-alert-fg);
  font-family: var(--civic-alert-font-family);
  font-size: var(--civic-alert-font-size);
  line-height: var(--civic-alert-line-height);
}

:host(civic-alert[data-enter]) {
  animation: civic-alert-enter var(--civic-alert-enter-duration) var(--civic-alert-enter-easing);
}
@media (prefers-reduced-motion: reduce) {
  :host(civic-alert[data-enter]) {
    transition: none;
    animation: none;
  }
}

@keyframes civic-alert-enter {
  from {
    opacity: 0;
    transform: translateY(var(--civic-alert-enter-offset));
  }
}
:host(civic-alert[data-has-icon]) {
  --_cols: var(--civic-alert-icon-size) 1fr;
  column-gap: var(--civic-alert-column-gap);
}

:host(civic-alert[data-has-action]) {
  --_cols: 0 1fr auto;
}

:host(civic-alert[data-has-action]:not([data-has-icon])) ::slotted(civic-alert-action) {
  margin-inline-start: var(--civic-alert-column-gap);
}

:host(civic-alert[layout=inline][data-has-action]) {
  container-type: inline-size;
  container-name: civic-alert-inline;
}

:host(civic-alert[data-has-icon][data-has-action]) {
  --_cols: var(--civic-alert-icon-size) 1fr auto;
}

:host(civic-alert[feedback=danger]) {
  --_description-fg: var(--civic-alert-destructive-fg);
  color: var(--civic-alert-destructive-fg);
}

::slotted([slot=icon]) {
  grid-column: 1;
  grid-row: 1;
  width: var(--civic-alert-icon-size);
  height: var(--civic-alert-icon-size);
  margin-top: var(--civic-alert-icon-offset);
  color: currentcolor;
}

::slotted(civic-alert-title),
::slotted(civic-alert-description) {
  grid-column: 2;
}

::slotted(civic-alert-action) {
  grid-column: 3;
  grid-row: 1/span 2;
  align-self: start;
}

:host(civic-alert[layout=banner]) {
  --_description-fg: var(--civic-alert-banner-neutral-fg);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: var(--civic-alert-banner-inline-gap);
  row-gap: var(--civic-alert-row-gap);
  padding: var(--civic-alert-banner-padding-y) var(--civic-alert-padding-x);
  border: none;
  border-radius: var(--civic-alert-banner-radius);
  background: var(--civic-alert-banner-neutral-bg);
  color: var(--civic-alert-banner-neutral-fg);
  /* The wrap keys off the banner's own width, not the viewport: a banner in a narrow
     column on a wide screen wraps the same way (contract §7). */
  container-type: inline-size;
  container-name: civic-alert-banner;
}

:host(civic-alert[layout=banner][feedback=danger]) {
  --_description-fg: var(--civic-alert-banner-fg);
  background: var(--civic-alert-banner-bg);
  color: var(--civic-alert-banner-fg);
}

:host(civic-alert[layout=banner]) ::slotted(civic-alert-title),
:host(civic-alert[layout=banner]) ::slotted(civic-alert-description) {
  display: inline;
}

:host(civic-alert[layout=banner]) ::slotted([slot=icon]) {
  margin-top: 0;
}

:host(civic-alert[layout=banner]) ::slotted(civic-alert-action) {
  margin-inline-start: auto;
  align-self: center;
}

@container civic-alert-banner (max-width: 40em) {
  :host(civic-alert[layout=banner]) ::slotted(civic-alert-action) {
    flex-basis: 100%;
  }
  :host(civic-alert[layout=banner][data-has-icon]) ::slotted(civic-alert-action) {
    --_banner-indent: calc(var(--civic-alert-icon-size) + var(--civic-alert-banner-inline-gap));
    flex-basis: calc(100% - var(--_banner-indent));
    margin-inline-start: var(--_banner-indent);
  }
}
@container civic-alert-inline (max-width: 24em) {
  :host(civic-alert[layout=inline][data-has-action]) ::slotted(civic-alert-action) {
    grid-column: 2;
    grid-row: auto;
    margin-inline-start: 0;
  }
}
:host(civic-alert-title) {
  display: block;
  font-weight: var(--civic-alert-title-font-weight);
}

:host(civic-alert-description) {
  display: grid;
  justify-items: start;
  gap: var(--civic-alert-description-gap);
  color: var(--_description-fg, var(--civic-alert-description-fg));
}

:host(civic-alert-action) {
  display: block;
}
`;
