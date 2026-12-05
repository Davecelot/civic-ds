# Engine issues to track

These are upstream Sketchbook issues observed while building Civic DS. They do not block the repository's own gates, but they should be fixed in the engine or validated after an upgrade.

## Sketchbook 0.12.0 self-test packaging failures

- Command: `npm run test:harness` (`sketchbook selftest`).
- Observed: 2 failures in an installed project.
- Cause candidates: the installed `@usesketchbook/cli` package omits test assets expected by its own suite:
  - `plugins/opencode/src/generated/baseline-manifest.ts`
  - `spec/api.json`
- Impact: repository checks, lint, typecheck, behavior tests and builds still pass. CI therefore omits the engine self-test until an engine fix or upgrade is available.
- Last observed: 2026-12-05.
