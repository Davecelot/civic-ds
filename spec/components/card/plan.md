---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:793d14181227b90b92bc40fb0ea632b94a4825be93bb227ad6c8dd721c964bf1
approved-plan: sha256:19d624e1e10622cb46f0b9fc466780b1a1a770641e88106926d0bdfb0a12b424
---

# Plan: Card (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-card` according to `spec/components/card/contract.json`: A surface that groups related content and actions: header, title, description, action, content and footer (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/card/contract.json` |
| 2 | `src/components/card/Card.ts` |
| 3 | `src/components/card/CardHeader.ts` |
| 4 | `src/components/card/CardTitle.ts` |
| 5 | `src/components/card/CardDescription.ts` |
| 6 | `src/components/card/CardAction.ts` |
| 7 | `src/components/card/CardContent.ts` |
| 8 | `src/components/card/CardFooter.ts` |
| 9 | `src/components/card/Card.scss` |
| 10 | `src/components/card/Card.styles.ts` |
| 11 | `src/components/card/Card.stories.ts` |
| 12 | `src/components/card/index.ts` |
| 13 | `playwright/tests/card/card.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/card/card.behavior.spec.ts`.

- all seven elements registered
- border, radius, padding, gap from tokens
- size small tightens padding, gap and part inset; parts outside a card use the default inset
- card colors in light and dark
- title and description typography
- data-has-action set and cleared with slotchange; action at the end spanning both rows
- no roles or ARIA on any part
- content in reading order
- axe clean (default, with action, small, content only)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none (generic container).
- Accessible name: None. Card has no role, so it is not a landmark or a named region; the title is a visual heading. For a heading in the document outline, put a real heading element inside civic-card-title..
- ARIA: no roles or ARIA on any card element: content keeps its own semantics.
- ARIA: civic-card-header sets data-has-action (presentation only).
- WCAG references: 1.3.1, 1.4.3, 1.4.10.

## Risks and known drift

- header and footer borders: the reference implementation adds padding with [.border-b] and [.border-t] class hooks
- part inset: the reference implementation hard-codes px-6 on each part and relies on size variants reaching them through group selectors

## Open questions

- Q1 (answered): How does the header know it has an action, without sibling selectors across shadow roots? Answer/recommendation: Host attribute from slotchange (data-has-action)..
- Q2 (answered): Optional header and footer borders? Answer/recommendation: Out of scope for v1..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
