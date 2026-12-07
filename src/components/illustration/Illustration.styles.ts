// GENERATED from Illustration.scss by scripts/build-styles.mjs. Do not edit.
import { css } from 'lit';

export const illustrationStyles = css`
:host {
  display: inline-block;
  vertical-align: middle;
  width: var(--_box);
  --_box: var(--civic-illustration-box-pictogram-medium);
  --_box-large: var(--civic-illustration-box-pictogram-large);
}

:host([hidden]) {
  display: none;
}

:host([size=small]) {
  --_box: var(--civic-illustration-box-pictogram-small);
}

:host([size=large]) {
  --_box: var(--civic-illustration-box-pictogram-large);
}

:host(:state(spot)) {
  --_box: var(--civic-illustration-box-spot-medium);
  --_box-large: var(--civic-illustration-box-spot-large);
}

:host(:state(spot)[size=small]) {
  --_box: var(--civic-illustration-box-spot-small);
}

:host(:state(spot)[size=large]) {
  --_box: var(--civic-illustration-box-spot-large);
}

:host([size=fluid]) {
  display: block;
  width: auto;
  max-width: var(--_box-large);
}

[part=root] {
  display: block;
  width: 100%;
  aspect-ratio: var(--_ratio);
}

[part=art] {
  display: block;
  width: 100%;
  height: 100%;
  --civic-illustration-ink: var(--civic-illustration-art-ink);
  --civic-illustration-fill-subtle: var(--civic-illustration-art-fill-subtle);
  --civic-illustration-fill-strong: var(--civic-illustration-art-fill-strong);
  --civic-illustration-accent: var(--civic-illustration-art-accent);
  --civic-illustration-landscape: var(--civic-illustration-art-landscape);
  --civic-illustration-surface: var(--civic-illustration-art-surface);
}

:host(:dir(rtl)) [part=art][data-flip-rtl] {
  transform: scaleX(-1);
}
`;
