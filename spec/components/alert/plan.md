---
stage: review
next: Approval of the SB-0137 amendment, then test-first.
basis: SB-0011
test-first: unverified (pre-record)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:a058841b84ac3a3f12dd00023f40fe8023c660af364fa247ec829e9376c0c90d
approved-plan: sha256:31e9dadbee05a2c9341416d48721916f4a675c0f66edc8fb972287efca2e343a
---

# Plan: Alert (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-alert` according to `spec/components/alert/contract.json`: A static message box for news people should notice without being interrupted: optional icon, title, description and action (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/alert/contract.json` |
| 2 | `src/components/alert/Alert.ts` |
| 3 | `src/components/alert/AlertTitle.ts` |
| 4 | `src/components/alert/AlertDescription.ts` |
| 5 | `src/components/alert/AlertAction.ts` |
| 6 | `src/components/alert/Alert.scss` |
| 7 | `src/components/alert/Alert.styles.ts` |
| 8 | `src/components/alert/Alert.stories.ts` |
| 9 | `src/components/alert/index.ts` |
| 10 | `playwright/tests/alert/alert.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/alert/alert.behavior.spec.ts`.

- all four elements registered
- neutral is role=status, danger role=alert
- empty alert already has its role; adding content keeps it
- role set before first render, no flicker
- role follows feedback; authored role kept
- border, radius, padding, grid
- icon column geometry with and without icon
- action without an icon: no empty icon column, title at the padding edge
- action at the end spanning both rows
- data-has-icon and data-has-action follow slotted content
- feedback colors in light and dark
- title weight, no truncation
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: status (feedback=neutral) or alert (feedback=danger); an explicit role attribute on the host wins.
- Accessible name: None needed: the content is the message..
- ARIA: host role is set before the first render: status for feedback=neutral, alert for feedback=danger, and follows feedback while the author has not set a role.
- ARIA: an authored role attribute is never overwritten.
- ARIA: icon is decorative: authors mark it aria-hidden.
- ARIA: civic-alert-title is a plain block, not a heading; use a real heading element inside it when the alert belongs in the document outline.
- ARIA: data-has-icon and data-has-action are presentation-only host attributes set from slotchange.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 4.1.3.

## Risks and known drift

- role: the reference implementation sets role=alert on every variant
- title truncation: the reference implementation clamps the title to one line (line-clamp-1); hides content, WCAG 1.4.10
- destructive description color: the reference implementation uses destructive/90; lower contrast, WCAG 1.4.3
- title tracking: the reference implementation uses tracking-tight; no letter-spacing token exists
- action placement: the reference implementation positions the action absolutely

## Open questions

- Q1 (answered): role=alert for every variant (visual reference) or role=status for the default variant? Answer/recommendation: Default is role=status, destructive is role=alert; authored role wins..
- Q2 (answered): Title line-clamp-1 and the description's destructive/90 color? Answer/recommendation: Dropped; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve alert --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
One enter per alert, only when inserted after the page has painted (contract Q3): the Alert module sets a flag on the first animation frame after it is evaluated (after DOMContentLoaded when the document is still loading). In `connectedCallback`, an alert connecting for the first time while the flag is set gets the presentation-only `data-enter` host attribute, which runs a keyframe animation (opacity 0 to 1, translateY(`alert.enter-offset`) to 0) over `alert.enter-duration` on `alert.enter-easing`, once; the attribute is removed on `animationend`. Alerts in the initial HTML or rendered in the same task as the upgrade never animate; moving or re-rendering an alert that has appeared does not replay it. No exit motion. Role handling is unchanged. Reduced motion: no animation.

### Files (in order)
1. `spec/components/alert/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/alert/alert.behavior.spec.ts` (new motion tests; record red)
3. `src/components/alert/Alert.ts` (page-painted flag, first-connection `data-enter`)
4. `src/components/alert/Alert.scss` (`:host([data-enter])` animation)
5. `npm run generate` (rebuilds `src/components/alert/Alert.styles.ts` and token CSS)
6. `src/components/alert/Alert.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `alert.enter-duration` → `{motion.duration.fast}`, `alert.enter-easing` → `{motion.easing.enter}`, `alert.enter-offset` → `{space.stack.tight}` (4px).

### Test plan (behavior spec, written first)
- an alert present at page load has no `data-enter` and `animation-name` none
- an alert appended after load gets `data-enter`, `animation-name` set and `animation-duration` 150ms; the attribute is gone after `animationend`
- removing and re-appending the same alert element does not replay the animation
- the role (status or alert) is on the host before the first render and the text is readable during the animation (existing live-region checks)
- `page.emulateMedia({ reducedMotion: 'reduce' })`: an inserted alert has `animation-name` none (or duration 0s)
- existing coverage (roles, slots, axe) still passes

### Risks
- Single-page apps that render their first alerts in a later task will see them animate; the explicit opt-in attribute is the fallback (Q3).
- Storybook renders stories after load, so stories show the enter; the test must build its own load-time case.

### Open questions
- Q3 (contract, answered 2026-12-07): detection rule. Recommendation: first-frame flag, no new attribute. Accepted by Davecelot, 2026-12-07.
