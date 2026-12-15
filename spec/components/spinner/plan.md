---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:4dd423027b722075c9c880bc85e229f96c1984052c585b925c6b27ab668a48c9
approved-plan: sha256:09b8548a9f6a5012db847b0a2330a32c85df90e8a3b0e6a4773f8cb64bb554cd
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:8f07a4dc346ca74a56126bcb39340f36ee6a445636ce0eb08b0a97a5caa36823
confirmed-by: Davecelot
---

# Plan: Spinner (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-spinner` according to `spec/components/spinner/contract.json`: A small rotating mark that says work is in progress and its end is unknown.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/spinner/contract.json` |
| 2 | `src/components/spinner/Spinner.ts` |
| 3 | `src/components/spinner/Spinner.scss` |
| 4 | `src/components/spinner/Spinner.styles.ts` |
| 5 | `src/components/spinner/Spinner.stories.ts` |
| 6 | `src/components/spinner/index.ts` |
| 7 | `playwright/tests/spinner/spinner.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/spinner/spinner.behavior.spec.ts`.

- role status + default name
- label changes the name
- decorative hides it
- 16px + --civic-spinner-size override
- animation + reduced motion
- inherits color
- axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: status.
- Accessible name: The label prop as aria-label on the host (default "Loading")..
- ARIA: host: role="status" and aria-label=label, set before the first render.
- ARIA: label is also visually hidden text inside the status.
- ARIA: decorative: aria-hidden="true" on the host, no role, no label text.
- WCAG references: 1.1.1, 2.2.2, 4.1.3.

## Risks and known drift

- size: the reference implementation resizes with size-* utility classes

## Open questions

- Q1 (answered): Keep spinning under prefers-reduced-motion? Answer/recommendation: Yes, at double duration..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve spinner --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
Under `prefers-reduced-motion: reduce` the icon has `animation: none`: the arc stays still as a static indicator, and the label (or the host control's `aria-busy`) carries the state. This replaces the double-duration rule of Q1 (contract Q2) and is the bug fix listed in the Phase 1 inventory. The normal rotation is unchanged (a progress loop, allowed by SB-0137).

### Files (in order)
1. `spec/components/spinner/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/spinner/spinner.behavior.spec.ts` (new motion tests; record red)
3. `src/components/spinner/Spinner.scss` (reduced-motion rule: `animation: none`)
4. `npm run generate` (rebuilds `src/components/spinner/Spinner.styles.ts` and token CSS)
5. `src/components/spinner/Spinner.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
No token changes.

### Test plan (behavior spec, written first)
- `page.emulateMedia({ reducedMotion: 'reduce' })`: `[part=icon]` computed `animation-name` is `none` (red today: it reports civic-spin at double duration)
- without reduced motion: `animation-name` civic-spin, duration from `spinner.duration`, infinite (existing)
- role, label and decorative behaviour unchanged (existing)
- Button with `loading` under reduced motion shows a still spinner and keeps `aria-busy` (cross-check in the button spec)

### Risks
- A still arc can read as an icon rather than activity; the label text and `aria-busy` remain the accessible signal, and visible text such as "Sending…" next to it is the recommended pattern.

### Open questions
- Q2 (contract, answered 2026-12-07): stop under reduced motion. Recommendation: yes; supersedes Q1. Accepted by Davecelot, 2026-12-07.
