// GENERATED from Spinner.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const spinnerStyles = css`
:host {
  display: inline-flex;
  flex-shrink: 0;
  width: var(--civic-spinner-size);
  height: var(--civic-spinner-size);
}

[part=icon] {
  width: 100%;
  height: 100%;
  stroke: currentColor;
  animation: civic-spin var(--civic-spinner-duration) var(--civic-spinner-easing) infinite;
}

@media (prefers-reduced-motion: reduce) {
  [part=icon] {
    animation-duration: calc(var(--civic-spinner-duration) * 2);
  }
}
@keyframes civic-spin {
  to {
    transform: rotate(360deg);
  }
}
[part=label] {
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
