---
stage: implement
next: Green passes after the shared focus-ring change (SB-0137) but C5 cannot attribute it: the change is in src/styles/_a11y.scss, outside the hashed implementation files (docs/engine-issues.md). Move to review once the engine tracks shared styles or the component code next changes.
approved-by: owner
approved-on: 2026-12-07
approved-contract: sha256:d4c60314cf941f52940be24b0d7310434bc02985b0ac08894ba6bb2d191b80a5
approved-plan: sha256:f4a3f308d64f07d3c98d84d19d4c5830bc8a85e0dd164385fdd32d299b69b45c
---

# Plan: FileUpload (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first). Approval for this wave is recorded under SB-0011, not per-component.

## Scope

Build `civic-file-upload` as one Lit Web Component per `contract.json`: labelled dropzone around a visually hidden native file input, drag-and-drop setting the same value, `selection` single/multiple, built-in removable file list with named remove actions, polite status announcements, `FormAssociated` value as a FormData of files. Out of scope: any upload/transport code, progress UI, built-in size/type validation (Q4), animations, hiding the drawn browse action (Q2).

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | `playwright/tests/file-upload/file-upload.behavior.spec.ts` (written first, must fail) |
| 2 | `src/components/file-upload/FileUpload.scss` -> `FileUpload.styles.ts` (generated) |
| 3 | `src/components/file-upload/FileUpload.ts`, `index.ts` |
| 4 | `src/components/file-upload/FileUpload.stories.ts` |

## Test plan (test-first)

Behavior spec `playwright/tests/file-upload/file-upload.behavior.spec.ts`:

1. Structure: host role=group named by `label`; native file input is the tab stop; dropzone forwards clicks to it; label `for` reaches the input (same shadow root).
2. Picker path: setting files on the input (or dispatching its change) populates the list; `selection=single` replaces, `multiple` appends; duplicate names are allowed.
3. Drop path: a DataTransfer drop on the dropzone sets/appends the same File[]; dragover adds the dragover state; dragleave clears it.
4. File list: one listitem per file with the file name as text; each remove action is named "Remove <file name>"; removing updates the list and value; the list is hidden while empty.
5. Trigger slot: activating a slotted control opens the picker (input.click()); the trigger keeps its own name.
6. Events: `change` composed from the host with detail `File[]` after every selection change (picker, drop, remove).
7. Form participation (FormAssociated): FormData carries one entry per file under `name` (asserts Q1's widened formValue); reset clears to empty; `<fieldset disabled>` disables picker, drop and removes; `required` + empty blocks submission (customError); `errorMessage` blocks submission (SB-0009).
8. Validation timing: no error on first interaction; error after blur or failed submit; error text announced once; `aria-invalid` on the group.
9. Announcements: status region text updates to the selection count after a pick/drop and to a removal message (assert region content per the Stepper plan's approach; Q3).
10. States and tokens: focus-within ring on the dropzone; disabled opacity; colors resolve through `--civic-file-upload-*` (check T4); RTL mirrors the flow under `dir=rtl`.
11. axe clean on default (single and multiple), with-files, error, disabled and RTL stories.

## Accessibility deviations from the references

- The dropzone is not a widget role: the native file input is the control (native-first, SB-0007); the visual reference's fully styled button-with-no-input is rejected (an unlabelled fake button loses the picker).
- Drag-and-drop has no keyboard equivalent on purpose: the picker is the keyboard path (GOV.UK guidance); documented in Usage rather than adding an inert role.
- Status announcements are a proposal (Q3); the count/removal wording needs confirmation at review.
- Built-in remove actions are an addition over a bare shadcn-style input; each is a named button, satisfying 4.1.2 without icon-only actions.

## Open questions (recommendation first)

- Q1 widen `formValue()` to return a FormData of files — recommendation: yes, one signature change in this slice.
- Q2 drawn browse action vs trigger slot — recommendation: drawn action always, hiding deferred.
- Q3 status wording and translatable templates — recommendation: "{count} files selected", "{name} removed"; needs confirmation.
- Q4 size/type validation — recommendation: consumer-side this slice; revisit with a real consumer.
