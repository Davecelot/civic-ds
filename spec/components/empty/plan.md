---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:90e4b01a505015aed99923faf7772817f7b89f37706195ef23ee406e025786e9
approved-plan: sha256:975ad8f848477c9ac96c70436fcc07e6feaf962e11b1eeee803b4c191c7fd066
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:3825d7a27ca9185269b46ccca0219482158ae3bce78c389b4601feb91b9a0f86
confirmed-by: Davecelot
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

## Amendment 2026-12-07 (SB-0137 illustration composition)

Status: **proposed; needs the owner's approval** (`sketchbook approve empty --by <name>`). Basis: SB-0137 point 1 (levels L0–L3, one level per surface) and point 2 (illustration language); SB-0138 (`civic-illustration`); the empty-state recommendation in `evidence/research/personality-patterns-benchmark.md` section 1. No change to `contract.json`: `civic-empty-media` with `variant="primary"` already takes any media with no box, so the illustration is composition, documented in `contract.md` section 10.

### Scope
Document and demonstrate `civic-illustration` inside `civic-empty-media`:
- L2 spot, `size="small"` (160px): `spot/first-use` (first use of a region), `spot/no-results` (no results filling a region), `spot/success` (task complete; heather only here), `spot/error-offline` (a region that cannot load, always beside an Alert).
- L1 pictogram, `size="medium"` (64px), for in-page or panel empty states tied to a service (`pictogram/permit` and the other seven).
- L0 text only in tables, cards, tiles, dashboards and frequent filter results.
- Decorative art (`label` unset); one level per surface; never in `variant="icon"`.

### Files (in order)
1. `spec/components/empty/contract.md` (this amendment: composition table, do/don't)
2. `src/components/empty/Empty.stories.ts` (stories: first use with spot, no results with spot, panel with pictogram, text-only in a card; dark and RTL)
3. `playwright/tests/empty/empty.behavior.spec.ts` (only if the existing "axe clean (all stories)" loop does not pick the new stories up)

No new tokens, props or elements. If the owner wants the guidance in `aiHints` (a use case per level), that is a later editorial change to `contract.json`.

### Test plan
- the existing spec stays green; axe clean on every new story (art `aria-hidden`, no `role=img`)
- primary media has no box around the illustration; the illustration keeps its own size (160px spot, 64px pictogram), 8px above the title
- dark mode: art ink and strong fill readable on the page background (the illustration contrast pairs are defined against `illustration.surface`, so check the page background too)
- `dir="rtl"`: only `data-flip-rtl` assets mirror

### Risks
- The illustration contrast pairs are measured on `illustration.surface`; Empty paints no ground, so the art sits on `background`. Verify in both modes; if a pair fails, the consumer wraps the Empty or a later change gives the media a ground.
- Stories must import `civic-illustration`, which lazy-loads assets; visual snapshots wait for the asset (Illustration `loading` state).

### Open questions
None: composition only, within the approved API and SB-0137.
