// GENERATED from Empty.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const emptyStyles = css`
:host([hidden]) {
  display: none;
}

:host(civic-empty) {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 0;
  gap: var(--civic-empty-gap);
  padding: var(--civic-empty-padding);
  border-radius: var(--civic-empty-radius);
  font-family: var(--civic-empty-font-family);
  text-align: center;
  text-wrap: balance;
}
@media (min-width: 48em) {
  :host(civic-empty) {
    padding: var(--civic-empty-padding-lg);
  }
}

:host(civic-empty-header),
:host(civic-empty-content) {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 48ch;
}

:host(civic-empty-header) {
  gap: var(--civic-empty-header-gap);
}

:host(civic-empty-content) {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  gap: var(--civic-empty-content-gap);
  color: var(--civic-empty-content-fg);
  font-size: var(--civic-empty-content-font-size);
}

:host(civic-empty-media) {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--civic-empty-media-margin-bottom);
}

:host(civic-empty-media[variant=icon]) {
  width: var(--civic-empty-media-icon-size);
  height: var(--civic-empty-media-icon-size);
  border-radius: var(--civic-empty-media-icon-radius);
  background: var(--civic-empty-media-icon-bg);
  color: var(--civic-empty-media-icon-fg);
}

:host(civic-empty-media[variant=icon]) ::slotted(svg) {
  flex-shrink: 0;
  width: var(--civic-empty-media-icon-svg-size);
  height: var(--civic-empty-media-icon-svg-size);
  pointer-events: none;
}

:host(civic-empty-title) {
  display: block;
  color: var(--civic-empty-title-fg);
  font-size: var(--civic-empty-title-font-size);
  font-weight: var(--civic-empty-title-font-weight);
  line-height: var(--civic-empty-title-line-height);
}

:host(civic-empty-description) {
  display: block;
  color: var(--civic-empty-description-fg);
  font-size: var(--civic-empty-description-font-size);
  line-height: var(--civic-empty-description-line-height);
}

:host(civic-empty-description) ::slotted(a) {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: var(--civic-empty-description-link-underline-offset);
}

:host(civic-empty-description) ::slotted(a:hover) {
  color: var(--civic-empty-description-link-hover-fg);
}
`;
