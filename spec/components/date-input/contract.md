---
component: DateInput
status: draft
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: GOV.UK Design System date input pattern (behavior only, not implementation), WAI-ARIA APG (group, textbox), existing Input contract, contract-first standard
---

# Date Input

> A labelled group of three numeric fields for day, month and year that submits one ISO date and never opens a picker. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Entering a known date — date of birth, a date read from a document — quickly and without locale guessing. Structured parts keep formats visible and keyboard-friendly; one ISO value is submitted. A date-picker is never the only way in.

## 2. Anatomy
`field` stack holds `legend` (+ `required-indicator`), a `fields` row of three sub-fields (`day-input`, `month-input`, `year-input` — native text inputs, `inputmode=numeric`, maxlengths 2/2/4) with aria-hidden `separator` marks between them, then `description` and `error` (live region).

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | text | — | required; names the group |
| `hide-label` | boolean | false | visually hidden, still the name |
| `description` | text | — | help text under the group |
| `errorMessage` (`error-message`) | text | — | marks the whole control invalid |
| `name` | text | — | the ISO value is submitted under it |
| `value` | text | "" | ISO `yyyy-mm-dd`; empty while incomplete |
| `locale` | text | "" | field order + sub-label language; else document language |
| `autocomplete` | text | "" | forwarded as `bday-day` / `bday-month` / `bday-year` |
| `required`, `disabled`, `readonly` | boolean | false | native-style |
| `min`, `max` | text | "" | ISO bounds, checked once the date is complete |

Events: `input` (native, composed, per edit), `change` (committed part).

## 4. Value model
Parts are the editing model (three strings); `value` is the form model: ISO `yyyy-mm-dd`, `""` while any part is missing. Parts are never re-parsed into a Date during editing; range checks (`min`/`max`) run only on a complete date.

## 5. Localization
Field order and the built-in Day/Month/Year sub-labels follow the `locale` prop, else the document language (Q1, Q3). The order is fixed at first render — it never re-orders mid-edit, which would move the user's caret between fields. No other locale inference: the value is always ISO, the separators are drawn marks, and the DOM order always matches the display order.

## 6. Keyboard behavior
| Key | Behavior |
| --- | --- |
| Tab | between the three sub-fields in display order, then out |
| digits | only digits accepted; reaching maxlength auto-advances (Q2) |
| Backspace | on an empty part, back to the previous part (proposal) |
| ArrowUp/Down | step the focused part (proposal; deferred unless needed) |

## 7. Form participation
`FormAssociated` mixin (SB-0009 rules): ISO string via `setFormValue` (null while incomplete); validity mirrored with `setValidity` anchored to the edited input; `formResetCallback` restores the attribute default; a `<fieldset disabled>` ancestor disables it. `errorMessage`, an incomplete value under `required`, or an out-of-range complete date set a `customError`, so the form blocks submission (Q4). Enter behavior follows the FormAssociated/NativeControl conventions — the component does not add its own submit logic.

## 8. Composition
Owns its label, description and error like `civic-input` — do not wrap it in `civic-field` just for a label (Field's anti-pattern). Use `civic-field-group` for spacing between it and other controls.

## 9. Usage guidance
- Use for a known, memorable date. Do not use for browsing ("pick any Tuesday") — an app may add a picker beside it that fills the value, but the fields stay the primary path.
- Never replace the three fields with one free-text "dd/mm/yyyy" field: the parts are what make the format visible.
- Explain `min`/`max` in the description; the error message says what to fix.

## 10. Accessibility (WCAG 2.2 AA)
- Group (`role=group`) named by the label; each sub-field named by its visible sub-label (2.4.6). Three textboxes keep native editing semantics (4.1.2) — no spinbutton ARIA.
- `aria-describedby` on the group joins description and error; `aria-invalid` on the group and the failing sub-field; error text announced once through the persistent polite region (4.1.3, 3.3.1).
- Incomplete is not an error state (3.3.1): no invalid styling until the date is complete and wrong, or `errorMessage` is set.
- 36px sub-fields, 3px focus ring, borders at 3:1 (SB-0005 deviations).

## Realizations
### Design (Figma)
Deferred (SB-0129). Not a current deliverable; tokens stay compatible for later.

### Web
Not started. Planned files in `plan.md`; spec `playwright/tests/date-input/date-input.behavior.spec.ts`.

## Open questions
- **Q1** sub-label source and override — open.
- **Q2** auto-advance contract vs proposals for Backspace/arrows — open.
- **Q3** locale resolution and the no-reorder rule — open.
- **Q4** min/max validation path — open.

## Spec for agents
Build from contract.json only. CSS uses only `--civic-date-input-*` variables (check T4). Tests first. Use `FormAssociated` + `NativeControl`. No date-picker, no calendar, no animation.
