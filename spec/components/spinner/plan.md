---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:2b29cb4273d957147cd558ea46973c6bc8f439b931075b185e7c25e73806a155
approved-plan: sha256:f82d5405681c2c2b146400090e10d2cf986878f19fb1e185564529e8e28bae21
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
