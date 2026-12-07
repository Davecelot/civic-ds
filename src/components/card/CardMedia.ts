import { html, LitElement, nothing, svg } from 'lit';
import { property, state } from 'lit/decorators.js';

import { cardStyles } from './Card.styles';

const TAG = 'civic-card-media';

export type CardMediaRatio = '4/3' | '16/9';

// The stone-courses tile from brand/stone-courses.svg (96 x 48), repeated as a pattern. Keep the path in step with that file.
const COURSES = 'M0 .5h96M0 12.5h96M0 24.5h96M0 36.5h96M.5 0v12M40.5 0v12M72.5 0v12M20.5 12v12M56.5 12v12M88.5 12v12M.5 24v12M32.5 24v12M64.5 24v12M16.5 36v12M48.5 36v12M80.5 36v12';

const motif = svg`<svg part="motif" aria-hidden="true" focusable="false" width="100%" height="100%">
  <defs>
    <pattern id="courses" width="96" height="48" patternUnits="userSpaceOnUse">
      <path d=${COURSES} fill="none" stroke="currentColor" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#courses)" />
</svg>`;

export class CivicCardMedia extends LitElement {
  static override styles = cardStyles;

  @property({ reflect: true }) ratio: CardMediaRatio = '4/3';

  @state() private hasMedia = false;

  @state() private hasCredit = false;

  #syncMedia = (event: Event) => {
    this.hasMedia = (event.target as HTMLSlotElement).assignedElements().length > 0;
  };

  #syncCredit = (event: Event) => {
    this.hasCredit = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  protected override render() {
    return html`<div part="frame"><slot @slotchange=${this.#syncMedia}></slot>${this.hasMedia ? nothing : motif}</div>
      <div part="credit" ?hidden=${!this.hasCredit}><slot name="credit" @slotchange=${this.#syncCredit}></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicCardMedia);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicCardMedia;
  }
}
