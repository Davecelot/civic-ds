---
component: SummaryList
status: beta
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-05
source: check-your-answers form pattern (GOV.UK summary list as prior art), WCAG 2.4.4 link purpose, SB-0007 architecture
---

# Summary List

> A check-your-answers list: rows that pair a question with the answer given and an optional change action. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Show a person what they entered in a form or service before they submit (or afterwards, as a confirmation), with a way to go back and change an answer. It is a reading structure, not a data table: no table or grid semantics, deliberately (Q1).

## 2. Anatomy
`civic-summary-list` (host, role=list, named by `label`) holds `civic-summary-list-row` elements, optionally grouped by `civic-summary-list-group`. A row is a `listitem` with a drawn `question`, an `answer` slot (the content region) and an optional `action` slot. A group draws a heading `label` and holds rows.

## 3. Props / API
Host:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | text | "" | accessible name only; or aria-label / aria-labelledby on the host |

`civic-summary-list-row`:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `question` | text | "" | drawn question; also builds the change action's accessible name |

`civic-summary-list-group`:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | text | "" | group title, drawn as a heading |

Content: `slot=answer` (the answer, rich content allowed); `slot=action` (one link or button).

## 4. Variant matrix
None. Rows are uniform; groups are a structure, not a variant.

## 5. Roles and color
Questions and answers in `color.foreground`; the unanswered fallback and group structure keep 4.5:1 against `color.background`; the change action uses `color.primary` (link); row dividers are `color.border`. No hard-coded colors.

## 6. States
None: the component hosts content and actions; hover and focus belong to the action control (Button link), not to the row.

## 7. Dimensions and layout
Each row reads question then answer; on narrow screens (and under RTL, `:dir(rtl)`) the answer wraps below the question. A divider separates rows; groups add top spacing before their heading. Long questions, answers and URLs wrap everywhere.

## 8. Typography
Body family and size; questions in label weight; group headings use the heading-3 size and weight. All from tokens.

## 9. Accessibility
- Host role=list, rows role=listitem, each row read as question then answer. The row's question names the row, so a screen-reader user can navigate the list by items.
- Change actions keep their native link/button semantics. The recipe: `civic-button variant="link" href=...` in the action slot; when the consumer leaves the label as "Change", the row supplies the accessible name "Change <question>" (WCAG 2.4.4; Q2).
- An unanswered row shows the explicit fallback text "Not answered" in the muted token, never an empty region.
- Group labels are headings (level through ElementInternals; proposal, Q3).
- No table or grid roles (Q1). Keyboard: only the actions are focusable; the component adds no key handling.

## 10. Usage
### Composition
One row per question. Group by topic when the review is long. Keep the action to one link per row.
### Do / Don't
- Do give every action a question-prefixed name (the recipe does it). Do not use it as a data table — that is `civic-table`.

## Realizations
### Web
Complete. Files: `src/components/summary-list/SummaryList.ts`, `SummaryListRow.ts`, `SummaryListGroup.ts`, `SummaryList.scss`, `SummaryList.styles.ts` (generated), `SummaryList.stories.ts`, `index.ts`. Parts: `root`, `row`, `question`, `answer`, `action`, `group`, `label`. Slots: `answer`, `action`. Spec: `playwright/tests/summary-list/summary-list.behavior.spec.ts`.
### Figma
Historical partial realization: one variant was drawn and read back. Design-file realization is out of scope (SB-0143); this record is not a current output claim.

## Open questions
Q1 list semantics, Q2 change action ownership, Q3 group heading level, Q4 destructive actions, Q5 relation to civic-table — see contract.json.
