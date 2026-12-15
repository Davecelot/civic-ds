---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:f1da464858f12c10082b72fc1f7e7d14d7087e8a48ec854a7de644f679665cac
approved-plan: sha256:007981f22b3b8a76978dcb8ef5a5aeed2fc50be57828f92a3d0951f1b50c6d14
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:06468dd93c9c86d0918ba539872c2c75c8329fc4045d925a5e87f8f6d7e6168a
confirmed-by: Davecelot
---

# Plan: Slider (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-slider` according to `spec/components/slider/contract.json`: A slider for picking a number, or a range with two thumbs, built on native range inputs, with label, description and error built in, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/slider/contract.json` |
| 2 | `src/components/slider/Slider.ts` |
| 3 | `src/components/slider/Slider.scss` |
| 4 | `src/components/slider/Slider.styles.ts` |
| 5 | `src/components/slider/Slider.stories.ts` |
| 6 | `src/components/slider/index.ts` |
| 7 | `playwright/tests/slider/slider.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/slider/slider.behavior.spec.ts`.

- one slider per value named by the label; label click focuses; a range has distinct minimum and maximum names
- arrow, Home, End and Page keys; min, max and step bounds; thumbs cannot cross
- track press moves the thumb (native for one, nearest for a range)
- filled range geometry for one and two thumbs; 6px track, 24px press area
- vertical: ArrowUp increases, aria-orientation, 192px long
- keyboard focus ring visible
- hide-label, description and error in the accessible description, aria-invalid
- input and change reach the host
- form entries per thumb, reset, disabled, disabled fieldset, errorMessage customError, label for
- Enter submits the form (implicit submission)
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: slider (one per thumb).
- Native approach: input type=range.
- Accessible name: The label prop through a native <label for> on the first thumb; with a range each thumb also gets an aria-label ("<label> minimum", "<label> maximum")..
- Keyboard `Tab`: move between thumbs and out.
- Keyboard `ArrowRight / ArrowUp`: increase by step.
- Keyboard `ArrowLeft / ArrowDown`: decrease by step.
- Keyboard `PageUp / PageDown`: larger increase or decrease (native).
- Keyboard `Home / End`: jump to the minimum or maximum.
- Keyboard `Enter`: submits the form (implicit submission; the control has no form owner in its shadow root, SB-0009).
- ARIA: each thumb is a native range input: role slider with aria-valuemin, aria-valuemax and aria-valuenow from the native control.
- ARIA: aria-orientation="vertical" on each thumb when vertical.
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when an error is set.
- ARIA: a thumb cannot cross the other: the lower one is clamped to the upper one.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.7, 3.3.1, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the visual reference takes a value array and composes Field parts; attributes need a string form and shadow DOM needs the label inside
- track contrast: the visual reference track (muted) is below 3:1 against the page; the track uses color.input, the same 3:1 form-field color as input borders and the switch track (WCAG 1.4.11), and its pair is declared
- focus ring: the visual reference uses ring/50 plus a hover ring, below 3:1 (WCAG 1.4.11); no hover ring
- vertical length: the visual reference uses 176px; the foundation scale has no such step
- thumb stacking: when both thumbs sit at the maximum the upper input is on top and the lower thumb is moved by keyboard or by pressing the track

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: APG slider and multi-thumb slider patterns, realized with native range inputs..
- Q1 (answered): How is a range built? Answer/recommendation: Two native range inputs overlaid on one track, each a real slider with its own name; the lower one is clamped to the upper one. A press on the track moves the nearest thumb..
- Q2 (answered): How are thumb names built for a range? Answer/recommendation: "<label> minimum" and "<label> maximum" through aria-label; the visible label points at the first thumb. A later change can add props to localize them..
- Q3 (answered): What is the value format? Answer/recommendation: A comma-separated list of numbers in the value attribute, one thumb per number; the property returns an array of numbers..
- Q4 (answered): Vertical length against the foundation scale? Answer/recommendation: A vertical slider is three times the semantic unit size.slider.vertical-length (64px), 192px, because the scale has no 176px step. Logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
