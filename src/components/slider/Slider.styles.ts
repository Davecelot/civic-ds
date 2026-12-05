// GENERATED from Slider.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const sliderStyles = css`
:host {
  display: block;
}

:host([hidden]) {
  display: none;
}

[part=field] {
  display: flex;
  flex-direction: column;
  gap: var(--civic-slider-gap);
  font-family: var(--civic-slider-font-family);
}

[part=label] {
  color: var(--civic-slider-label-fg);
  font-size: var(--civic-slider-label-font-size);
  font-weight: var(--civic-slider-label-font-weight);
  line-height: var(--civic-slider-label-line-height);
}

:host([hide-label]) [part=label] {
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

[part=control] {
  --_thumb: var(--civic-slider-thumb-size);
  --_target: var(--civic-slider-target-size);
  --_start: 0px;
  --_size: calc(var(--_to) * (100% - var(--_thumb)) + var(--_thumb) / 2);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: var(--_target);
  touch-action: none;
}

[part=control][data-multi] {
  --_start: calc(var(--_from) * (100% - var(--_thumb)) + var(--_thumb) / 2);
  --_size: calc((var(--_to) - var(--_from)) * (100% - var(--_thumb)));
}

:host([orientation=vertical]) [part=control] {
  width: var(--_target);
  height: calc(3 * var(--civic-slider-vertical-length));
}

:host(:disabled) [part=control] {
  opacity: var(--civic-slider-disabled-opacity);
}

[part=track] {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: var(--civic-slider-track-size);
  overflow: hidden;
  border-radius: var(--civic-slider-track-radius);
  background: var(--civic-slider-track-bg);
  transform: translateY(-50%);
}
@media (forced-colors: active) {
  [part=track] {
    background: GrayText;
  }
}

:host([orientation=vertical]) [part=track] {
  top: 0;
  right: auto;
  bottom: 0;
  left: 50%;
  width: var(--civic-slider-track-size);
  height: auto;
  transform: translateX(-50%);
}

[part=range] {
  position: absolute;
  top: 0;
  bottom: 0;
  inset-inline-start: var(--_start);
  width: var(--_size);
  background: var(--civic-slider-range-bg);
}
@media (forced-colors: active) {
  [part=range] {
    background: Highlight;
  }
}

:host([orientation=vertical]) [part=range] {
  top: auto;
  right: 0;
  bottom: var(--_start);
  left: 0;
  width: auto;
  height: var(--_size);
}

[part=thumb] {
  appearance: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  background: transparent;
  outline: none;
  pointer-events: none;
}
[part=thumb]::-webkit-slider-runnable-track {
  appearance: none;
  width: 100%;
  height: 100%;
  background: transparent;
  border: 0;
}
[part=thumb]::-moz-range-track {
  width: 100%;
  height: 100%;
  background: transparent;
  border: 0;
}
[part=thumb]::-webkit-slider-thumb {
  appearance: none;
  box-sizing: border-box;
  width: var(--_thumb);
  height: var(--_thumb);
  border: var(--civic-slider-thumb-border-width) solid var(--civic-slider-thumb-border);
  border-radius: var(--civic-slider-track-radius);
  background: var(--civic-slider-thumb-bg);
  box-shadow: var(--civic-slider-thumb-shadow);
  margin-block-start: calc((var(--_target) - var(--_thumb)) / 2);
  cursor: grab;
  pointer-events: auto;
  transition: box-shadow var(--civic-slider-transition-duration) var(--civic-slider-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=thumb]::-webkit-slider-thumb {
    transition: none;
    animation: none;
  }
}
[part=thumb]::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--_thumb);
  height: var(--_thumb);
  border: var(--civic-slider-thumb-border-width) solid var(--civic-slider-thumb-border);
  border-radius: var(--civic-slider-track-radius);
  background: var(--civic-slider-thumb-bg);
  box-shadow: var(--civic-slider-thumb-shadow);
  cursor: grab;
  pointer-events: auto;
  transition: box-shadow var(--civic-slider-transition-duration) var(--civic-slider-transition-easing);
}
@media (prefers-reduced-motion: reduce) {
  [part=thumb]::-moz-range-thumb {
    transition: none;
    animation: none;
  }
}
[part=thumb]:focus-visible::-webkit-slider-thumb {
  outline: none;
  box-shadow: 0 0 0 var(--civic-slider-focus-ring-width) var(--civic-slider-focus-ring-color);
}
@media (forced-colors: active) {
  [part=thumb]:focus-visible::-webkit-slider-thumb {
    outline: var(--civic-slider-focus-ring-width) solid CanvasText;
  }
}
[part=thumb]:focus-visible::-moz-range-thumb {
  outline: none;
  box-shadow: 0 0 0 var(--civic-slider-focus-ring-width) var(--civic-slider-focus-ring-color);
}
@media (forced-colors: active) {
  [part=thumb]:focus-visible::-moz-range-thumb {
    outline: var(--civic-slider-focus-ring-width) solid CanvasText;
  }
}
[part=thumb][aria-invalid=true]::-webkit-slider-thumb {
  border-color: var(--civic-slider-border-invalid);
}
[part=thumb][aria-invalid=true]::-moz-range-thumb {
  border-color: var(--civic-slider-border-invalid);
}
[part=thumb]:disabled::-webkit-slider-thumb {
  cursor: not-allowed;
}
[part=thumb]:disabled::-moz-range-thumb {
  cursor: not-allowed;
}

[part=control]:not([data-multi]) [part=thumb] {
  pointer-events: auto;
  cursor: pointer;
}

:host([orientation=vertical]) [part=thumb] {
  direction: rtl;
  writing-mode: vertical-lr;
}

[part=description],
[part=error] {
  margin: 0;
  font-size: var(--civic-slider-description-font-size);
  line-height: var(--civic-slider-description-line-height);
}

[part=description] {
  color: var(--civic-slider-description-fg);
}

[part=error] {
  color: var(--civic-slider-error-fg);
}

[part=error]:empty {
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
