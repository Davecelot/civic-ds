---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:04b234970debdf3955bbd47be43c8a0d88796de96d02d9ba5c8162e7034d385e
approved-plan: sha256:4719ae99154785cc3d45b77461d5b44bcbf8bc04675430baa58eba6878482777
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:26c08ad37e23896d9208360a41112a05b6cd7f3a7076ca364db5d2036ce2e7ae
confirmed-by: Davecelot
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
