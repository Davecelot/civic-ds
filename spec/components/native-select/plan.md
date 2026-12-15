---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:8d2fc12e6e5ae48c4f299727298d802aa8f690a536a453b71fdb0881cfc16313
approved-plan: sha256:4ade6f4794e301a09041720c9d918d9faa2d2e7976f5f184aa1585be250b136f
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:37452da684fa6d50e1f63541fd063fcbf0b25af4877cf42c1282a5c7afdc015d
confirmed-by: Davecelot
---

# Plan: NativeSelect (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-native-select` according to `spec/components/native-select/contract.json`: A native select with label, description and error built in, taking part in forms. Options are plain <option> and <optgroup> children.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/native-select/contract.json` |
| 2 | `src/components/native-select/NativeSelect.ts` |
| 3 | `src/components/native-select/NativeSelect.scss` |
| 4 | `src/components/native-select/NativeSelect.styles.ts` |
| 5 | `src/components/native-select/NativeSelect.stories.ts` |
| 6 | `src/components/native-select/index.ts` |
| 7 | `playwright/tests/native-select/native-select.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/native-select/native-select.behavior.spec.ts`.

- label is the name; label click focuses; 36px and small 32px
- light-DOM options, optgroups and disabled mirrored, and updated when children change
- selection updates value; input and change composed once
- typing selects the matching option
- value prop and default selection
- keyboard focus ring
- hide-label keeps the name; chevron aria-hidden, no pointer events
- description and error in the accessible description; aria-invalid
- required: native required, aria-hidden asterisk, invalid after blur
- form value, selected default, validity, reset, disabled, disabled fieldset, errorMessage customError, label for
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: combobox (a native single-selection <select>; listbox when size > 1).
- Native approach: select.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus in and out.
- Keyboard `Space / Enter / Alt+ArrowDown`: open the native popup (platform behavior).
- Keyboard `ArrowUp / ArrowDown`: change or move through options (platform behavior).
- Keyboard `typing`: jump to the option starting with the typed text.
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: required: native required on the select; the asterisk is aria-hidden.
- ARIA: errorMessage: sets a customError validity, so the form blocks submission.
- ARIA: the chevron is aria-hidden.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.6, 2.4.7, 3.3.1, 3.3.2, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the visual reference composes Field parts around its select; shadow DOM requires them inside
- option elements: the visual reference ships option wrapper components; native children are mirrored instead (contract Q1)
- border color: the visual reference uses neutral-200; changed for WCAG 1.4.11
- focus ring: the visual reference uses ring/50, below 3:1 (WCAG 1.4.11)

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: the native select keeps its platform keyboard model; label above like Input..
- Q1 (answered): Separate civic-native-select-option and civic-native-select-optgroup elements, or plain light-DOM children? Answer/recommendation: Plain light-DOM <option> and <optgroup> children, mirrored into the shadow <select> by a MutationObserver. Simplest and most robust: no extra elements or contexts, authors keep native markup, and a native <option> never needs to render itself. The children are not slotted (they stay unrendered);.
- Q2 (answered): Which option is selected by default? Answer/recommendation: The value attribute if set, else the option with the selected attribute, else the first option, like a native select. Form reset restores it..
- Q3 (answered): Sizes? Answer/recommendation: medium (36px) and small (32px)..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
