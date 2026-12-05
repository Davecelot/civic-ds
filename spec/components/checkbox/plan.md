---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:f34ebcc9cc746e6fff7b6db4b167ea31376ca4587cf9c6b5555e735a6cd21158
approved-plan: sha256:7857f3ff608ba83ca1aef7b15e5f5d4f86b1a732234d4452a0e6579668db4cda
---

# Plan: Checkbox (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-checkbox` according to `spec/components/checkbox/contract.json`: A checkbox with its label, description and error laid out beside it, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/checkbox/contract.json` |
| 2 | `src/components/checkbox/Checkbox.ts` |
| 3 | `src/components/checkbox/Checkbox.scss` |
| 4 | `src/components/checkbox/Checkbox.styles.ts` |
| 5 | `src/components/checkbox/Checkbox.stories.ts` |
| 6 | `src/components/checkbox/index.ts` |
| 7 | `playwright/tests/checkbox/checkbox.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/checkbox/checkbox.behavior.spec.ts`.

- label is the name; label click toggles; box 16px beside the label
- Space toggles; keyboard focus ring
- indeterminate is mixed and cleared by the first toggle; selected paints differently
- description and error in the accessible description; aria-invalid
- required: native required, aria-hidden asterisk, invalid after blur
- hide-label keeps the name
- input and change composed, once per toggle
- disabled cannot toggle
- form value only while checked, custom value, reset to attribute default, validity, disabled fieldset, errorMessage customError, label for
- Enter submits the form (implicit submission)
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: checkbox.
- Native approach: input type=checkbox.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus to and from the checkbox.
- Keyboard `Space`: toggles checked (native).
- Keyboard `Enter`: submits the form (implicit submission; the control has no form owner in its shadow root, SB-0009).
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: indeterminate: native input.indeterminate exposes aria-checked="mixed".
- ARIA: required: native required; the asterisk is aria-hidden.
- ARIA: errorMessage: sets a customError validity, so the form blocks submission.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.8, 3.3.1, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the reference implementation composes Field parts around Checkbox; shadow DOM requires them inside
- border color: the reference implementation default border-input is neutral-200; changed for WCAG 1.4.11
- focus ring: the reference implementation uses ring/50, below 3:1 (WCAG 1.4.11)
- selected state: not reflected: the attribute is the default restored by form reset

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: APG checkbox pattern, label row beside the box..
- Q1 (answered): Is selected reflected to an attribute? Answer/recommendation: No. The attribute is the default that form reset restores (like native defaultChecked); selected is a property and attribute both read it at start..
- Q2 (answered): Is label required? Answer/recommendation: Yes, like Input. hide-label keeps it as the accessible name..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
