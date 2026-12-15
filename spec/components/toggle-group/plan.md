---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:6e1cf6a8689362215877ff5e13cd581db587bdbf8179b5be7cd279b7689aa55b
approved-plan: sha256:cb39fb0418a84b4cd42b0b07809611b9fd1a904f95ee57c7c0e18f0258470c76
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:ef82ebaecd031640cce37b347ee776bdf1a11231fbce02e5c0ed1194972db869
confirmed-by: Davecelot
---

# Plan: ToggleGroup (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-toggle-group` according to `spec/components/toggle-group/contract.json`: Related on/off controls in one row: pick exactly one, or turn several on, like text alignment or formatting (Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/toggle-group/contract.json` |
| 2 | `src/components/toggle-group/ToggleGroup.ts` |
| 3 | `src/components/toggle-group/ToggleGroupItem.ts` |
| 4 | `src/components/toggle-group/context.ts` |
| 5 | `src/components/toggle-group/ToggleGroup.scss` |
| 6 | `src/components/toggle-group/ToggleGroup.styles.ts` |
| 7 | `src/components/toggle-group/ToggleGroup.stories.ts` |
| 8 | `src/components/toggle-group/index.ts` |
| 9 | `playwright/tests/toggle-group/toggle-group.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/toggle-group/toggle-group.behavior.spec.ts`.

- role=group named by aria-label, items with aria-pressed
- single: move and clear; multiple: independent; change event shape
- value property and attribute, no change for code updates
- roving focus: one tab stop, wrap, Home/End, never presses
- Enter/Space, Tab enters on pressed item
- vertical axis, RTL
- disabled item skipped; disabled group; fieldset disabled
- joined: data-position, shared borders, outer radii; spacing gap
- token colors, sizes, keyboard-only focus ring
- missing-name warning on the group, once
- axe clean (matrix, multiple, tertiary, vertical, disabled item, text)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: group.
- Native approach: button.
- Accessible name: Host aria-label is forwarded to the group; a group of toggles needs a name when its purpose is not clear from the surrounding text. Each item is named by its text or its own aria-label..
- Keyboard `Tab`: enters the group on one item (the first pressed item, else the first enabled one) and leaves it.
- Keyboard `ArrowRight`: next item (ArrowLeft in RTL), wraps.
- Keyboard `ArrowLeft`: previous item (ArrowRight in RTL), wraps.
- Keyboard `ArrowDown`: next item (vertical orientation).
- Keyboard `ArrowUp`: previous item (vertical orientation).
- Keyboard `Home`: first enabled item.
- Keyboard `End`: last enabled item.
- Keyboard `Enter`: toggle the focused item.
- Keyboard `Space`: toggle the focused item.
- ARIA: group: role="group" with the forwarded aria-label.
- ARIA: items are native buttons with aria-pressed for both selections (APG toolbar and toggle button patterns). Single mode keeps aria-pressed rather than radio semantics because a pressed item can be pressed again to clear it, which a radio cannot do..
- ARIA: roving tab stop: one item has tabindex 0, the others -1; arrows move focus only, they do not press.
- ARIA: disabled items are skipped by the arrows and are not focusable.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- single mode semantics: the visual reference uses role=radio with aria-checked in single mode; kept pressed so the item can be cleared (Q1)
- focus ring: the visual reference uses ring/50 plus border-ring; changed for WCAG 1.4.11
- per-item variant and size: the visual reference lets items override through props
- focus layering: position: relative on the focused item (no z-index), so its ring is not covered by later siblings
- pressed indicator: the visual reference shows pressed with an accent fill only (about 1.1:1 against the page); a pressed item also gets a foreground border so the state reaches 3:1 without relying on the fill (WCAG 1.4.11, 1.4.1)

## Open questions

- Q1 (answered): Single mode: radio semantics (role=radio, aria-checked) or aria-pressed? Answer/recommendation: aria-pressed buttons in role=group, both types..
- Q2 (answered): Roving focus in multiple mode too? Answer/recommendation: Both types use roving focus..
- Q3 (answered): Shape of value? Answer/recommendation: string[] property; space-separated attribute..
- Q4 (answered): Per-item variant and size? Answer/recommendation: Group-level only..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
