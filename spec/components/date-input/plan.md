---
stage: implement
next: Green passes after the shared focus-ring change (SB-0137) but C5 cannot attribute it: the change is in src/styles/_a11y.scss, outside the hashed implementation files (docs/engine-issues.md). Move to review once the engine tracks shared styles or the component code next changes.
approved-by: owner
approved-on: 2026-12-07
approved-contract: sha256:3a0d501eb576538e37e07740687cada5e609a371a33e02e524056f844755ea16
approved-plan: sha256:c8769c6147ec6777601ed46b9d5a1b314d56b12a14aa4a3aec3873d1e037c45e
---

# Plan: DateInput (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first). Approval for this wave is recorded under SB-0011, not per-component.

## Scope

Build `civic-date-input` as one Lit Web Component per `contract.json`: a labelled group (`role=group`) of three native text inputs (inputmode=numeric, maxlength 2/2/4) in locale order, ISO value model, `FormAssociated` participation with customError on incomplete/out-of-range, tokenized styling. Out of scope: any picker or calendar, ArrowUp/Down stepping (deferred, Q2), re-ordering fields on locale change (Q3), animation.

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | `playwright/tests/date-input/date-input.behavior.spec.ts` (written first, must fail) |
| 2 | `src/components/date-input/DateInput.scss` -> `DateInput.styles.ts` (generated) |
| 3 | `src/components/date-input/DateInput.ts`, `index.ts` |
| 4 | `src/components/date-input/DateInput.stories.ts` |

## Test plan (test-first)

Behavior spec `playwright/tests/date-input/date-input.behavior.spec.ts`:

1. Structure: host role=group named by `label`; three inputs with per-part aria-labels; DOM order matches display order; hidden separators are not in the tree.
2. Locale order: `locale="en-GB"` renders day, month, year; `locale="en-US"` renders month, day, year; empty locale follows the document language; order does not change after first render (Q3).
3. Value model: typing all parts composes `value` as ISO (zero-padded); a missing part leaves `value` ""; setting `value` populates the parts.
4. Input constraints: maxlength 2/2/4 enforced; digits only; `inputmode=numeric` present.
5. Auto-advance: reaching maxlength moves focus to the next part; Backspace on an empty part moves back (assert as proposal behavior if implemented, Q2).
6. Events: `input` composed on each edit; `change` on commit, re-dispatched from the host.
7. Form participation (FormAssociated): FormData carries the ISO value under `name`; reset restores the attribute default; `<fieldset disabled>` disables; `required` + incomplete blocks submission (customError); `errorMessage` sets customError and blocks submission (SB-0009); `min`/`max` reject a complete out-of-range date (Q4).
8. Validation timing: no invalid styling on the first keystroke; error after blur or a failed submit; error text in the live region and joined to the description; `aria-invalid` on the group and failing part.
9. States and tokens: focus-within ring on the focused sub-field; disabled opacity; colors resolve through `--civic-date-input-*` (check T4); RTL mirrors the row under `dir=rtl`.
10. axe clean on default, US-locale, error, disabled and RTL stories.

## Accessibility deviations from the references

- GOV.UK renders three bare inputs with visible sub-labels and no group role; this contract adds `role=group` named by the label so the shared name survives shadow DOM (native fieldset/legend is an alternative but Field's set is for grouping fields, not one control).
- Sub-fields are textboxes with `inputmode`, not `type=number` or spinbuttons: number inputs reject valid leading zeros ("07") and add stepper arrows that would fight maxlength/auto-advance.
- Auto-advance is a behavior addition over GOV.UK (which does not auto-advance); proposal per Q2, needs confirmation at review.
- Locale-derived order is an addition over GOV.UK (which hard-codes order per format); the no-reorder rule guards against caret jumps (Q3).

## Open questions (recommendation first)

- Q1 sub-label source and `labels` override — recommendation: built in from the locale, overridable by a labels prop.
- Q2 auto-advance contract, Backspace proposal, arrows deferred — recommendation as stated.
- Q3 order from locale/document, fixed at first render — recommendation as stated.
- Q4 min/max via customError with a component-provided message — recommendation as stated.
