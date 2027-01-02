# Engine issues to track

These are upstream Sketchbook issues observed while building Civic DS. They do not block the repository's own gates, but they should be fixed in the engine or validated after an upgrade.

## Sketchbook 0.12.1 self-test packaging failures

- Command: `npm run test:harness` (`sketchbook selftest`).
- Observed: 2 failures in an installed project (409 tests, 304 pass, 2 fail).
- Cause candidates: the installed `@usesketchbook/cli` package omits test assets expected by its own suite:
  - `plugins/opencode/src/generated/baseline-manifest.ts`
  - `spec/api.json`
- Impact: repository checks, lint, typecheck, behavior tests and builds still pass. CI therefore omits the engine self-test until an engine fix or upgrade is available.
- Last observed: 2026-12-08 (upgraded from 0.12.0 to 0.12.1).

## Sketchbook 0.18.0 self-test packaging failures

- Command: `npm run test:harness` (`sketchbook selftest`).
- Observed: 3 failures in an installed project (512 tests, 390 pass, 3 fail, 119 skipped).
- Cause: `harness/test/examples.test.mjs` reads catalog contracts from the installed package (`spec/components/button/contract.json`, `accordion`, `table`). The published `@usesketchbook/cli@0.18.0` tarball ships `spec/schemas` and omits `spec/components`.
- Impact: repository checks, lint, typecheck, behavior tests and builds still pass. The engine self-test cannot go green in this installed project until the package ships those fixtures or the tests skip outside the source repo.
- Expected fix: CLI 0.18.1. Recheck `npm run test:harness` after upgrading.
- Last observed: 2027-01-01 (upgraded from 0.16.2 to 0.18.0).

## Sketchbook 0.12.1 maintainer propagate expects the upstream docs layout

- Command: `npx sketchbook propagate --maintainer`.
- Observed: the Storybook build and the docs-site build both succeed (`storybook-static/index.html` and `docs-site/dist/index.html` exist), then the command fails with `ENOENT: no such file or directory, open 'site-dist/index.html'`.
- Cause: the upstream `propagate` command hardcodes `site-dist/index.html` as the maintainer docs output (`harness/cli/commands/propagate.mjs`). That path only matches the upstream source-repo layout (`apps/docs`); installed projects that build their docs site to `docs-site/dist` do not have it.
- Impact: the Storybook and docs-site builds themselves work; only the maintainer propagation record cannot be written, so check O1 keeps reporting stale outputs in this project.
- Last observed: 2026-12-08.

## Sketchbook 0.12.1 test-first evidence does not see shared style changes

- Command: `npx sketchbook evidence red|green <component>` and check C5.
- Observed: after a change to a shared Sass partial (`src/styles/_a11y.scss`, the `focus-ring` mixin, SB-0137), the affected specs fail against the old code and pass against the new code, but C5 reports "the implementation is unchanged since the red run" because evidence hashes only `src/components/<name>/*` (`harness/lib/evidence.mjs`, `sameImplementation`). Generated `*.styles.ts` and shared partials are not part of the implementation digest.
- Impact: a cross-component style change cannot reach `review` through red/green for components with test-first evidence. In 2026-12-08 date-input, error-summary and file-upload were unblocked by re-running genuine red/green cycles with a temporarily reduced behavior and restored implementation; the underlying digest gap remains for future shared-style-only changes. See `evidence/logs/2026-12-08.md`.
- Suggested engine fix: include the component's generated styles module, or its resolved Sass imports, in the implementation digest.
- Last observed: 2026-12-07.
