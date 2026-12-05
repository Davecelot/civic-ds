---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:8f5b033740b09faaef43492d86754583c7ab846739880ade6e20753a695c2a15
approved-plan: sha256:1bd283ec2afb6d2294ba0e612caa94f45f26141fc8d9b8803f19ac70e32be135
---

# Plan: Separator (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-separator` according to `spec/components/separator/contract.json`: A thin line that separates content, horizontal or vertical, decorative or announced as a separator.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/separator/contract.json` |
| 2 | `src/components/separator/Separator.ts` |
| 3 | `src/components/separator/Separator.scss` |
| 4 | `src/components/separator/Separator.styles.ts` |
| 5 | `src/components/separator/Separator.stories.ts` |
| 6 | `src/components/separator/index.ts` |
| 7 | `playwright/tests/separator/separator.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/separator/separator.behavior.spec.ts`.

- decorative by default: role none, absent from the accessibility tree
- decorative="false": role separator; aria-orientation only when vertical
- role correct from first render and follows the property
- horizontal 1px high full width; vertical 1px wide stretching a flex row
- color and thickness from tokens; not focusable; axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: separator when decorative is false; none when decorative.
- Accessible name: None: a separator is not named..
- ARIA: decorative (default): role="none" on the host, nothing exposed.
- ARIA: not decorative: role="separator" on the host; aria-orientation="vertical" only when vertical (horizontal is the implicit value).
- ARIA: semantics are set on the host before the first render (willUpdate).
- WCAG references: 1.3.1, 4.1.2.

## Risks and known drift

- decorative default: HTML attributes cannot default to true, so the string "false" is the off value (custom converter)

## Open questions

- Q1 (answered): Decorative by default? Answer/recommendation: Yes, default true; decorative="false" exposes the separator..
- Q2 (answered): No contrast pair for the line? Answer/recommendation: No contrast pair; documented..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
