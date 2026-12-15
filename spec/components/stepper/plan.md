---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:d5f82ee684086c6f4a50e9832b26026b7c180933d14819827073c543e93020a8
approved-plan: sha256:8138e27a7823f2dffc0ad99f9dfb8c476f7d8f02adb11475f8633783ad9ffe1e
carried-by: triage
carried-reason: Lifecycle decision SB-0208 cited by migrate; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:fd62f1095df08c738cb25a50f93a92c988f53850ea31d617327259e04364ee3a
confirmed-by: Davecelot
---

# Plan: Stepper (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first).

## Scope

Build `civic-stepper` and `civic-stepper-step` as Lit Web Components per `contract.json`: a non-interactive journey progress list with completed/current/upcoming states, `aria-current="step"` on the current step, orientation and size variants, tokenized styling, RTL support. Out of scope: interactive steps (Q2), any progress-bar behavior (stays in `civic-progress`), animations beyond token durations.

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | `playwright/tests/stepper/stepper.behavior.spec.ts` (written first, must fail) |
| 2 | `src/components/stepper/Stepper.scss` -> `Stepper.styles.ts` (generated) |
| 3 | `src/components/stepper/Stepper.ts`, `StepperStep.ts` |
| 4 | `src/components/stepper/index.ts` |
| 5 | `src/components/stepper/Stepper.stories.ts` |

## Test plan (test-first)

Behavior spec `playwright/tests/stepper/stepper.behavior.spec.ts`:

1. Structure: host role=list, steps role=listitem; name from `label` / aria-label.
2. States: each `state` sets its indicator look; `state=current` adds `aria-current="step"`; completed shows the check icon (not color alone); last step has no connector.
3. Non-interactive: no tab stop on the host or steps; a slotted link inside a step stays focusable and keeps link semantics.
4. Announcement: changing the current step updates the live region text "Step N of M: label" (assert the region content; proposal per Q1).
5. Orientation/size: horizontal and vertical render; compact sizes bind the small tokens.
6. RTL: under `dir=rtl` the flow mirrors; long labels wrap without clipping.
7. Tokens: colors resolve through component tokens (no literal colors in CSS; check T4).
8. axe clean on default, vertical, compact, long-label, RTL and announcement stories.

## Accessibility deviations from the references

- The APG has no stepper pattern of its own; this follows its list guidance plus `aria-current="step"`. No APG keyboard pattern applies because the component is non-interactive (a deviation from wizard-style steppers that use roving focus — deliberate, per the brief).
- Proposal: polite live-region announcement of the current step (Q1). Marked `proposal`; needs the person's confirmation at review.

## Open questions (recommendation first)

- Q1 live-region announcement — recommendation: yes; needs confirmation.
- Q2 interactive steps — recommendation: keep non-interactive this slice.
- Q3 numbers vs icons in indicators — recommendation: numbers, check replaces number only when completed.
- Q4 relation to civic-progress — recommendation: separate components; no overlap.
