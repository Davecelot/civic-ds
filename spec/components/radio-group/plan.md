---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:4f3889ba63752364527d1ddaed1327e1a36fdbc20f4480e2e91e83a2fd61ec36
approved-plan: sha256:743ad9fdb634f7fa7239adf6ffaf9b2d65e0ae4d43b87bb4c75f262c54cb04e6
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:f10ced92486693bc06159c6e78aad37a08e7bf4483099a302304a1a4510c215f
confirmed-by: Davecelot
---

# Plan: RadioGroup (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-radio-group` according to `spec/components/radio-group/contract.json`: Mutually exclusive choices shown all at once: picking one clears the others, and the group is the form field (Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/radio-group/contract.json` |
| 2 | `src/components/radio-group/RadioGroup.ts` |
| 3 | `src/components/radio-group/RadioGroupItem.ts` |
| 4 | `src/components/radio-group/context.ts` |
| 5 | `src/components/radio-group/RadioGroup.scss` |
| 6 | `src/components/radio-group/RadioGroup.styles.ts` |
| 7 | `src/components/radio-group/RadioGroup.stories.ts` |
| 8 | `src/components/radio-group/index.ts` |
| 9 | `playwright/tests/radio-group/radio-group.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/radio-group/radio-group.behavior.spec.ts`.

- accessibility tree: named radiogroup, labelled radios, checked, posinset/setsize attributes
- click and label click, one change
- value property, unknown value
- Tab stop on first or selected item, Space
- arrows in four directions select and wrap, Home/End
- RTL
- disabled item skipped; disabled group
- horizontal layout
- control size, border and dot from tokens
- keyboard-only focus ring
- FormData, none selected, reset, synchronous change read
- fieldset disabled
- required valueMissing, message, reportValidity focus, aria-required
- label for activation
- missing-label warning
- Enter submits the form (implicit submission)
- missing-name warning on the group
- axe clean (default, preselected, horizontal, disabled, disabled item, form)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: radiogroup.
- Native approach: input[type=radio].
- Accessible name: Host aria-label is forwarded to the radiogroup; otherwise name it with a visible legend in a civic-field-set. Each item is named by its label..
- Keyboard `Tab`: enters the group on the selected item, else the first enabled one; leaves on the next Tab.
- Keyboard `ArrowDown`: next item and select it (wraps).
- Keyboard `ArrowRight`: next item and select it (previous in RTL).
- Keyboard `ArrowUp`: previous item and select it (wraps).
- Keyboard `ArrowLeft`: previous item and select it (next in RTL).
- Keyboard `Home`: first enabled item, selected.
- Keyboard `End`: last enabled item, selected.
- Keyboard `Space`: select the focused item.
- Keyboard `Enter`: submits the form (implicit submission; the control has no form owner in its shadow root, SB-0009).
- ARIA: group: role="radiogroup" with the forwarded aria-label and aria-required when required.
- ARIA: items: native input type=radio, each with aria-posinset and aria-setsize so the set reads as N of M although every radio lives in its own shadow root.
- ARIA: roving tab stop: one item has tabindex 0, the rest -1; selection follows focus.
- ARIA: disabled items are skipped by the arrows and are not focusable.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.8, 3.3.2, 4.1.2.

## Risks and known drift

- radio semantics: native radios in separate shadow roots cannot share a group; aria-posinset and aria-setsize restore the set size. Chromium's accessibility tree does not report them, so the spec asserts the attributes
- required: the reference implementation sets required on every member radio
- focus ring: the visual reference uses ring/50 plus border-ring; changed for WCAG 1.4.11
- dark background: the visual reference tints the dark control with input/30; not reproduced
- invalid styling: the visual reference has an invalid ring; error text belongs to Field

## Open questions

- Q1 (answered): Native inputs or role=radio buttons for the items? Answer/recommendation: Native inputs, driven by the group..
- Q2 (answered): Where does form association live? Answer/recommendation: The group is form-associated; items are not..
- Q3 (answered): How is required reported? Answer/recommendation: Group valueMissing; aria-required on the radiogroup..
- Q4 (answered): Item label: slot or prop? Answer/recommendation: label prop..
- Q5 (answered): Invalid styling and an error prop? Answer/recommendation: Not in this component..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve radio-group --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
The `::before` dot always carries the dot colour and sits at `transform: scale(0)`; `:checked::before` is `scale(1)`, transitioned over `radio-group.dot-duration` on `radio-group.dot-easing`. The unchecked state has a 0s duration, so the dot leaves at once. Forced colors keep `CanvasText` for the checked dot. Reduced motion: no transition.

### Files (in order)
1. `spec/components/radio-group/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/radio-group/radio-group.behavior.spec.ts` (new motion tests; record red)
3. `src/components/radio-group/RadioGroup.scss` (dot scale)
4. `npm run generate` (rebuilds `src/components/radio-group/RadioGroup.styles.ts` and token CSS)
5. `src/components/radio-group/RadioGroup.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `radio-group.dot-duration` → `{motion.duration.instant}` and `radio-group.dot-easing` → `{motion.easing.standard}`.

### Test plan (behavior spec, written first)
- after selecting an item with the arrow keys, its control `::before` has transform transition-duration 100ms and ends at scale 1 (computed transform `none` or identity matrix)
- the previously selected item's dot is at scale 0 at once
- `page.emulateMedia({ reducedMotion: 'reduce' })`: transition-duration `0s`; the dot is at scale 1 immediately
- forced colors: the checked dot is still drawn
- existing coverage (roving focus, form value, axe) still passes

### Risks
- An unchecked dot at scale(0) must not be visible in forced colors (it carries a background); scale(0) hides it.
