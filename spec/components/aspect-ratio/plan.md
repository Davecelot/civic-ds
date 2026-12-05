---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:ce14d2bdd3d248e54e143bc47b52fb845720e32eee4069a4bd87a142cb739553
approved-plan: sha256:17464d93405f44878b00667199dfb2fb867469c40a868bd781830f74a3c41e73
---

# Plan: AspectRatio (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-aspect-ratio` according to `spec/components/aspect-ratio/contract.json`: A box that keeps a fixed width-to-height ratio for the media or content placed inside it.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/aspect-ratio/contract.json` |
| 2 | `src/components/aspect-ratio/AspectRatio.ts` |
| 3 | `src/components/aspect-ratio/AspectRatio.scss` |
| 4 | `src/components/aspect-ratio/AspectRatio.styles.ts` |
| 5 | `src/components/aspect-ratio/AspectRatio.stories.ts` |
| 6 | `src/components/aspect-ratio/index.ts` |
| 7 | `playwright/tests/aspect-ratio/aspect-ratio.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/aspect-ratio/aspect-ratio.behavior.spec.ts`.

- square by default; numeric, fraction and changing ratio
- invalid ratios fall back to 1
- slotted child fills the box; tall content does not stretch it
- no role or focus stop; child keeps its name; axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none: the box adds no semantics.
- Accessible name: None. The slotted content is named as usual (alt text on an img, title on an iframe)..
- ARIA: adds no role, no ARIA and no focus stop.
- ARIA: the slotted content keeps its own semantics and accessible name.
- WCAG references: 1.1.1, 1.4.4, 1.4.10.

## Risks and known drift

- ratio syntax: the visual reference takes a number only

## Open questions

- Q1 (answered): How is the ratio written? Answer/recommendation: Number or a/b fraction in the ratio attribute..
- Q2 (answered): Crop or contain the child? Answer/recommendation: The author sets object-fit on the child..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
