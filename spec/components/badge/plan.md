---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:f805efc62e186771b84d6d0f53f0b9d436076d8dde08bfb59dd3788c16c2df99
approved-plan: sha256:03b3a7e7afe405f8a34734348d846cee3a5f0e715bbef9717482227fd15c6459
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:3b54451ab8af1ce556b5f35b1eba51b0dc7b2079d7a14d52d769ec9c8cd87a38
confirmed-by: Davecelot
---

# Plan: Badge (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-badge` according to `spec/components/badge/contract.json`: A small pill that labels or counts something, optionally a link.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/badge/contract.json` |
| 2 | `src/components/badge/Badge.ts` |
| 3 | `src/components/badge/Badge.scss` |
| 4 | `src/components/badge/Badge.styles.ts` |
| 5 | `src/components/badge/Badge.stories.ts` |
| 6 | `src/components/badge/index.ts` |
| 7 | `playwright/tests/badge/badge.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/badge/badge.behavior.spec.ts`.

- span by default, native link with href, swaps with href; name from text
- primary, secondary, destructive fill from tokens; tertiary border; ghost and link unfilled
- pill shape, size, padding, gap, 12px icon; all variants the same size
- link badge: hover, keyboard focus ring, 24px minimum height, Enter navigates, host focus delegates
- plain badge: no hover change, not focusable
- axe clean (default, variants, links, icon, count)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none for a plain badge (text); link for a badge with href.
- Native approach: span, or a when href is set.
- Accessible name: Its text content..
- Keyboard `Tab`: focuses a link badge.
- Keyboard `Enter`: follows the link.
- ARIA: a plain badge has no role and is not focusable.
- ARIA: with href the inner element is a native link and keeps link semantics.
- ARIA: meaning must be in the text: color alone (destructive, secondary) is not the only signal.
- ARIA: a badge that shows a changing count does not announce changes; use a status region for that.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 1.4.11, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- dark destructive background: the visual reference dims it to 60% in dark mode; that would break contrast with white text
- link badge height: the visual reference is about 22px high
- focus ring: the visual reference uses ring at 50% plus a border color (below 3:1)
- invalid style: the visual reference styles aria-invalid on a badge, which has no meaning here

## Open questions

- Q1 (answered): Include ghost and link variants? Answer/recommendation: Six variants: primary, secondary, destructive, tertiary, ghost, link..
- Q2 (answered): href option? Answer/recommendation: href renders a native link; link badge min height 24px..
- Q3 (answered): Dark-mode destructive background? Answer/recommendation: Not reproduced; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
