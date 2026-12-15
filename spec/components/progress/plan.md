---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:fda67c040eebb62eb2b79cb4658324939078a85004d6565d35908f201ce7d1b4
approved-plan: sha256:1dd3d72f72df7c4eb22789a28c8a0daf4905ac089cf0228e025d846904cf2245
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:c3b2f6018e89ce61ca55d8a10542e9ccce185d31e6d3993a25423f35b242dbdd
confirmed-by: Davecelot
---

# Plan: Progress (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-progress` according to `spec/components/progress/contract.json`: A horizontal bar that shows how far a task has come, or that it is still working when the amount is not known.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/progress/contract.json` |
| 2 | `src/components/progress/Progress.ts` |
| 3 | `src/components/progress/Progress.scss` |
| 4 | `src/components/progress/Progress.styles.ts` |
| 5 | `src/components/progress/Progress.stories.ts` |
| 6 | `src/components/progress/index.ts` |
| 7 | `playwright/tests/progress/progress.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/progress/progress.behavior.spec.ts`.

- progressbar role, name from label, valuemin/max/now
- max scales the fill
- value updates fill and aria-valuenow
- clamping
- indeterminate: no valuenow, animated, static under reduced motion
- aria-label and aria-labelledby name the bar
- one-time missing-name warning
- size, radius, colors from tokens
- clearing label removes its aria-label; empty value is indeterminate, not 0
- forced colors: fill is Highlight, track outlined
- axe clean (five stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: progressbar.
- Accessible name: label prop, else aria-label or aria-labelledby on the host. The host carries the role, so aria-labelledby resolves in the page..
- ARIA: host: role=progressbar with aria-valuemin=0, aria-valuemax=max and aria-valuenow=value.
- ARIA: indeterminate: aria-valuenow is omitted, as the pattern requires.
- ARIA: aria-label comes from label unless the author already set aria-label.
- ARIA: console warning, once per element (in every build), when there is no accessible name.
- ARIA: the indicator animation stops under prefers-reduced-motion.
- ARIA: clearing label removes the aria-label it set and restores an author aria-label.
- ARIA: forced colors: the track gets a CanvasText outline and the fill is drawn in Highlight (backgrounds would otherwise both become Canvas).
- WCAG references: 1.1.1, 1.4.11, 2.3.3, 4.1.2.

## Risks and known drift

- indeterminate: the visual reference has no indeterminate state; the reference implementation's progress bar is determinate only
- fill motion: the reference animates a translateX; width is used so the fill measures directly

## Open questions

- Q1 (answered): Where does the progressbar role live? Answer/recommendation: On the host, set in willUpdate, so aria-labelledby from the page resolves and the host-role approach is kept..
- Q2 (answered): Is there a visible label or percentage? Answer/recommendation: No: the bar is the visual; label is the accessible name only. Compose text around it..
- Q3 (answered): Indeterminate look? Answer/recommendation: A segment sliding along the track, motion-token duration, static under reduced motion..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
