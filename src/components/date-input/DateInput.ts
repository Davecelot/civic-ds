import type { PropertyValues } from 'lit';
import { html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

import { FormAssociated } from '../../mixins/form-associated';
import { NativeControl } from '../../mixins/native-control';
import { dateInputStyles } from './DateInput.styles';

const TAG = 'civic-date-input';

type PartKey = 'day' | 'month' | 'year';

// The displayed field order, resolved once at construction from the locale prop,
// else the document language (Intl.DateTimeFormat). Never re-computed afterwards:
// re-ordering mid-edit would move the user's caret between fields (Q3).
const resolveOrder = (locale: string | undefined): PartKey[] => {
  try {
    const seen = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(new Date(2020, 0, 15))
      .map((p) => p.type)
      .filter((type): type is PartKey => type === 'day' || type === 'month' || type === 'year');
    if (new Set(seen).size === 3) return seen;
  } catch {
    // An invalid locale tag falls through to the default order.
  }
  return ['day', 'month', 'year'];
};

// Intl has no API for the words "Day", "Month" and "Year" (Q1): a small map with an
// English fallback. A `labels` prop override stays open at review.
const SUB_LABELS: Record<string, Record<PartKey, string> | undefined> = {
  ar: { day: 'اليوم', month: 'الشهر', year: 'السنة' },
  de: { day: 'Tag', month: 'Monat', year: 'Jahr' },
  en: { day: 'Day', month: 'Month', year: 'Year' },
  es: { day: 'Día', month: 'Mes', year: 'Año' },
  fr: { day: 'Jour', month: 'Mois', year: 'Année' },
  he: { day: 'יום', month: 'חודש', year: 'שנה' },
  it: { day: 'Giorno', month: 'Mese', year: 'Anno' },
  ja: { day: '日', month: '月', year: '年' },
  nl: { day: 'Dag', month: 'Maand', year: 'Jaar' },
  pt: { day: 'Dia', month: 'Mês', year: 'Ano' },
  ru: { day: 'День', month: 'Месяц', year: 'Год' },
  zh: { day: '日', month: '月', year: '年' },
};

const AUTOCOMPLETE: Record<PartKey, string> = { day: 'bday-day', month: 'bday-month', year: 'bday-year' };

const DEFAULT_SUB_LABELS: Record<PartKey, string> = { day: 'Day', month: 'Month', year: 'Year' };

const maxLengthOf = (key: PartKey) => (key === 'year' ? 4 : 2);

/**
 * A labelled group of three numeric text fields for day, month and year in locale
 * order that submits one ISO date and never opens a picker.
 */
export class CivicDateInput extends NativeControl(FormAssociated(LitElement)) {
  static override styles = dateInputStyles;

  @property({ type: Boolean, reflect: true, attribute: 'hide-label' }) hideLabel = false;

  @property({ attribute: 'error-message' }) errorMessage = '';

  @property() locale = '';

  @property() autocomplete = '';

  @property({ type: Boolean, reflect: true }) readOnly = false;

  @property() min = '';

  @property() max = '';

  // The parts are the editing model; `value` is the form model derived from them.
  @state() private parts: Record<PartKey, string> = { day: '', month: '', year: '' };

  // Native validity is shown only after the person leaves the field or tries to submit.
  @state() private touched = false;

  #order: PartKey[] = ['day', 'month', 'year'];

  #orderResolved = false;

  #lastEdited: HTMLInputElement | null = null;

  #dirty = false;

  // Programmatic focus moves (auto-advance, Backspace-back) blur the old part
  // without the person leaving the control. Blur is dispatched asynchronously in
  // Chromium, so the suppressed targets are kept in a set, not a single flag.
  #suppressBlurFor = new Set<HTMLInputElement>();

  constructor() {
    super();
    this.addEventListener('invalid', () => (this.touched = true));
  }

  // Resolved on first connection, when the attributes are applied (a custom element's
  // constructor still sees attribute defaults), and never again afterwards.
  override connectedCallback() {
    super.connectedCallback();
    if (this.#orderResolved) return;
    this.#orderResolved = true;
    this.#order = resolveOrder(this.locale || document.documentElement.lang || undefined);
  }

  // ISO yyyy-mm-dd, or "" while any part is missing.
  @property()
  get value(): string {
    const { day, month, year } = this.parts;
    if (!day || !month || year.length < 4) return '';
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }

  set value(iso: string) {
    const [, year = '', month = '', day = ''] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '') ?? [];
    this.parts = year && month && day ? { year, month, day } : { day: '', month: '', year: '' };
  }

  protected formValue() {
    return this.value;
  }

  protected formReset() {
    this.value = this.getAttribute('value') ?? '';
    this.touched = false;
  }

  protected formStateRestore(state: string | File | FormData | null) {
    this.value = typeof state === 'string' ? state : '';
  }

  protected override get input(): HTMLInputElement | null {
    return this.#inputs()[0] ?? null;
  }

  #inputs(): HTMLInputElement[] {
    return this.#order
      .map((key) => this.shadowRoot?.getElementById(key))
      .filter((el): el is HTMLInputElement => el instanceof HTMLInputElement);
  }

  // The anchor is the edited input, so validity mirrors the part being edited (SB-0009).
  protected override validationAnchor() {
    return this.#lastEdited ?? this.input;
  }

  #validityMessage(): string {
    if (this.errorMessage) return this.errorMessage;
    const value = this.value;
    if (this.required && !value) return 'Enter a day, month and year.';
    if (value && (this.min || this.max)) {
      if (this.min && this.max && (value < this.min || value > this.max)) {
        return `Date must be between ${this.min} and ${this.max}.`;
      }
      if (this.min && value < this.min) return `Date must be on or after ${this.min}.`;
      if (this.max && value > this.max) return `Date must be on or before ${this.max}.`;
    }
    return '';
  }

  // A message in `errorMessage` is a custom validity error (SB-0009); the derived
  // incomplete/out-of-range messages are customErrors too.
  protected override syncFormState() {
    super.syncFormState();
    const message = this.#validityMessage();
    if (message) this.internals.setValidity({ customError: true }, message, this.validationAnchor() ?? undefined);
    else this.internals.setValidity({});
  }

  private get shownError() {
    return this.errorMessage || (this.touched ? this.#validityMessage() : '');
  }

  #subLabel(key: PartKey) {
    const [lang = ''] = (this.locale || document.documentElement.lang || '').toLowerCase().split('-');
    return SUB_LABELS[lang]?.[key] ?? DEFAULT_SUB_LABELS[key];
  }

  #autocompleteFor(key: PartKey) {
    return this.autocomplete && this.autocomplete === AUTOCOMPLETE[key] ? this.autocomplete : undefined;
  }

  #next(key: PartKey): HTMLInputElement | null {
    return this.#inputs()[this.#order.indexOf(key) + 1] ?? null;
  }

  #previous(key: PartKey): HTMLInputElement | null {
    return this.#inputs()[this.#order.indexOf(key) - 1] ?? null;
  }

  // Sanitize to digits, cap at the part's maxlength, update the model, then
  // auto-advance (proposal Q2) and commit a complete date.
  #apply(input: HTMLInputElement, raw: string, fromNativeInput: boolean) {
    const key = (input.dataset.segment ?? 'day') as PartKey;
    const digits = raw.replace(/\D/g, '').slice(0, maxLengthOf(key));
    input.value = digits;
    if (this.parts[key] !== digits) {
      this.parts = { ...this.parts, [key]: digits };
      this.#dirty = true;
    }
    this.#lastEdited = input;
    if (!fromNativeInput) {
      // The native insertion was prevented, so the edit still has to reach
      // the host as a composed input event (Input's rule).
      input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
    }
    if (digits.length === maxLengthOf(key)) {
      const next = this.#next(key);
      if (next) {
        this.#suppressBlurFor.add(input);
        next.focus();
        if (next.value) next.select();
      }
    }
    if (this.value) this.#commit();
  }

  // Insertions are intercepted so digits-only and the per-part cap apply before
  // the browser's maxlength truncation would drop digits from pasted content.
  #handleBeforeInput = (event: InputEvent) => {
    if (event.inputType !== 'insertText' && event.inputType !== 'insertFromPaste') return;
    const input = event.target as HTMLInputElement;
    const data = event.data ?? event.dataTransfer?.getData('text/plain') ?? '';
    if (!data) return;
    event.preventDefault();
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? start;
    this.#apply(input, input.value.slice(0, start) + data + input.value.slice(end), false);
  };

  #handleInput = (event: Event) => {
    // Unprevented edits (deletions, autofill): sanitize what the browser left.
    this.#apply(event.target as HTMLInputElement, (event.target as HTMLInputElement).value, true);
  };

  #handleKeydown = (event: KeyboardEvent) => {
    this.syncFocusVisible(event);
    this.implicitSubmit(event);
    if (event.key === 'Backspace' && !event.defaultPrevented) {
      const input = event.target as HTMLInputElement;
      if (!input.value) {
        const previous = this.#previous((input.dataset.segment ?? '') as PartKey);
        if (previous) {
          event.preventDefault();
          this.#suppressBlurFor.add(input);
          previous.focus();
        }
      }
    }
  };

  // A part is committed on blur, or when the full date is reached, as a composed
  // change re-dispatched from the host. A programmatic focus move is not a commit.
  #commit() {
    if (!this.#dirty) return;
    this.#dirty = false;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  #handleBlur = (event: Event) => {
    this.handleBlur();
    this.touched = true;
    // A focus move within the control is not a commit; the person is still editing.
    if (this.#suppressBlurFor.delete(event.target as HTMLInputElement)) return;
    this.#commit();
  };

  // aria-invalid sits on the group imperatively: the lit-a11y rule rightly rejects
  // it in a role=group template, but the contract names the group as invalid too.
  protected override updated(changed: PropertyValues<this>) {
    super.updated(changed);
    const group = this.shadowRoot?.querySelector('[part="field"]');
    if (group) {
      if (this.shownError) group.setAttribute('aria-invalid', 'true');
      else group.removeAttribute('aria-invalid');
    }
  }

  // One branch per part, so each compound part name is a literal in the template.
  #field(key: PartKey, error: string, describedBy: string) {
    const subLabel = this.#subLabel(key);
    const autocomplete = ifDefined(this.#autocompleteFor(key) as never);
    const value = live(this.parts[key]);
    const disabled = this.isDisabled;
    const invalid = error ? 'true' : nothing;
    const described = describedBy || nothing;
    switch (key) {
      case 'day':
        return html`<span class="segment">
          <label class="sublabel" for="day">${subLabel}</label>
          <input
            id="day"
            part="day-input"
            data-segment="day"
            class="subfield"
            type="text"
            inputmode="numeric"
            maxlength="2"
            autocomplete=${autocomplete}
            .value=${value}
            ?readonly=${this.readOnly}
            ?disabled=${disabled}
            aria-label=${subLabel}
            aria-invalid=${invalid}
            aria-describedby=${described}
            @beforeinput=${this.#handleBeforeInput}
            @input=${this.#handleInput}
            @focus=${this.syncFocusVisible}
            @keydown=${this.#handleKeydown}
            @blur=${this.#handleBlur}
          />
        </span>`;
      case 'month':
        return html`<span class="segment">
          <label class="sublabel" for="month">${subLabel}</label>
          <input
            id="month"
            part="month-input"
            data-segment="month"
            class="subfield"
            type="text"
            inputmode="numeric"
            maxlength="2"
            autocomplete=${autocomplete}
            .value=${value}
            ?readonly=${this.readOnly}
            ?disabled=${disabled}
            aria-label=${subLabel}
            aria-invalid=${invalid}
            aria-describedby=${described}
            @beforeinput=${this.#handleBeforeInput}
            @input=${this.#handleInput}
            @focus=${this.syncFocusVisible}
            @keydown=${this.#handleKeydown}
            @blur=${this.#handleBlur}
          />
        </span>`;
      case 'year':
        return html`<span class="segment">
          <label class="sublabel" for="year">${subLabel}</label>
          <input
            id="year"
            part="year-input"
            data-segment="year"
            class="subfield"
            type="text"
            inputmode="numeric"
            maxlength="4"
            autocomplete=${autocomplete}
            .value=${value}
            ?readonly=${this.readOnly}
            ?disabled=${disabled}
            aria-label=${subLabel}
            aria-invalid=${invalid}
            aria-describedby=${described}
            @beforeinput=${this.#handleBeforeInput}
            @input=${this.#handleInput}
            @focus=${this.syncFocusVisible}
            @keydown=${this.#handleKeydown}
            @blur=${this.#handleBlur}
          />
        </span>`;
    }
  }

  protected override render() {
    const error = this.shownError;
    const describedBy = [this.description ? 'description' : '', error ? 'error' : ''].filter(Boolean).join(' ');
    return html`<div
      part="field"
      role="group"
      aria-labelledby="legend"
      aria-describedby=${describedBy || nothing}
    >
      <span id="legend" part="legend"
        >${this.label}${this.required ? html`<span part="required-indicator" aria-hidden="true"> *</span>` : nothing}</span
      >
      <div part="fields">
        ${this.#order.map((key, index) =>
          index > 0 ? html`<span part="separator" aria-hidden="true">/</span>${this.#field(key, error, describedBy)}` : this.#field(key, error, describedBy),
        )}
      </div>
      ${this.description ? html`<p id="description" part="description">${this.description}</p>` : nothing}
      <p id="error" part="error" aria-live="polite">${error}</p>
    </div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicDateInput);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicDateInput;
  }
}
