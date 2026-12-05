---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:cfde446402b218be4f43bbe292d879b50872c87843a19537ff6805a47a3351bf
approved-plan: sha256:5b749ad65fb06cac9e46231664a0c9a84bc20da5ba0b36bc44f19fa8725edef4
---

# Plan: Toggle (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-toggle` according to `spec/components/toggle/contract.json`: A pressable control that stays on or off until pressed again, for one setting such as bold (Web Component).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/toggle/contract.json` |
| 2 | `src/components/toggle/Toggle.ts` |
| 3 | `src/components/toggle/Toggle.scss` |
| 4 | `src/components/toggle/Toggle.styles.ts` |
| 5 | `src/components/toggle/Toggle.stories.ts` |
| 6 | `src/components/toggle/index.ts` |
| 7 | `playwright/tests/toggle/toggle.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/toggle/toggle.behavior.spec.ts`.

- native button with aria-pressed, named by label
- selected reflects to aria-pressed
- click/Enter/Space flip and fire one composed change
- property set fires no change
- native click event
- control heights, min-width
- on, hover and tertiary colors from component tokens
- keyboard-only focus ring
- disabled: dimmed, no toggle
- fieldset disabled
- aria-label forwarded
- one-time missing-name warning
- axe clean (matrix, pressed, tertiary, icon-only, disabled)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: button.
- Native approach: button.
- Accessible name: Default slot text. Host aria-label is forwarded to the inner button. aria-labelledby and aria-describedby are not forwarded: ID references do not resolve across shadow roots (SB-0009)..
- Keyboard `Enter`: toggle.
- Keyboard `Space`: toggle.
- Keyboard `Tab`: move focus in and out.
- ARIA: aria-pressed="true" or "false" on the native button (APG toggle button pattern); the label does not change with the state.
- ARIA: disabled: native disabled.
- ARIA: slotted icons are decorative; the label or aria-label names the control.
- WCAG references: 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- focus ring: the visual reference uses ring/50 plus border-ring; changed for WCAG 1.4.11
- hover colors: same as the visual reference; light muted is neutral-50 (SB-0004), so the hover fill is subtle
- pressed indicator: the visual reference shows pressed with an accent fill only (about 1.1:1 against the page); a pressed item also gets a foreground border so the state reaches 3:1 without relying on the fill (WCAG 1.4.11, 1.4.1)

## Open questions

- Q1 (answered): Is Toggle form-associated? Answer/recommendation: Not a form field. formAssociated only for fieldset disabled..
- Q2 (answered): Controlled or uncontrolled selected state? Answer/recommendation: selected property, flipped by the person, change event with detail.selected..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
