# Coded-output recovery audit — 5 December 2026

## Scope decision

- Decision recorded in the product log as **SB-0129 — Defer Figma and release coded outputs first**.
- Public output target for this recovery: full documentation site plus Storybook.
- Active Figma integration is being removed; token-parity evidence remains historical and reusable.
- No claim is made that Figma component realization is an active product output.

## Baseline before recovery

- Sketchbook version: 0.12.0.
- Registry: 40 components. 38 previously marked `stable`, 2 marked `beta` (Stepper, Summary List).
- `npm run check -- --json` failed C4 and C5 with 38 missing plan records, R1 with 38 `stable` components lacking complete design realization, and O1 with stale propagated outputs.
- One allowed T5 warning existed in `src/components/table/Table.scss:69` (`outline-offset: -3px`), covered by an allow-literal comment.
- Lint passed and all three TypeScript configurations passed before this recovery.
- Historical Figma token verification recorded 33,456 comparisons with zero mismatches before the scope change.

## Recovery decisions

- The 38 unsupported `stable` entries are relabeled `code-only` in `spec/registry.json` and their contracts. The full list is:

  accordion, alert, aspect-ratio, avatar, badge, breadcrumb, button, button-group, card, checkbox, collapsible, direction, empty, field, input, input-group, item, kbd, label, native-select, pagination, progress, radio-group, scroll-area, separator, skeleton, slider, spinner, switch, table, tabs, textarea, toggle, toggle-group, typography, sidebar, dialog, command

- Stepper and Summary List remain `beta` to preserve their hash-pinned approvals.
- Missing historical plans for the 38 code-only components are being reconstructed retrospectively.
- They will be approved through Sketchbook's supported `approve --backfill` path with basis **SB-0011**.
- The resulting records explicitly state `test-first: unverified (pre-record)`.
- Existing Playwright suites may be run as current verification, but are not presented as original test-first history.

## Figma cleanup decisions

- `sketchbook swap design none` was used rather than hand-editing the adapter state.
- Active Figma scripts, generated design-sync records, and design-doc synchronization artifacts are removed after this evidence record.
- The `.opencode` Figma MCP configuration is removed.
- Historical component realization facts may remain in contract prose, but no active Figma output is claimed.
- License attribution for original docs/design assets remains CC BY 4.0; this decision does not erase possible future design work.
