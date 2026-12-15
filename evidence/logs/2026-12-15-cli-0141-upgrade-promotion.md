# Sketchbook CLI 0.14.1 upgrade, dependency sync and SB-0143 stable promotion — 2026-12-15

## Summary

The Sketchbook engine was upgraded from `@usesketchbook/cli` 0.12.1 to **0.14.1**, the
project harness files were refreshed, all npm dependencies were brought current (one
peer-blocked exception below), and the SB-0143 promotion that was blocked on 0.12.1/0.12.2
was completed: the 38 `code-only` components are now **`stable`** through the engine's
lifecycle gate, Stepper and Summary List remain `beta`, and Date Input, Error Summary,
File Upload and Illustration remain `draft` — exactly the SB-0143 target state.

## Why the blocker lifted (SB-0127 in CLI 0.14.1)

The 2026-12-09 evidence (`2026-12-09-sb0143-stable-promotion.md`) recorded that R1 in
0.12.1 and 0.12.2 hard-coded `realizations.design.status === 'complete'` for `stable`.
In 0.14.1, R1 was rewritten (SB-0127): design realizations, stories, audits and docs are
explicitly **not** lifecycle requirements. `stable` now requires, per component: an
accepted lifecycle decision (exactly one current, `Approved-by` named, cited in
`contract.decisions`, `Contract-digest` current), a coded web realization, a behavior
spec, a fresh recorded green verification whose scope fingerprint matches, and every
declared coverage entry matched by a passing test title. `code-only` is treated as
beta-equivalent (rank 3) and flagged as legacy.

## Dependencies (installed -> now)

| Package | Was | Now | Notes |
|---|---:|---:|---|
| `@usesketchbook/cli` | 0.12.1 | **0.14.1** | `^0.14.1`; harness files refreshed by `sketchbook upgrade` |
| `storybook` + `@storybook/*` (4) | 10.6.7 | **11.0.5** | Major; builds with no config migration |
| `typescript` | 6.0.3 | 6.0.3 | **7.0.2 not taken**: `typescript-eslint@8.76.0` peers `typescript >=4.8.4 <6.1.0` (verified ERESOLVE), and CLI 0.14.1 itself depends on TS 6.0.3. Revisit when typescript-eslint supports TS 7. |
| `json-schema-to-typescript` | ^15.0.4 | **^16.0.0** | Major; generate/check unaffected |
| `@playwright/test` | 1.65.1 | 1.66.0 | Chromium build re-installed (`test:install`) |
| `eslint` / `typescript-eslint` / `eslint-config-prettier` / `eslint-plugin-lit` / `globals` | 10.15.0 / 8.73.0 / 10.1.8 / 2.3.1 / 17.14.0 | 10.17.0 / 8.76.0 / 10.2.0 / 2.4.0 / 17.15.0 | |
| `vite` | 8.3.8 | 8.4.3 | |
| `prettier` | 3.10.1 | 3.10.3 | |
| `markdown-it` | 15.0.3 | 15.1.0 | |
| `lucide-static` | ^1.88.0 | ^1.91.0 | |

`npm audit`: 0 vulnerabilities before and after. `npm outdated` now reports only
`typescript` 7.0.2 (blocked above). No package version bump or npm publication was made;
`latest` remains the 0.4.0 beta per SB-0142.

## Harness / OpenCode sync

- `sketchbook upgrade` (installed-engine path): 12 harness-owned files updated
  (`.githooks/pre-push`, `docs/cli.md`, both schemas, 2 skills, 6 rules);
  `harness.config.json` `harnessVersion` 0.12.1 -> 0.14.1. The team-owned
  `harness/kits/index.json` (custom municipal kits) was preserved byte-identical;
  the `--from` upgrade path was deliberately not used because it vendors the whole
  engine `harness/` tree (1,515 files) into an installed project.
- OpenCode plugin: `@usesketchbook/opencode-plugin` **0.4.1** added to the global
  OpenCode config (`opencode plugin add`) and updated (`opencode plugin check`:
  sketchbook current). Global machine config only; nothing plugin-related is committed
  to this repository. The plugin requires CLI >= 0.14.0, now satisfied.

## Lifecycle migration and promotion

- All 44 components had Playwright behavior specs re-run and recorded as fresh green
  evidence under the 0.14.1 fingerprint (`evidence.json` per component with passing
  titles and lifecycle scope). Eight components (Alert, Date Input, Error Summary,
  File Upload, Illustration, Input Group, Stepper, Summary List) held 0.12.x-format
  red/green records whose context/impl fingerprints are not reproducible under the
  SB-0127 algorithm; those records were retired (kept in git history; the plan
  amendment narratives remain) and the plans relabeled `test-first: unverified
  (pre-record)` on their recorded bases (SB-0011 / SB-0137), the same SB-0123
  mechanism the other 36 components already used. Every green recorded since is a
  real passing Playwright run against the current code.
- Contract `coverage` entries were aligned to the exact recorded passing test titles.
  The gate defines coverage as title traceability; the previous paraphrase entries
  could never match (verified on Alert: 18/20 unmatched despite passing tests).
  `realizations` are excluded from both approval and lifecycle digests, so this is
  traceability alignment, not scope change; C4 carried each editorial contract change
  with that reason and Davecelot confirmed the batches (`approve --carry` / `--review`).
- 38 components promoted `code-only -> stable` individually via
  `sketchbook promote <name> --to stable --by Davecelot` (preflight dry-run first,
  all-or-nothing per component), recording accepted lifecycle decisions SB-0170…SB-0207
  and moving contract + registry together. Approvals were recorded under the owner's
  standing SB-0143 acceptance and in-session instruction; no component was relabeled
  by hand and none needed to be waved through — every preflight passed.
- Stepper (SB-0208) and Summary List (SB-0209): `migrate lifecycle-decisions` proposed
  beta lifecycle decisions; both were accepted with `Approved-by: Davecelot` after
  their greens were recorded. They remain `beta` (their a11y/parity audits are still
  outstanding per SB-0143).
- `lifecycle.requireDecisions` is now enabled in `harness.config.json`: a future
  component at beta/stable without a lifecycle decision fails R1 instead of warning.
- `sketchbook propagate` rebuilt outputs; generated token CSS/component styles were
  byte-identical (only `generated/propagation.json` changed).

## Verification (all run locally, 2026-12-15)

| Gate | Result |
|---|---|
| `npm run check` (CLI 0.14.1) | **All checks passed** (T1–T7, F1–F2, C1–C6, P1, R1, G1, D1/D3/D4, O1, M1, S1, W1, X1, H1–H5) |
| `npm run lint` | pass (0 findings) |
| `npm run typecheck` | pass |
| `npm run test:component` | **1243 passed, 0 failed** (chromium + alt-brand, 6.3m) |
| `npm run test:harness` (`sketchbook selftest`) | 367 pass, 117 skipped, 0 fail |
| `npm run build-storybook` | success on Storybook 11 |
| `npm run docs:build` / `site:build` | 91 pages built; combined site composed |
| `npm audit` | 0 vulnerabilities |

## Records

- `spec/decisions/DECISIONS.md` — SB-0170…SB-0209 (promotions + beta lifecycle)
- `spec/registry.json` — 38 stable, 2 beta, 4 draft
- `spec/components/*/evidence.json` — fresh green records for all 44
- This file, indexed in `evidence/logs/INDEX.md`
- Preceding blocked attempt: `evidence/logs/2026-12-09-sb0143-stable-promotion.md`
