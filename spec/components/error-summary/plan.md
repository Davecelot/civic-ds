---
stage: implement
next: Green passes after the shared focus-ring change (SB-0137) but C5 cannot attribute it: the change is in src/styles/_a11y.scss, outside the hashed implementation files (docs/engine-issues.md). Move to review once the engine tracks shared styles or the component code next changes.
approved-by: owner
approved-on: 2026-12-07
approved-contract: sha256:b6fb55d44218a22aeb568eb3de7d676899164199603cdd9be219a44038625a5a
approved-plan: sha256:029fb0b8759f05a587b53592d0e41abe1b520d395444de1ff468d0f49203be95
---

# Plan: ErrorSummary (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first). Approval for this wave is recorded under SB-0011, not per-component.

## Scope

Build `civic-error-summary` as one Lit Web Component per `contract.json`: an `role=alert`, `tabindex=-1` block with a drawn heading, optional description and a shadow list slotting consumer `<li>` links. Tokenized styling, dev warning when heading or items are empty. Out of scope: building links (Q2), any focus forwarding between components (Q3), animations, form association, per-item slots, a second heading element (Q4).

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | `playwright/tests/error-summary/error-summary.behavior.spec.ts` (written first, must fail) |
| 2 | `src/components/error-summary/ErrorSummary.scss` -> `ErrorSummary.styles.ts` (generated) |
| 3 | `src/components/error-summary/ErrorSummary.ts`, `index.ts` |
| 4 | `src/components/error-summary/ErrorSummary.stories.ts` |

## Test plan (test-first)

Behavior spec `playwright/tests/error-summary/error-summary.behavior.spec.ts`:

1. Role: host has `role=alert` before first render; an authored role attribute wins; `tabindex="-1"` present and the host is not in the Tab order.
2. Programmatic focus: `host.focus()` focuses the host and the focus-visible ring tokens apply.
3. Name: accessible name comes from `heading`; `description` text joins the description only when set; empty description leaves no empty region.
4. List semantics: shadow list has `role=list`; slotted `<li>` items appear as list items in the accessibility tree in DOM order; links inside keep their own roles, names and hrefs.
5. Empty state: renders with no items (role present) and logs the dev warning once; adding items announces (assert region content exists; live announcement asserted as region text per the Stepper plan's approach).
6. Content rules: heading and description update from props; no duplicate-item logic in the component (duplicates are a usage concern, asserted in stories only).
7. Tokens: colors resolve through `--civic-error-summary-*` (no literal colors; check T4); RTL mirrors the flow under `dir=rtl`.
8. axe clean on default, empty, long-item-text, RTL and programmatic-focus stories.

## Accessibility deviations from the references

- GOV.UK's error summary moves focus to the summary link container itself after a failed submit; here the app owns that focus call and the component only guarantees `tabindex=-1` and the `role=alert` announcement (Q3). Same user outcome, no ID wiring across shadow roots (SB-0009).
- GOV.UK links are red/bold; the contract uses the `primary` link color with weight `label` for AA contrast on the card surface (logged in contrast entries, not drift until built).
- Heading level through ElementInternals is a proposal (Q1); needs confirmation at review.

## Open questions (recommendation first)

- Q1 heading level — recommendation: level 2 via ElementInternals; needs confirmation.
- Q2 slotted vs built links — recommendation: slotted only (SB-0009, SB-0006, SB-0115).
- Q3 built-in focus forwarding — recommendation: none; documented recipe; revisit with a real consumer.
- Q4 heading slot — recommendation: none this slice.
