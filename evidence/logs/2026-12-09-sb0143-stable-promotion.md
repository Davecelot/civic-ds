# SB-0143 stable-promotion attempt — 2026-12-09

## Product repository state

- Branch: `main`
- Head product commit: `85affad` (deployed banner alignment verification)
- Working state at record time: `spec/decisions/DECISIONS.md` carries the uncommitted SB-0143 decision text; `spec/registry.json` and all contract files unchanged from head.
- Engine: `@usesketchbook/cli` `0.12.1` locally; `0.12.2` newly published upstream.

## Decision

- SB-0143 (accepted by the owner): design-file realization is permanently out of scope for the life of the project; a component is `stable` when it is defined by code evidence only — human-approved contract and plan, test-first evidence, code matching the contract, documentation/stories/behavior tests, and current a11y and parity audit evidence plus screen-reader views.
- The decision is recorded in `spec/decisions/DECISIONS.md` (SB-0143, 2026-12-09). It supersedes SB-0129's `code-only` classification and its design-parity condition; SB-0129's test-first reconstruction rules, SB-0142's pre-1.0 npm warning, and the append-only decision rules remain unchanged.
- Watch out retained from the decision: any component found failing a gate check at promotion time stays at its current status with the gap recorded, not waved through.

## Trial promotion — Alert

Per the decision, promotion must run through the engine's gate per component, not by manual relabeling. A trial promotion of **Alert** (`spec/components/alert/contract.json` + `spec/registry.json` status `code-only` → `stable`) was run through `npm run check`.

Result — all gates passed except R1:

| Gate | Result |
| --- | --- |
| C1–C5 | pass |
| A1 | pass |
| Parity audit | present |
| a11y audit | present |
| R1 | **FAIL** |

- R1 failure, exactly:
  - `stable: design realization not complete`
  - `fix: Sync the design file.`
- O1 also flagged propagate.
- The edit was then reverted, and a full `npm run check` passed clean afterwards. `spec/registry.json` shows Alert back at `code-only` and `spec/components/alert/contract.json` reports `realizations.design.status: "not-started"` — consistent with the revert.

## Engine verification — the gate hard-codes design realization

- `@usesketchbook/cli` `0.12.1` (installed at `node_modules/@usesketchbook/cli/harness/checks/r1-registry.mjs`) and the newly published `0.12.2` (verified from the published tarball `https://registry.npmjs.org/@usesketchbook/cli/-/cli-0.12.2.tgz`, `package/harness/checks/r1-registry.mjs`) both contain, in the stable branch (`rank >= 4`):
  - `if (contract.realizations?.design?.status !== 'complete') fail('design realization not complete', 'Sync the design file.')`
- No engine version supports `stable` without design realization. This is exactly the contingency SB-0129 named: a newer engine must support code-only stable without Figma. Until upstream changes the gate, the promotion path blocked here is an upstream constraint, not a local evidence gap.

## Consequence

- Per SB-0143's Watch out, the 38 code-only components stay at `code-only` with the gap recorded — not waved through. No batch status edit was made.
- `beta` remains fully gate-backed by R1 today: R1's beta branch requires web files, a stories file, a behavior spec, and clean C3 parity for it — all 38 components satisfy it.
- Follow-up: the promotion is blocked on an engine change (a version whose stable gate does not require `realizations.design.status === 'complete'`). Record it upstream per the existing engine-issues channel and revisit after an engine release supports it; do not relabel statuses manually in the meantime.

## Records

- `spec/decisions/DECISIONS.md` — SB-0143 (uncommitted at record time)
- `spec/registry.json` — unchanged; Alert and the 38 remain `code-only`
- This file: `evidence/logs/2026-12-09-sb0143-stable-promotion.md`, indexed in `evidence/logs/INDEX.md`
