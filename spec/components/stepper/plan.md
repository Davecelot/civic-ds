---
stage: review
next: Review behavior, accessibility and parity before moving the status on.
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:95a4e05962de4764477abba32f99050710bdc295564de24d3ca0de97f2dfc0c9
approved-plan: sha256:8138e27a7823f2dffc0ad99f9dfb8c476f7d8f02adb11475f8633783ad9ffe1e
carried-by: triage
carried-reason: Resolve implementation ambiguities and pin beta wording without changing scope
carried-on: 2026-12-05
carried-diff: sha256:1ff88ab7e830d149a88a804e20975814fe8867dd6933a946ee3df9fe5f70ab30
confirmed-by: die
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
