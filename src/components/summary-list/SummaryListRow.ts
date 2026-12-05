import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

import { summaryListStyles } from './SummaryList.styles';

const TAG = 'civic-summary-list-row';

// An explicit fallback text instead of an empty region, so a missing answer is never
// conveyed by whitespace alone.
const FALLBACK = 'Not answered';

/** One question with its answer and an optional change action. */
export class CivicSummaryListRow extends LitElement {
  static override styles = summaryListStyles;

  // The question the row answers; also names the slotted change action.
  @property() question = '';

  #hasAnswer = true;

  // Actions this row named itself, so a later question change can rename them while an
  // author's own aria-label is left alone.
  #ownNames = new WeakMap<Element, string>();

  override connectedCallback() {
    super.connectedCallback();
    // SB-0007: listitem semantics on the host; no table or grid semantics (deliberate, Q1).
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  // The change action reads "<action text> <question>" out of context (WCAG 2.4.4), unless
  // the action carries its own explicit name. The naming recipe is documented for
  // civic-button variant=link (contract Q2).
  #nameActions() {
    if (!this.question) return;
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="action"]');
    for (const el of slot?.assignedElements() ?? []) {
      if (this.#ownNames.has(el)) {
        if (this.#ownNames.get(el) !== this.question) {
          this.#ownNames.set(el, this.question);
          el.setAttribute('aria-label', `${(el.textContent ?? '').trim()} ${this.question}`.trim());
        }
        continue;
      }
      if (el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby')) continue;
      const text = (el.textContent ?? '').trim();
      if (!text) continue;
      this.#ownNames.set(el, this.question);
      el.setAttribute('aria-label', `${text} ${this.question}`.trim());
    }
  }

  // Lit does not fire slotchange for a slot that never receives content, so the check
  // also runs after the first render.
  #checkAnswer() {
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="answer"]');
    const nodes = slot?.assignedNodes({ flatten: true }) ?? [];
    const hasAnswer = nodes.some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim());
    if (hasAnswer !== this.#hasAnswer) {
      this.#hasAnswer = hasAnswer;
      this.requestUpdate();
    }
  }

  #onAnswerChange() {
    this.#checkAnswer();
  }

  protected override willUpdate(changed: Map<string, unknown>) {
    if (changed.has('question')) queueMicrotask(() => this.#nameActions());
  }

  protected override firstUpdated() {
    this.#nameActions();
    this.#checkAnswer();
  }

  protected override render() {
    return html`<div part="row">
      <span part="question">${this.question}</span>
      <span part="answer">
        <slot name="answer" @slotchange=${this.#onAnswerChange}></slot>${this.#hasAnswer
          ? nothing
          : html`<span class="fallback">${FALLBACK}</span>`}</span
      ><span part="action"><slot name="action" @slotchange=${this.#nameActions}></slot></span>
    </div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicSummaryListRow);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicSummaryListRow;
  }
}
