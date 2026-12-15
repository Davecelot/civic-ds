---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:bb1204a46dff8ca0fdcdeb17b88e7785b7508fb5d5ce08ed1b793d1bb7d8b3cb
approved-plan: sha256:b9eee388dcd053b00d2d5c537cb3101384f1b4ebbdb46a6c6d4eddcb8ba81804
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:529729bf2349cb15e1221916f6f49ed492b2714ccc2f3c235625317a0fe74214
confirmed-by: Davecelot
---

# Plan: Switch (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-switch` according to `spec/components/switch/contract.json`: A switch: a native checkbox exposed as role="switch", with label, description and error laid out beside it, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/switch/contract.json` |
| 2 | `src/components/switch/Switch.ts` |
| 3 | `src/components/switch/Switch.scss` |
| 4 | `src/components/switch/Switch.styles.ts` |
| 5 | `src/components/switch/Switch.stories.ts` |
| 6 | `src/components/switch/index.ts` |
| 7 | `playwright/tests/switch/switch.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/switch/switch.behavior.spec.ts`.

- role switch named by label; label click toggles; native checkbox, no aria-checked
- Space toggles; thumb moves; keyboard focus ring
- medium 32x20 / 16px thumb and small 24x16 / 12px thumb; on uses primary track
- description and error in the accessible description; aria-invalid
- required: native required, aria-hidden asterisk, invalid after blur
- hide-label keeps the name
- input and change composed, once per toggle
- disabled cannot toggle
- form value only while on, custom value, reset to attribute default, validity, disabled fieldset, errorMessage customError, label for
- Enter submits the form (implicit submission)
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: switch.
- Native approach: input type=checkbox role=switch.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus to and from the switch.
- Keyboard `Space`: toggles on/off (native).
- Keyboard `Enter`: submits the form (implicit submission; the control has no form owner in its shadow root, SB-0009).
- ARIA: role="switch" on the native checkbox; its checked state is the on state (no aria-checked: ARIA in HTML forbids it on a checkbox).
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: required: native required; the asterisk is aria-hidden.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.8, 3.3.1, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the reference implementation composes Field parts around Switch; shadow DOM requires them inside
- track color: the reference implementation uses input (neutral-200); changed for WCAG 1.4.11
- focus ring: the reference implementation uses ring/50, below 3:1 (WCAG 1.4.11)
- size: the reference implementation uses 32x18.4 (sm 24x14); the foundation scale has no such steps
- dark thumb: the reference implementation uses foreground for the unchecked thumb in dark mode

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: APG switch pattern, label row beside the track..
- Q1 (answered): Which sizes? Answer/recommendation: medium and small..
- Q2 (answered): How is the on state exposed? Answer/recommendation: Native checkbox with role="switch": its checked state is the switch state; no aria-checked..
- Q3 (answered): Track and thumb sizes against the foundation scale? Answer/recommendation: The visual reference uses 18.4 and 14 px track heights. The foundation scale has no such steps, so semantic size.switch.* tokens use 20x32 and 16x24 and the thumbs 16 and 12. Logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve switch --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
No style change: the thumb already moves with `transform` over `switch.transition-duration` (`motion.duration.fast`, 150ms) on `switch.transition-easing` (`motion.easing.standard`) and has no transition under reduced motion, which meets SB-0137. This amendment documents it in the contract and adds the missing tests. EXPRESSION-LAYER-PLAN suggested an expressive-enter ease for the thumb; not taken, because SB-0137 keeps controls on the standard curve.

### Files (in order)
1. `spec/components/switch/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/switch/switch.behavior.spec.ts` (new motion tests; they should pass at once: record them as coverage of existing behaviour, not as red)

### Tokens
No new tokens. The selected state now lists `switch.transition-duration` and `switch.transition-easing`.

### Test plan (behavior spec, written first)
- thumb computed `transition-duration` is 150ms and `transition-property` includes `transform`; the easing resolves to the `motion.easing.standard` curve
- on toggle, the thumb ends at the translated position (existing check)
- `page.emulateMedia({ reducedMotion: 'reduce' })`: thumb transition-duration is `0s`

### Risks
- Test-first does not produce a red run for documentation of existing behaviour; record this as a coverage addition in the evidence note.
- Out of scope but noticed: the thumb is placed with `left` and a positive `translateX`, which may not mirror under `dir=rtl`; check separately.
