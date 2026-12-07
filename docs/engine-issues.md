# Engine issues to track

These are upstream Sketchbook issues observed while building Civic DS. They do not block the repository's own gates, but they should be fixed in the engine or validated after an upgrade.

## Sketchbook 0.12.1 self-test packaging failures

- Command: `npm run test:harness` (`sketchbook selftest`).
- Observed: 2 failures in an installed project (409 tests, 304 pass, 2 fail).
- Cause candidates: the installed `@usesketchbook/cli` package omits test assets expected by its own suite:
  - `plugins/opencode/src/generated/baseline-manifest.ts`
  - `spec/api.json`
- Impact: repository checks, lint, typecheck, behavior tests and builds still pass. CI therefore omits the engine self-test until an engine fix or upgrade is available.
- Last observed: 2026-12-06 (upgraded from 0.12.0 to 0.12.1).

## Sketchbook 0.12.1 maintainer propagate expects the upstream docs layout

- Command: `npx sketchbook propagate --maintainer`.
- Observed: the Storybook build and the docs-site build both succeed (`storybook-static/index.html` and `docs-site/dist/index.html` exist), then the command fails with `ENOENT: no such file or directory, open 'site-dist/index.html'`.
- Cause: the upstream `propagate` command hardcodes `site-dist/index.html` as the maintainer docs output (`harness/cli/commands/propagate.mjs`). That path only matches the upstream source-repo layout (`apps/docs`); installed projects that build their docs site to `docs-site/dist` do not have it.
- Impact: the Storybook and docs-site builds themselves work; only the maintainer propagation record cannot be written, so check O1 keeps reporting stale outputs in this project.
- Last observed: 2026-12-06.
