# Findings-round reviews — 2026-12-08

Product state: `main` at `906d74f` (product fixes), screenshots at `9944743`; the Alert narrow-inline amendment remains uncommitted pending approval.

## Scope

Re-verified the fixes made in this round for the recorded accessibility, documentation, visual, component and coverage findings. The records reviewed were:

- `evidence/audits/2026-12-07-expression-a11y-review.md`
- `evidence/audits/2026-12-07-improve-ui-rerun.md`
- `evidence/logs/2026-12-07.md` (visual gaps and post-review follow-ups)
- `docs/engine-issues.md` (upstream evidence gate)

## Bounded reviews

### Accessibility (docs-site client)

Initial review: the four client findings passed, but it found one new MEDIUM — the `/` shortcut guard compared retargeted custom-element tag names in uppercase, so typing `/` in a `civic-input` or command field could hijack typing to the search dialog. It also noted LOW timing/coverage gaps.

Fixes and follow-up review: PASS.

- `typing()` now matches native controls and `civic-input*`/`civic-command*` hosts case-insensitively; a test types `/` into `/components/input/` and asserts the field keeps focus, the value is `/` and search stays closed (`docs-site/src/client/site.js:48`, `playwright/tests/docs-site/docs-site.behavior.spec.ts:180`).
- Copy-button DOM is built with `textContent`; the heading context cannot inject HTML (`site.js:128`).
- Copy success stays on the single polite region; failures use a separate `role="alert"` region; announcement timers are reset (`layout.mjs:203`, `site.js:100`).
- The clipboard fallback is exercised by keyboard with both the Clipboard API and `execCommand` forced to fail; focus returns to the button and the error region announces the failure (`docs-site.behavior.spec.ts:191`).
- Docs-site suite: 64 passed.

### Contract parity (Alert narrow-inline amendment)

Verdict: PASS on contract/implementation/tests, with a HIGH process blocker: the amendment is implemented ahead of owner approval.

- The narrow-inline container is scoped to inline alerts with an action; the ~24em threshold matches the documented 320px article column; the action row is flush without a banner indent.
- No new props, tokens, parts or events; generated styles stay in step; token discipline and parity pass.
- `npx sketchbook check` fails C4 (material contract change) and C5 (spec changed after red), exactly as expected; the resolution is a person review of `npx sketchbook approve alert --diff` and re-recording red/green after approval.
- The amendment is therefore left uncommitted rather than forced past the gate.

### Security

Static review and the repository scan: GO.

- `bash .agents/skills/security-guardian/scripts/security-scan.sh`: GO, no secret-shaped strings, no dependency/lockfile or sensitive-file changes.
- `npm audit --audit-level=high`: 0 vulnerabilities.
- The Copy-button heading context is now inserted as text nodes, removing the LOW defense-in-depth note.

## Validation

| Command | Result |
| --- | --- |
| `npx sketchbook check` (product commit, alert amendment stashed) | pass; pre-existing C5/A1 warnings only |
| `npx sketchbook check` (with alert amendment) | C4 and C5 fail as expected pending approval |
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm run build` | pass |
| `npm run build-storybook` | pass |
| `npm run docs:build` | 90 pages |
| `npm run test:component -- --grep-invert "Input Group"` (before final test tweaks) | 1215 passed |
| full component suite (before the blocked Input Group red was reverted) | 1239 passed; expected Input Group red failed; alert stored views updated |
| targeted alert + docs + pattern suite after final tweaks | 176 passed |
| Input Group targeted suite (blocked assertion reverted) | 26 passed |
| `npm audit --audit-level=high` | 0 vulnerabilities |
| security scan | GO |

Stored alert screen-reader views were regenerated with the supported `--update-snapshots=changed` and reviewed; the two missing banner views were written and reviewed.

## Visual evidence

`evidence/assets/screenshots/2026-12-08-findings-round/`:

- Card sub-element API page in light and dark.
- News cards at the 4:3 brand crop in light and dark.
- Home and Brand wordmarks under forced RTL.
- Home dark stone edge.
- Article alert with an action at 320px in light and dark.

## Blocking and non-blocking follow-up

Resolved later on 2026-12-08 (see the day log):

- Alert narrow-inline amendment: approved by Davecelot, red/green recorded, `evidence ready` passed, and committed.
- Input Group focus-instant: approved by Davecelot, red/green recorded, `evidence ready` passed, and committed.
- Illustration approval held; no further carry was needed.
- C5 staleness was cleared for illustration, stepper, summary-list, date-input, error-summary and file-upload through genuine red/green cycles.

Remaining:

- Upstream engine C5 shared-style digest issue remains a real engine issue for future shared-style-only changes.
- Story and breakpoint constants for the narrow-inline alert may be revisited later; the contract uses "~" deliberately.
- Alert authored `role` restoration after removal: resolved in `429de34` with red **1 of 32** and green **0 of 32**; `evidence ready alert` passed.

## Final review

- Final parity review: PASS for Alert narrow-inline and Input Group instant focus; the two bookkeeping findings were fixed.
- Final accessibility review: **Ready**, no HIGH/MEDIUM; all three LOW findings were resolved, including the authored-role edge case in `429de34`.
- Final validation: 1243 component tests passed; `npx sketchbook check`, lint, typecheck, build, Storybook and docs builds passed; security scan GO and npm audit clean.
