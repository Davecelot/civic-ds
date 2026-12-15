---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:1af0e739e4cb7c8b146ddcf7c51733e1375582c2685a05ba46bfb38cafd857b4
approved-plan: sha256:14d6da42423f4266547eb9055d7cbee6f2e2a2a02940b2506c5b4470e8d29e1a
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:3087c0cfd3cc77136199830b05cabd80831edea6158f6a1148199f65a97953e0
confirmed-by: Davecelot
---

# Plan: Typography (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-typography` according to `spec/components/typography/contract.json`: Styled text for headings, paragraphs, quotes, lists and inline emphasis, as one element with a kind that picks the native tag.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/typography/contract.json` |
| 2 | `src/components/typography/Typography.ts` |
| 3 | `src/components/typography/Typography.scss` |
| 4 | `src/components/typography/Typography.styles.ts` |
| 5 | `src/components/typography/Typography.stories.ts` |
| 6 | `src/components/typography/index.ts` |
| 7 | `playwright/tests/typography/typography.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/typography/typography.behavior.spec.ts`.

- native element per kind; h1-h4 are headings with levels
- default p, kind reflects and swaps the element
- size, line height and weight from component tokens per kind
- inline-code and small inline, others block; inline-code in a sentence
- inline-code mono on muted background; lead and muted foreground
- top margin only when not the first child
- h2 rule, blockquote bar and italic
- slotted li stay list items with disc markers
- not focusable; axe clean (kinds, article)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: Native role of the chosen element: heading (level 1-4) for h1-h4, paragraph for p, lead and muted, blockquote, list with listitem for list, code for inline-code, generic for large and small.
- Native approach: h1, h2, h3, h4, p, blockquote, ul, code, div, small.
- Accessible name: Content. Text elements are not named by an attribute..
- ARIA: kind picks real semantics: h1-h4 render native headings, so the document outline is kept.
- ARIA: list: slotted li elements stay list items of the inner ul (flattened tree).
- ARIA: the host adds no role; nothing is announced beyond the native element.
- WCAG references: 1.3.1, 1.4.3, 1.4.4, 1.4.12, 2.4.6.

## Risks and known drift

- inline-code: the reference implementation rounded (4px), padding 3.2px / 4.8px
- docs version: current the reference implementation docs describe the new Typeset system, not reproduced

## Open questions

- Q1 (answered): One element with a variant prop, or a family of elements (civic-typography-h1 ...)? Answer/recommendation: One element, civic-typography, with variant (12 values)..
- Q2 (answered): Heading level separate from look (a level prop)? Answer/recommendation: No level prop; h1-h4 render h1-h4..
- Q3 (answered): Which reference scale do the variants follow, given the visual reference's docs now describe a newer prose system? Answer/recommendation: Follow the classic scale; the newer Typeset system is not reproduced..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
