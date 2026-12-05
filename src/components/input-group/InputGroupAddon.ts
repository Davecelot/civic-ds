import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { inputGroupStyles } from './InputGroup.styles';

const TAG = 'civic-input-group-addon';

export class CivicInputGroupAddon extends LitElement {
  static override styles = inputGroupStyles;

  @property({ reflect: true }) align: 'inline-start' | 'inline-end' | 'block-start' | 'block-end' = 'inline-start';

  constructor() {
    super();
    this.addEventListener('click', this.#focusControl);
  }

  #focusControl = (event: MouseEvent) => {
    if (event.composedPath().some((el) => el instanceof HTMLElement && (el.localName === 'button' || el.localName === 'civic-input-group-button'))) return;
    this.parentElement?.querySelector<HTMLElement>(':scope > input, :scope > textarea, :scope > civic-input, :scope > civic-textarea')?.focus();
  };

  protected override render() {
    return html`<div part="addon"><slot></slot></div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicInputGroupAddon);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicInputGroupAddon;
  }
}
