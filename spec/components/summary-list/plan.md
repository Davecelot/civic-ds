---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:7475de7590e4101c91f816fdc3b5de58ca566ebb587eb2c5f65c7ef3eeb49c20
approved-plan: sha256:42212006045c3b8239a1ac4fefe5a849952077517422caa48259ea0b27081b72
carried-by: triage
carried-reason: Lifecycle decision SB-0209 cited by migrate; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:98e878e80dcc7895d6d242b012c39a6e57db3632d51004385768aebd2cd8d7bb
confirmed-by: Davecelot
---

# Plan: Summary List (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first).

## Scope

Build `civic-summary-list`, `civic-summary-list-row` and `civic-summary-list-group` as Lit Web Components per `contract.json`: a check-your-answers list with question/answer/action rows, grouped rows, list (not table) semantics, the change-action naming recipe built on `civic-button`, tokenized styling and RTL support. Out of scope: building the change link inside the component (slot + recipe), destructive action styling, table or grid semantics.

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | `playwright/tests/summary-list/summary-list.behavior.spec.ts` (written first, must fail) |
| 2 | `src/components/summary-list/SummaryList.scss` -> `SummaryList.styles.ts` (generated) |
| 3 | `src/components/summary-list/SummaryList.ts`, `SummaryListRow.ts`, `SummaryListGroup.ts` |
| 4 | `src/components/summary-list/index.ts` |
| 5 | `src/components/summary-list/SummaryList.stories.ts` |

## Test plan (test-first)

Behavior spec `playwright/tests/summary-list/summary-list.behavior.spec.ts`:

1. Structure: host role=list named by `label`; rows role=listitem reading question then answer.
2. Action naming: a `civic-button variant="link" href` in the action slot gets the accessible name "Change <question>" from the row; an action with its own explicit label keeps it.
3. Unanswered row: shows the fallback text, not an empty region.
4. Groups: a group draws its heading and holds its rows inside the same list semantics.
5. Keyboard: only actions are focusable; Tab order natural; link follows href (native behavior via Button).
6. RTL and long strings: `dir=rtl` reorders question/answer per the layout rule; long labels and unbroken URLs wrap without horizontal scrolling.
7. Tokens: no literal colors in CSS; contrast pairs from `accessibility.contrast` hold (check T4 / contrast checks).
8. axe clean on default, grouped, unanswered, long-string, RTL and no-action stories.

## Accessibility deviations from the references

- No table semantics where the prior art draws a two-column table-like layout: deliberate (Q1), listed as an accessibility choice rather than a drift.
- Group heading level through ElementInternals is a proposal (Q3); needs the person's confirmation at review.
- Change actions rely on the consumer slotted control; the component only guarantees the naming recipe (Q2). If a consumer puts an unnamed "Change" link outside the recipe, the component logs a development-time console warning (to be decided at implementation).

## Open questions (recommendation first)

- Q1 list vs definition-list semantics — recommendation: list.
- Q2 change action ownership — recommendation: slot + recipe using `civic-button`.
- Q3 group heading level — recommendation: level 3 via ElementInternals.
- Q4 destructive "Remove" actions — recommendation: allowed in the slot, same naming recipe.
- Q5 relation to civic-table — recommendation: none; keep separate.
