---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:d5ea9615eab54ad9e2e6ece2aaf821143a1afd1042161bcaea20b1b0684442a3
approved-plan: sha256:95905ac3118142cb10e33a62f7e72a7cd85a8abd57f3f58e30712fa29d5c4e71
---

# Plan: Direction (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-direction` according to `spec/components/direction/contract.json`: Sets the reading direction, left-to-right or right-to-left, for everything inside it. Components that depend on direction follow it with no extra wiring.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/direction/contract.json` |
| 2 | `src/components/direction/Direction.ts` |
| 3 | `src/components/direction/Direction.scss` |
| 4 | `src/components/direction/Direction.styles.ts` |
| 5 | `src/components/direction/Direction.stories.ts` |
| 6 | `src/components/direction/index.ts` |
| 7 | `playwright/tests/direction/direction.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/direction/direction.behavior.spec.ts`.

- dir reflects and sets subtree direction
- live change
- nested override
- display: contents
- civic-tabs roving focus reverses under rtl and flips back (also story starting in rtl)
- tabs lay out from the right
- pagination chevrons mirror only in rtl
- axe clean (three stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none (generic wrapper).
- Accessible name: Not applicable..
- ARIA: the dir attribute is the platform's mechanism, so assistive technology and bidi text handling use it directly.
- ARIA: components that need direction read it from the platform: :dir() in CSS, getComputedStyle(...).direction in the roving-focus controller (tabs arrows reverse in right-to-left).
- WCAG references: 1.3.2, 3.1.2.

## Risks and known drift

- mechanism: the visual reference provides a React context; no context is needed in Web Components

## Open questions

- Q1 (answered): Does civic-direction draw a box? Answer/recommendation: No: display: contents, so it can wrap anything without changing layout..
- Q2 (answered): How do other components learn the direction? Answer/recommendation: From the platform (:dir(), computed direction), never from a context, so components work without civic-direction too..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
