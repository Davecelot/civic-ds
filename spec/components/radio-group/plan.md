---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:609038176edf29e335605001b044bd898b4c023389fbb72d2cc7dff08427e7d5
approved-plan: sha256:a8aa690aa51a573e4afd07bfa1a2dcb64b39da6a310423ad32e26bed64253d4d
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
