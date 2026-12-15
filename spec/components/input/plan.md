---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:792396995a1f196a4516628068bc7dab3a257a488c3f8189dcb1ce9e2905c5f3
approved-plan: sha256:bee406b6740712a3c11fcad9258d079c8e698481e953fe0a5e9b0ffe258307d4
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:adb6d6668d5f08d953a5ec261168d15aac54fccbe32317abbe85065ff4720710
confirmed-by: Davecelot
---

# Plan: Input (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-input` according to `spec/components/input/contract.json`: A single-line text field with its label, description and error built in, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/input/contract.json` |
| 2 | `src/components/input/Input.ts` |
| 3 | `src/components/input/Input.scss` |
| 4 | `src/components/input/Input.styles.ts` |
| 5 | `src/components/input/Input.stories.ts` |
| 6 | `src/components/input/index.ts` |
| 7 | `playwright/tests/input/input.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/input/input.behavior.spec.ts`.

- label is the name; label click focuses; 36px
- hide-label keeps the name
- description and error in the accessible description; aria-invalid
- native validity after blur, not on first typing
- required: native required, aria-hidden asterisk
- input on edit, change on commit, both composed
- keyboard focus ring
- form value, validity, reset, disabled excluded
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: textbox (searchbox for type=search).
- Native approach: input.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus in and out.
- Keyboard `typing`: native text editing.
- Keyboard `Enter`: submits the owning form (handled by the component: the inner input has no form owner).
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: required: native required on the input; the asterisk is aria-hidden.
- ARIA: errorMessage: sets a customError validity, so the form blocks submission.
- ARIA: aria-invalid="true" on the host marks the inner input invalid too (as errorMessage does), so a wrapper such as civic-input-group can mark it.
- WCAG references: 1.3.1, 1.3.5, 1.4.3, 1.4.11, 2.4.6, 2.4.7, 3.3.1, 3.3.2, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the reference implementation composes Field, FieldLabel, FieldDescription, FieldError around Input; shadow DOM requires them inside
- border color: the reference implementation default border-input is neutral-200; changed for WCAG 1.4.11
- dark background: the reference implementation uses input/30 in dark
- focus ring: the reference implementation uses ring/50, below 3:1 (WCAG 1.4.11)
- implicit submission: native inputs submit with the default button as submitter; a civic-button submit name/value is not included on Enter

## Open questions

- Q1 (answered): Where does the label live? Answer/recommendation: Inside Input (contract-first standard; option A): native <label for>, description and error in one shadow root..
- Q2 (answered): How are required fields marked? Answer/recommendation: the reference implementation: aria-hidden asterisk plus native required; a one-line '* required' legend per form is documented in Usage..
- Q3 (answered): Sizes? Answer/recommendation: None: one height (36px)..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
