# Work log — coded-output recovery, 5 December 2026

## Product state

- Repository: `/Users/die/Desktop/civic-ds`
- Branch: `main`
- Key product commits:
  - `410a415` — Rebaseline Civic DS for coded outputs and defer Figma realization
  - `bbcf5b8` — Install the full Sketchbook and OpenCode harness for coded outputs
  - `d04e38c` — Add CI, contributor governance and fast push gates
  - `48fdfc8` — Enable issue-tracker workflow and public issue templates
  - `2b59993` — Resync beta contract realizations after coded-output rebaseline
  - `eaa1187` — Allow more time for cold Storybook test startup

## Scope decision

- Added product decision **SB-0129**: defer Figma and release coded outputs first.
- Used Sketchbook's supported `sketchbook swap design none`.
- Preserved historical Figma token parity and component-realization facts as evidence only.
- Created `governance/RELEASE-SCOPE-CODED-OUTPUTS.md` to supersede the earlier broad release scope for this milestone.

## Registry and lifecycle recovery

- Rebased 38 unsupported `stable` registry entries to Sketchbook's `code-only` status.
- Updated their JSON and Markdown contracts accordingly.
- Left Stepper and Summary List as `beta` to preserve their hash-pinned approvals.
- Updated `GOVERNANCE.md` with the `code-only` lifecycle definition and release gate.

## Plan and approval recovery

- Generated 38 retrospective plans from the existing contracts and implementations.
- The plans explicitly state that original test-first order was not recorded.
- Used Sketchbook's supported path:

  ```bash
  npx sketchbook approve --backfill --by die --basis SB-0011
  ```

- The resulting plans record `test-first: unverified (pre-record)`.
- No recreated run is presented as original test-first history.
- Removed a redundant untracked `spec/components/civic-spinner` symlink that caused the backfill preview to see a duplicate spinner plan.

## Figma cleanup

- Removed active generated design scripts and read-back records.
- Removed active design-doc synchronization artifacts.
- Removed `.figma-relay/` and the Figma relay scripts.
- Removed the Figma MCP entries from `.opencode/opencode.json`.
- Removed the unused Figma icon spec.
- Updated README, governance, contributing, changelog, and getting-started guidance.
- Kept historical evidence of the earlier verified token sync in this workspace.

## Documentation and lifecycle output

- Updated the docs-site home page to count `code-only` and `beta`, and made its Storybook link configurable through `STORYBOOK_URL`.
- Added visual styling and explanation for `code-only`.
- Updated pre-release notices without claiming a published stable API.
- Updated Releases and Governance pages to describe the coded-output scope.
- Removed active Figma output claims from the product documentation.
- `npm run docs:build` generated 51 pages (40 component pages and one pattern page) plus styles.

## Harness expansion

- Installed the remaining useful Sketchbook catalog items with `--agent opencode`:
  - skills: a11y-checker, playwright-worker, web-components-best-practices, foundations, kits, onboarding, design-refiner, security-guardian, forge-me-a-skill
  - rules: no-ai-attribution, local-verification, content-guidelines, comment-minimalism
  - command workflows: add, check, explain, foundations, import-tokens, init, kits, roast-foundations, start, swap, tour
- Excluded Figma-specific items: `design-figma`, `rule:figma-fidelity`, `command:sync`.
- Added OpenCode command routes under `.opencode/commands/` for the portable Sketchbook workflows.
- Added read-only OpenCode specialist agents for contract validation, parity, accessibility, and security review.
- Added a team-owned `civic-evidence` skill with log, audit, and release templates.
- Updated root agent guidance to require evidence and keep human approvals human.
- Updated the workflow router to include the new skills and exclude Figma routing.

## Quality gates observed

| Command | Result | Notes |
| --- | --- | --- |
| `npx sketchbook check` | pass | 1 allowed T5 warning: `outline-offset: -3px` in Table.scss |
| `npm run lint` | pass | |
| `npm run typecheck` | pass | includes generated rebuild |
| `npm run docs:build` | pass | 51 pages |
| `npm run build-storybook` | pass | Storybook build completed |
| `npm run test:component` | first run: 944/950 pass | 5 cold Storybook timeouts and 1 missing screen-reader snapshot; focused reruns passed |
| focused badge + breadcrumb rerun | pass | 35/35 |
| focused screen-reader rerun | pass | 41/41 |
| Playwright timeout hardening | applied | cold-start timeout raised to 60 seconds; CI still retries once |
| `npm run test:harness` | 2 upstream engine failures | See engine issue below |
| final `npm run check` | pass | C5 emits pass-level warnings for Stepper and Summary List because contract prose changed after their original green records |

## Known engine issue

- Sketchbook engine self-test 0.12.0 failed 2 tests in the installed project:
  - `plugins/opencode/src/generated/baseline-manifest.ts` missing.
  - `spec/api.json` missing inside the installed engine package.
- This is an upstream packaging issue, not a Civic DS repository failure.
- Product deterministic checks, lint, typecheck, behavior tests, Storybook build, docs build, and library build all pass.
- CI currently omits the engine self-test until the engine fix or upgrade; the reason is recorded in `docs/engine-issues.md`.

## Contributor infrastructure

- Added GitHub Actions CI for checks, lint, typecheck, component tests, library build, Storybook build, and docs build.
- Added PR checklist, issue templates, contributor covenant, and support page.
- Updated governance to include CI and local hooks in the release gate.
- Enabled Sketchbook's `issueTracker` workflow now that public issue templates exist.
- Added fast pre-push lint/typecheck gates for the installed project; expensive browser and build gates run in CI.

## Agent activation verification

- Launched the read-only OpenCode `contract-validator` subagent on the Stepper contract.
- It activated and inspected the contract, plan, approval, evidence, registry, implementation files, behavior spec, and token aliases.
- It found one stale prose item in `spec/components/stepper/contract.md`; the primary session fixed it and re-propagated.
- Because the specialist is intentionally read-only, it did not run shell commands; the primary session ran `npm run check`.
- Full record: [`../audits/2026-12-05-contract-validator-verification.md`](../audits/2026-12-05-contract-validator-verification.md).

## Follow-up

- Refresh Stepper and Summary List evidence properly when a future change requires a real red/green cycle; the current C5 warnings are pass-level because contract prose changed after the original green runs. Do not invent red runs to clear them.
- Publish the repository and deployment workflow for the docs site and Storybook.
- Add current parity and accessibility audits for the two beta components.
- Complete 320px, RTL, long-string, and light/dark visual review with screenshots.
- Track the Sketchbook self-test packaging issue with upstream or at engine upgrade.
