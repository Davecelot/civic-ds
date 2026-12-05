import { html, LitElement } from 'lit';

import { avatarStyles } from './Avatar.styles';

const TAG = 'civic-avatar-group';

export class CivicAvatarGroup extends LitElement {
  static override styles = avatarStyles;

  #sizes = new MutationObserver(() => this.#syncSize());

  #syncSize = () => {
    const sizes = [...this.children].filter((el) => el.localName === 'civic-avatar').map((el) => el.getAttribute('size') ?? 'medium');
    this.setAttribute('data-size', sizes.includes('large') ? 'large' : sizes.includes('small') ? 'small' : 'medium');
  };

  override connectedCallback() {
    super.connectedCallback();
    // Avatars reflect size asynchronously, so changes are watched as well as slotchange.
    this.#sizes.observe(this, { attributes: true, attributeFilter: ['size'], subtree: true });
    this.#syncSize();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#sizes.disconnect();
  }

  protected override render() {
    return html`<slot @slotchange=${this.#syncSize}></slot>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicAvatarGroup);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicAvatarGroup;
  }
}
