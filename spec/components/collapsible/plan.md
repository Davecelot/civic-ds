---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:162ae9b100b8f6a8c073bef4bb9b68b2d99cca11bc4a759ba988cc50459778ba
approved-plan: sha256:6657e65dbcc064030a9f411c1bf654f18d6938d3781f243695d1b9f37132e2f6
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:3d579361e39b427ac34a8c4dc80bd5b8513ba3efa774b17fbfac913fe48ea0fe
confirmed-by: Davecelot
---

# Plan: Collapsible (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-collapsible` according to `spec/components/collapsible/contract.json`: A disclosure that shows or hides one panel of content from a trigger. Three custom elements share state through context.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/collapsible/contract.json` |
| 2 | `src/components/collapsible/Collapsible.ts` |
| 3 | `src/components/collapsible/CollapsibleTrigger.ts` |
| 4 | `src/components/collapsible/CollapsibleContent.ts` |
| 5 | `src/components/collapsible/context.ts` |
| 6 | `src/components/collapsible/Collapsible.scss` |
| 7 | `src/components/collapsible/Collapsible.styles.ts` |
| 8 | `src/components/collapsible/Collapsible.stories.ts` |
| 9 | `src/components/collapsible/index.ts` |
| 10 | `playwright/tests/collapsible/collapsible.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/collapsible/collapsible.behavior.spec.ts`.

- native button trigger named by forwarded aria-label
- aria-expanded follows expanded; expanded reflects
- content hidden until opened
- Enter/Space toggle
- civic-toggle event bubbles, composed, also for programmatic changes
- disabled: native disabled, no toggle, dimmed
- ariaControlsElements resolves to the content host
- closed content out of the tab order
- focus ring keyboard-only in token color
- height transition from motion token; none under reduced motion
- content added after the trigger is wired (aria-controls)
- axe clean (closed, open, text trigger)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: button (the trigger); the content has no role.
- Native approach: button.
- Accessible name: Trigger text. Host aria-label on civic-collapsible-trigger is forwarded to the inner button (ID references do not cross shadow roots, SB-0009)..
- Keyboard `Enter`: toggle the content.
- Keyboard `Space`: toggle the content.
- Keyboard `Tab`: move focus to the trigger and past it; closed content is out of the tab order.
- ARIA: trigger button: aria-expanded mirrors expanded.
- ARIA: trigger button: aria-controls points to the civic-collapsible-content host through the ariaControlsElements property, which resolves from a shadow root to an element in the light DOM above it (Chromium exposes it in the accessibility tree only when the target has an accessibility node, and the plain content host has none); with no support for the property, aria-controls is omitted and aria-expanded still carries the state.
- ARIA: closed content is visibility:hidden after the animation, so it is neither focusable nor read.
- ARIA: prefers-reduced-motion removes the height animation.
- ARIA: aria-controls is re-resolved when content is added or removed after the trigger.
- WCAG references: 1.4.11, 2.1.1, 2.3.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- focus ring: the visual reference leaves the trigger unstyled; the ring is added so the trigger meets WCAG 2.4.7 and 1.4.11
- aria-controls: set through the ariaControlsElements property; Chromium lists it in the accessibility tree only when the target has an accessibility node

## Open questions

- Q1 (answered): aria-controls across shadow roots: how? Answer/recommendation: Set ariaControlsElements on the inner button (inside to outside references resolve); document that without browser support only aria-expanded remains..
- Q2 (answered): Which events does the root fire? Answer/recommendation: toggle (bubbles, composed) after every change of open, like <details>..
- Q3 (answered): Is the content a region landmark? Answer/recommendation: No: the WAI-ARIA disclosure pattern needs no role, and many collapsibles on a page would add landmark noise..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve collapsible --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
(contract Q4, accepted) `civic-collapsible-trigger` reflects `data-state` (open or closed) on its host, like the accordion trigger; a direct slotted child marked `data-indicator` gets `transition: transform` and `rotate(180deg)` when open, with the collapsible tokens, so it turns in sync with the content height. Closing uses `collapsible.exit-duration` (fast) for the content and the indicator. No built-in chevron. Reduced motion: no transition.

### Files (in order)
1. `spec/components/collapsible/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/collapsible/collapsible.behavior.spec.ts` (new motion tests; record red)
3. `src/components/collapsible/CollapsibleTrigger.ts` (reflect `data-state` from the context)
4. `src/components/collapsible/Collapsible.scss` (`::slotted([data-indicator])` rotation, closed-state duration)
5. `npm run generate` (rebuilds `src/components/collapsible/Collapsible.styles.ts` and token CSS)
6. `src/components/collapsible/Collapsible.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `collapsible.exit-duration` → `{motion.duration.fast}`; the indicator reuses `collapsible.transition-duration` (normal) and `collapsible.transition-easing` (standard).

### Test plan (behavior spec, written first)
- trigger host `data-state` follows `expanded` (closed, open, closed)
- a slotted `svg[data-indicator]` ends at rotate(180deg) when open and none when closed, with transition-duration 200ms opening and 150ms closing, equal to the content's
- a slotted svg without `data-indicator` never gets a transform
- `page.emulateMedia({ reducedMotion: 'reduce' })`: indicator and content transition-duration `0s`
- existing coverage (aria-expanded, aria-controls, visibility, axe) still passes

### Risks
- `::slotted()` only reaches direct children; a chevron nested in a wrapper will not rotate (documented in content notes).
- `data-state` on the trigger host is a new presentation attribute; it must not be read as API.

### Open questions
- Q4 (contract, answered 2026-12-07): opt-in `data-indicator` versus a built-in chevron. Recommendation: opt-in. Accepted by Davecelot, 2026-12-07.
