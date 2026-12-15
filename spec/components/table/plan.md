---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:38a039282274c9ccbbf9aafa2c16dd4078b02cb42a9c6e2f2730bf8e4b6b1b2f
approved-plan: sha256:6baf02923044db8269a8429c05a078da2e0d5a41fd4c77c8d192595b16f459d6
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:56bf4327c121133cfc7decb7ac9af6c9191be218b331959f5a1b777b4656a4bd
confirmed-by: Davecelot
---

# Plan: Table (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-table` according to `spec/components/table/contract.json`: Rows and columns of data. Custom elements take ARIA table roles and CSS table display, so the markup stays flexible and the semantics stay those of a table.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/table/contract.json` |
| 2 | `src/components/table/Table.ts` |
| 3 | `src/components/table/TableHeader.ts` |
| 4 | `src/components/table/TableBody.ts` |
| 5 | `src/components/table/TableFooter.ts` |
| 6 | `src/components/table/TableRow.ts` |
| 7 | `src/components/table/TableHead.ts` |
| 8 | `src/components/table/TableCell.ts` |
| 9 | `src/components/table/TableCaption.ts` |
| 10 | `src/components/table/Table.scss` |
| 11 | `src/components/table/Table.styles.ts` |
| 12 | `src/components/table/Table.stories.ts` |
| 13 | `src/components/table/index.ts` |
| 14 | `playwright/tests/table/table.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/table/table.behavior.spec.ts`.

- table, rowgroup, row, columnheader, cell roles
- caption and aria-label name the table
- CSS table display on every host, columns aligned
- head height and cell padding from tokens
- row borders, last body row, footer border and fill
- row hover fill
- selected row fill and aria-selected
- caption below the table in the muted color
- author role kept on civic-table; head role override (rowheader)
- axe clean (three stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: table.
- Accessible name: A civic-table-caption child, else aria-label or aria-labelledby on civic-table..
- ARIA: civic-table: role=table; header, body and footer: role=rowgroup; row: role=row; head: role=columnheader; cell: role=cell; caption: role=caption.
- ARIA: roles are set on the hosts before the first render; they resolve across shadow roots because the accessibility tree follows the flat tree.
- ARIA: the caption names the table through ElementInternals ariaLabelledByElements (same tree scope as the table, so it resolves); where unsupported, the caption text is copied into aria-label; an aria-label or aria-labelledby set by the author wins.
- ARIA: a selected row has aria-selected=true.
- ARIA: an author role attribute is kept on civic-table and can override a head or cell role (for example rowheader); the component sets a role only where the author set none.
- WCAG references: 1.3.1, 1.4.3, 4.1.2.

## Risks and known drift

- horizontal scroll: the visual reference wraps the table in an overflow container; a display: table host cannot be one
- hover and footer fill: same as the reference; light muted is neutral-50 (SB-0004) so the fill is faint
- colspan: custom elements have no colspan or rowspan; use empty cells
- selected row indicator: the visual reference marks a selected row with a muted fill only (about 1.04:1); the row also gets a 3:1 input-colored outline at table.border-width (WCAG 1.4.11, 1.4.1)

## Open questions

- Q1 (answered): How are table semantics kept with custom elements? Answer/recommendation: ARIA roles on the hosts and CSS table display, 's table; the flat accessibility tree makes the roles resolve across shadow roots..
- Q2 (answered): How is the table named without ID references? Answer/recommendation: role=caption on civic-table-caption plus ariaLabelledByElements on civic-table (both in the light DOM tree scope); aria-label copy as fallback..
- Q3 (answered): Does the table scroll horizontally? Answer/recommendation: No: a host with display: table cannot be a scroll container. Wrap wide tables in civic-scroll-area..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
