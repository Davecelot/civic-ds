// GENERATED from Skeleton.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const skeletonStyles = css`
:host {
  display: block;
  flex-shrink: 0;
}

:host([hidden]) {
  display: none;
}

[part=block] {
  width: 100%;
  height: 100%;
  border-radius: var(--civic-skeleton-radius);
  background: var(--civic-skeleton-bg);
  animation: civic-skeleton-pulse calc(var(--civic-skeleton-duration) * 2) var(--civic-skeleton-easing) infinite;
}
@media (prefers-reduced-motion: reduce) {
  [part=block] {
    transition: none;
    animation: none;
  }
}
@media (forced-colors: active) {
  [part=block] {
    background: GrayText;
  }
}

@keyframes civic-skeleton-pulse {
  50% {
    opacity: var(--civic-skeleton-pulse-opacity);
  }
}
`;
