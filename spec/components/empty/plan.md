---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:019b0373b35f21031e6c33ac0194c5005fd3ab661b5d4a333b2fb1f123fcc0f7
approved-plan: sha256:6fba2a010548af43ed050deb6050c4592c731f77c74d952a8d0b9e3e1fcd613c
---

# Plan: Empty (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-empty` according to `spec/components/empty/contract.json`: A placeholder for a view with nothing to show yet: optional media, title, description and actions (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/empty/contract.json` |
| 2 | `src/components/empty/Empty.ts` |
| 3 | `src/components/empty/EmptyHeader.ts` |
| 4 | `src/components/empty/EmptyMedia.ts` |
| 5 | `src/components/empty/EmptyTitle.ts` |
| 6 | `src/components/empty/EmptyDescription.ts` |
| 7 | `src/components/empty/EmptyContent.ts` |
| 8 | `src/components/empty/Empty.scss` |
| 9 | `src/components/empty/Empty.styles.ts` |
| 10 | `src/components/empty/Empty.stories.ts` |
| 11 | `src/components/empty/index.ts` |
| 12 | `playwright/tests/empty/empty.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/empty/empty.behavior.spec.ts`.

- all six elements registered
- centered column, gap, padding 24px / 48px from 768px, radius
- balanced text
- header and content max 48ch, centered, gaps
- icon media: 40px muted rounded square, 24px svg
- primary media has no box; variant reflects and updates
- title and description typography and colors in light and dark
- description links underlined, primary on hover
- no roles or ARIA
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none (generic container).
- Accessible name: None. The title is a visual heading; use a real heading element inside civic-empty-title when it belongs in the document outline..
- ARIA: no roles or ARIA on any element.
- ARIA: decorative media is marked aria-hidden by the author.
- ARIA: description links are underlined, so they do not rely on color (WCAG 1.4.1).
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 1.4.10.

## Risks and known drift

- description line-height: the reference implementation uses text-sm/relaxed (1.625)
- title tracking: the reference implementation uses tracking-tight; no letter-spacing token exists
- max width: reference uses max-w-sm (24rem); the size scale has no measure token, so the measure is set in characters
- border: the reference implementation docs add border-dashed plus a border class on the root

## Open questions

- Q1 (answered): Border on the root (the docs use border-dashed with a border class)? Answer/recommendation: No built-in border..
- Q2 (answered): Responsive padding (md:p-12) without Tailwind breakpoints? Answer/recommendation: Media query at 48em (768px)..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
