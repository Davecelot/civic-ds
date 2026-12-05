---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:cb79bc7ea810ead985f13a921485643cedb2dbcbc45d92b7fe802dcbda095ea2
approved-plan: sha256:8fbab3461fefb2ef63d14e2a199aaeb5ba27050a39ca1b159adb4f196a0ee881
---

# Plan: ButtonGroup (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-button-group` according to `spec/components/button-group/contract.json`: Joins related buttons, with optional dividers and text labels, into one connected strip.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/button-group/contract.json` |
| 2 | `src/components/button-group/ButtonGroup.ts` |
| 3 | `src/components/button-group/ButtonGroupSeparator.ts` |
| 4 | `src/components/button-group/ButtonGroupText.ts` |
| 5 | `src/components/button-group/ButtonGroup.scss` |
| 6 | `src/components/button-group/ButtonGroup.styles.ts` |
| 7 | `src/components/button-group/ButtonGroup.stories.ts` |
| 8 | `src/components/button-group/index.ts` |
| 9 | `playwright/tests/button-group/button-group.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/button-group/button-group.behavior.spec.ts`.

- role=group named by aria-label
- data-position, data-orientation kept current
- corner radii horizontal, vertical, RTL, single
- shared border overlap
- separator decorative, size, color, no overlap after it, vertical
- text cell content and tokens
- Tab order and raised focused child
- missing-name warning on the group, once
- axe clean (default, vertical, separator, text)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: group.
- Native approach: div.
- Accessible name: Host aria-label is forwarded to the group. Name it when the buttons together express one control (for example a split button) and the surrounding text does not..
- Keyboard `Tab`: each button is its own tab stop; the group adds none.
- ARIA: group: role="group" with the forwarded aria-label.
- ARIA: separators are decorative (aria-hidden).
- ARIA: text children are read in order as plain text.
- WCAG references: 1.3.1, 1.4.3, 2.4.7, 4.1.2.

## Risks and known drift

- joined corners: the visual reference removes radii with child selectors; here the group sets the button's own radius token because the border lives in the button's shadow root
- text cell border contrast: below 3:1 on the background; the cell is not a control, so WCAG 1.4.11 does not apply

## Open questions

- Q1 (answered): How can the group change the corners of civic-button, whose border is inside its shadow root? Answer/recommendation: Slotted rules set --civic-button-radius per child..
- Q2 (answered): How are shared borders drawn? Answer/recommendation: Negative margin of one border width on bordered children..
- Q3 (answered): Does the group manage focus or selection? Answer/recommendation: No..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
