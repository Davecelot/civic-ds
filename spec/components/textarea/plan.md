---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:ce334e6a7c964ede8c0a91828c802b2022bf430d608cd401c8af059d626d3bca
approved-plan: sha256:4719ae99154785cc3d45b77461d5b44bcbf8bc04675430baa58eba6878482777
---

# Plan: Textarea (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-textarea` according to `spec/components/textarea/contract.json`: A multi-line text field with label, description and error built in, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/textarea/contract.json` |
| 2 | `src/components/textarea/Textarea.ts` |
| 3 | `src/components/textarea/Textarea.scss` |
| 4 | `src/components/textarea/Textarea.styles.ts` |
| 5 | `src/components/textarea/Textarea.stories.ts` |
| 6 | `src/components/textarea/index.ts` |
| 7 | `playwright/tests/textarea/textarea.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/textarea/textarea.behavior.spec.ts`.

- label is the name; label click focuses; min height 64px; vertical resize
- hide-label keeps the name
- description and error in the accessible description; aria-invalid
- native validity after blur, not on first typing
- required: native required, aria-hidden asterisk
- input on edit, change on commit, both composed
- Enter inserts a newline, never submits
- keyboard focus ring
- form value, validity, minlength, reset, disabled, disabled fieldset, errorMessage customError, label for
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: textbox (multi-line).
- Native approach: textarea.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus in and out.
- Keyboard `typing`: native multi-line text editing.
- Keyboard `Enter`: inserts a newline; it never submits the owning form (native textarea behavior).
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: required: native required on the input; the asterisk is aria-hidden.
- ARIA: errorMessage: sets a customError validity, so the form blocks submission.
- ARIA: aria-invalid="true" on the host marks the inner textarea invalid too (as errorMessage does), so a wrapper such as civic-input-group can mark it.
- WCAG references: 1.3.1, 1.3.5, 1.4.3, 1.4.11, 2.4.6, 2.4.7, 3.3.1, 3.3.2, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the reference implementation composes Field parts around Textarea; shadow DOM requires them inside
- border color: the reference implementation default border-input is neutral-200; changed for WCAG 1.4.11
- focus ring: the reference implementation uses ring/50, below 3:1 (WCAG 1.4.11)
- auto-grow: the reference implementation uses field-sizing-content (auto-grow); brief asks for vertical resize

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: modeled on Input; native textarea semantics..
- Q1 (answered): Does Enter submit the form? Answer/recommendation: No. Native textarea inserts a newline; no implicit submission..
- Q2 (answered): Auto-grow? Answer/recommendation: No. Min height 64px with vertical resize..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
