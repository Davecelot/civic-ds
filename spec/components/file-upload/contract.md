---
component: FileUpload
status: draft
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: shadcn/ui Input and Dropzone patterns (look only, not implementation), WAI-ARIA APG (group, list), GOV.UK Design System file upload guidance, existing Input contract, contract-first standard
---

# File Upload

> A labelled dropzone with a native file picker, drag-and-drop and a removable list of the chosen files; it holds the form value and never uploads anything itself. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Attaching one or more files in a form. The component owns selection (picker, drop), the selected-file list, the form value and its announcements; transport (progress, retries, endpoints) is the app's job.

## 2. Anatomy
`field` stack holds `label` (+ `required-indicator`), the `dropzone` (dashed target containing the visually hidden but focusable native `file-input`, an optional `trigger` slot for an extra pick control), the `file-list` (`role=list` of `file-row`s, each with the file name and a built-in `remove-action` named "Remove <file name>"), then `description`, `error` (live region) and `status` (polite live region).

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | text | — | required; names the control through a native label |
| `hide-label` | boolean | false | visually hidden, still the name |
| `description` | text | — | accepted types and size limits belong here |
| `errorMessage` (`error-message`) | text | — | marks the control invalid |
| `name` | text | — | files are submitted under it |
| `selection` | variant | single | single replaces; multiple appends |
| `accept` | text | "" | forwarded to the picker; mirrored as guidance |
| `required`, `disabled` | boolean | false | native-style |
| `browseLabel` | text | "Choose file" | translatable drawn pick action |

Event: `change` (composed, detail `File[]`) on every selection change — picker, drop or remove.

## 4. Selection and the file list
- **single**: picking or dropping one file replaces the previous one; the list shows at most one row.
- **multiple**: the picker takes several; drops append; each drop adds rows. Duplicate names are allowed (two files may share a name).
- Removing is immediate (no undo): the row disappears and the removal is announced.

## 5. Form value
`FormAssociated`: the form value is a FormData with one entry per selected file under `name` (Q1 — the mixin's `formValue()` signature widens to `string|FormData|null`). `formStateRestore` accepts File entries (already in the mixin's signature). `errorMessage` or `required` with no file sets a `customError`, so the form blocks submission (SB-0009).

## 6. Drag-and-drop
Pointer affordance only. Dragging over shows the dragover state; dropping sets or appends the files exactly like the picker. Keyboard users use the picker — the dropzone is not a control and needs no keyboard drag equivalent.

## 7. Composition
Owns its label, description and error like `civic-input` — do not wrap it in `civic-field` just for a label. The `trigger` slot takes one control (recommended `civic-button variant="secondary"`) whose activation forwards to the picker.

## 8. Usage guidance
- State accepted types and size limits in the description, before the user tries. The component does not validate them (Q4); rejected files are the app's `errorMessage`.
- Keep the picker as the primary path; drop is an addition, never a requirement.
- Don't make the component upload: show progress with the app's own UI after submit.

## 9. Accessibility (WCAG 2.2 AA)
- The native file input is the tab stop and opens with Space/Enter; the dropzone shows the 3px focus ring while it has focus (2.4.7, SB-0005). Clicking anywhere on the dropzone forwards to the picker without breaking label/activation behavior (2.5.3).
- File list `role=list`, rows `listitem`; every remove action is a named button "Remove <file name>" (2.4.4, 4.1.2).
- Polite status announcements for selection count and removals (Q3, 4.1.3); the error is a persistent polite region announced once when it appears.
- `accept`/`selection` guidance is visible text, not a hidden filter (2.4.6).

## Realizations
### Design (Figma)
Deferred (SB-0129). Not a current deliverable; tokens stay compatible for later.

### Web
Not started. Planned files in `plan.md`; spec `playwright/tests/file-upload/file-upload.behavior.spec.ts`.

## Open questions
- **Q1** FormData form value (mixin signature widening) — open.
- **Q2** drawn browse action vs trigger slot only — open.
- **Q3** status announcement wording and translation — open.
- **Q4** built-in size/type validation — open (recommendation: none this slice).

## Spec for agents
Build from contract.json only. CSS uses only `--civic-file-upload-*` variables (check T4). Tests first. Use `FormAssociated`. No network code, no upload progress, no animation.
