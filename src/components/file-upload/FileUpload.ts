import type { PropertyValues, TemplateResult } from 'lit';
import { html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { FormAssociated } from '../../mixins/form-associated';
import { NativeControl } from '../../mixins/native-control';
import { fileUploadStyles } from './FileUpload.styles';

const TAG = 'civic-file-upload';

// Status wording (Q3): the count after a pick or drop, the name after a removal.
const announceSelection = (count: number) => (count === 1 ? '1 file selected' : `${count} files selected`);
const announceRemoval = (name: string) => `${name} removed`;

const formatSize = (bytes: number) => {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} KB`;
  return `${bytes} B`;
};

/** A labelled dropzone with a native file picker, drag-and-drop and a removable list of the chosen files; it holds the form value and never uploads anything itself. */
export class CivicFileUpload extends NativeControl(FormAssociated(LitElement)) {
  static override styles = fileUploadStyles;

  @property({ type: Boolean, reflect: true, attribute: 'hide-label' }) hideLabel = false;

  @property({ attribute: 'error-message' }) errorMessage = '';

  @property({ reflect: true }) selection: 'single' | 'multiple' = 'single';

  @property() accept = '';

  @property({ attribute: 'browse-label' }) browseLabel = 'Choose file';

  @state() private files: File[] = [];

  @state() private dragover = false;

  @state() private status = '';

  // Native validity is shown only after the person leaves the field or tries to submit (Input's rule).
  @state() private touched = false;

  @state() private nativeMessage = '';

  constructor() {
    super();
    this.addEventListener('invalid', () => {
      this.touched = true;
      this.#readNativeMessage();
    });
  }

  override connectedCallback() {
    super.connectedCallback();
    // The host is a group named by the label; the inner label names the file input for the picker.
    if (!this.hasAttribute('role')) this.setAttribute('role', 'group');
  }

  protected formValue(): FormData | null {
    if (this.files.length === 0 || this.isDisabled) return null;
    const data = new FormData();
    for (const file of this.files) data.append(this.name, file, file.name);
    return data;
  }

  protected formReset() {
    this.#setFiles([]);
    this.touched = false;
    this.nativeMessage = '';
    this.dragover = false;
    this.status = '';
  }

  // One File per entry arrives, in the order the entries were submitted (Q1's restore path).
  protected formStateRestore(state: string | File | FormData | null) {
    if (state instanceof File) this.#setFiles([state]);
  }

  // The selection is mirrored into the native input's own files, so the anchor's
  // required-validity stays truthful after picks and removals alike.
  #setFiles(files: File[]) {
    this.files = files;
    const input = this.input;
    if (input) {
      const transfer = new DataTransfer();
      for (const file of files) transfer.items.add(file);
      input.files = transfer.files;
    }
    this.syncFormState();
    if (this.touched) this.#readNativeMessage();
  }

  #readNativeMessage() {
    this.nativeMessage = this.input?.validationMessage ?? '';
  }

  #markTouched = () => {
    this.touched = true;
    this.#readNativeMessage();
  };

  // Every selection change goes through here: value, form state, list, announcement and the
  // composed `change` move together.
  #applyFiles(files: File[], announcement = announceSelection(files.length)) {
    this.#setFiles(files);
    this.status = announcement;
    this.dispatchEvent(new CustomEvent<File[]>('change', { bubbles: true, composed: true, detail: [...files] }));
  }

  #handlePickerChange = (event: Event) => {
    const picked = [...((event.target as HTMLInputElement).files ?? [])];
    if (picked.length === 0 || this.isDisabled) return;
    this.#applyFiles(this.selection === 'single' ? picked : [...this.files, ...picked]);
  };

  #handleDrop = (event: DragEvent) => {
    event.preventDefault();
    this.dragover = false;
    if (this.isDisabled) return;
    const dropped = [...(event.dataTransfer?.files ?? [])];
    if (dropped.length === 0) return;
    this.#applyFiles(this.selection === 'single' ? [dropped[0]!] : [...this.files, ...dropped]);
  };

  #handleDragover = (event: DragEvent) => {
    event.preventDefault();
    if (!this.isDisabled) this.dragover = true;
  };

  #handleDragleave = () => {
    this.dragover = false;
  };

  // The dropzone is not a control: pointer clicks anywhere on it (drawn action, trigger slot)
  // open the picker. Keyboard users tab to the file input itself.
  #handleDropzoneClick = (event: MouseEvent) => {
    if (event.target === this.input) return;
    if (!this.isDisabled) this.input?.click();
  };

  // The dropzone is never a tab stop (focus lands on the file input inside it), so this
  // path is unreachable in practice; it exists so the dropzone's click forwarding is
  // not a pointer-only behavior.
  #handleDropzoneKeydown = (event: KeyboardEvent) => {
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (!this.isDisabled) this.input?.click();
  };

  #handleRemove = (index: number) => {
    const removed = this.files[index]!;
    this.#applyFiles(
      this.files.filter((_, i) => i !== index),
      announceRemoval(removed.name),
    );
  };

  // The author's own aria-label, put back when label is cleared; null while label has not been applied.
  #authorLabel: string | null | undefined;

  protected override willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has('label')) {
      if (this.label) {
        if (this.#authorLabel === undefined) this.#authorLabel = this.getAttribute('aria-label');
        this.setAttribute('aria-label', this.label);
      } else if (this.#authorLabel !== undefined) {
        if (this.#authorLabel === null) this.removeAttribute('aria-label');
        else this.setAttribute('aria-label', this.#authorLabel);
        this.#authorLabel = undefined;
      }
    }
  }

  protected override updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (this.touched) this.#readNativeMessage();
    if (this.shownError) this.setAttribute('aria-invalid', 'true');
    else this.removeAttribute('aria-invalid');
  }

  // The message in `errorMessage` is a custom validity error, so the form blocks submission (SB-0009).
  protected override syncFormState() {
    super.syncFormState();
    if (this.errorMessage) this.internals.setValidity({ customError: true }, this.errorMessage, this.input ?? undefined);
  }

  private get shownError() {
    return this.errorMessage || (this.touched ? this.nativeMessage : '');
  }

  private get drawnBrowseLabel() {
    return this.selection === 'multiple' && this.browseLabel === 'Choose file' ? 'Choose files' : this.browseLabel;
  }

  protected override render(): TemplateResult {
    const error = this.shownError;
    const disabled = this.isDisabled;
    const describedBy = [this.description ? 'description' : '', error ? 'error' : ''].filter(Boolean).join(' ');
    return html`<div part="field">
      <label part="label" for="picker"
        >${this.label}${this.required ? html`<span part="required-indicator" aria-hidden="true"> *</span>` : nothing}</label
      >
      <div
        part="dropzone"
        ?data-dragover=${this.dragover}
        @click=${this.#handleDropzoneClick}
        @keydown=${this.#handleDropzoneKeydown}
        @dragover=${this.#handleDragover}
        @dragleave=${this.#handleDragleave}
        @drop=${this.#handleDrop}
      >
        <input
          id="picker"
          part="file-input"
          type="file"
          ?multiple=${this.selection === 'multiple'}
          accept=${ifDefined((this.accept || undefined) as never)}
          ?required=${this.required}
          ?disabled=${disabled}
          aria-invalid=${error ? 'true' : nothing}
          aria-describedby=${describedBy || nothing}
          @change=${this.#handlePickerChange}
          @blur=${this.#markTouched}
        />
        <span aria-hidden="true">${this.accept ? `Accepted: ${this.accept}` : nothing}</span>
        <button type="button" tabindex="-1" ?disabled=${disabled}>${this.drawnBrowseLabel}</button>
        <slot name="trigger" part="trigger"></slot>
      </div>
      ${this.files.length > 0
        ? html`<ul part="file-list">
            ${this.files.map(
              (file, index) => html`<li part="file-row">
                <span>${file.name}</span>
                <span aria-hidden="true">${formatSize(file.size)}</span>
                <button
                  part="remove-action"
                  type="button"
                  ?disabled=${disabled}
                  @click=${() => this.#handleRemove(index)}
                >
                  Remove ${file.name}
                </button>
              </li>`,
            )}
          </ul>`
        : nothing}
      ${this.description ? html`<p id="description" part="description">${this.description}</p>` : nothing}
      <p id="error" part="error" aria-live="polite">${error}</p>
      <p part="status" aria-live="polite">${this.status}</p>
    </div>`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, CivicFileUpload);

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: CivicFileUpload;
  }
}
