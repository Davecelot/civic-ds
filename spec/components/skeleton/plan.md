---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:a35c7656d5f514dd8ef6ac96d4be132d419a2033ecb0db1fa56c45e0a7440283
approved-plan: sha256:ad4684037d4403cd15a87770a3e7c438478fd90eaf3ba592160c7abc7f8e8c59
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:f1c51866dae879ae75298188ab35ed2a425c9184dc05b4176442c0aa4d358654
confirmed-by: Davecelot
---

# Plan: Skeleton (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-skeleton` according to `spec/components/skeleton/contract.json`: A pulsing placeholder block that holds the space of content that is still loading.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/skeleton/contract.json` |
| 2 | `src/components/skeleton/Skeleton.ts` |
| 3 | `src/components/skeleton/Skeleton.scss` |
| 4 | `src/components/skeleton/Skeleton.styles.ts` |
| 5 | `src/components/skeleton/Skeleton.stories.ts` |
| 6 | `src/components/skeleton/index.ts` |
| 7 | `playwright/tests/skeleton/skeleton.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/skeleton/skeleton.behavior.spec.ts`.

- aria-hidden from connection, out of the accessibility tree
- sized by the author's CSS
- fill and radius from tokens; radius overridable
- pulse at twice the loop duration; off with reduced motion
- not focusable; axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none: hidden from assistive technology (aria-hidden).
- Accessible name: None. The loading state is announced by the author on the container (aria-busy, or a visible or live status)..
- ARIA: aria-hidden="true" on the host, set before the first render.
- ARIA: not focusable.
- ARIA: the container of skeletons should carry aria-busy="true" while loading, or the page should announce loading in a status region.
- WCAG references: 1.4.3, 2.2.2, 2.3.3, 4.1.3.

## Risks and known drift

- reduced motion: the visual reference keeps pulsing
- pulse easing: the visual reference uses a slightly different curve (0.4, 0, 0.6, 1)

## Open questions

- Q1 (answered): Pulse under prefers-reduced-motion? Answer/recommendation: Static block under reduced motion..
- Q2 (answered): Sizing API? Answer/recommendation: No size props; sized by CSS..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
