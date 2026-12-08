# Release evidence — Saint-Oradoux showcase expansion v1

## Scope

- Product repository: `/Users/die/Desktop/civic-ds`
- Scope note: expansion of the municipal-site showcase kit with ground-truth Saint-Oradoux content, six new showcase pages, the home weather alert, the full council, a new pictogram and illustration-contract use-case registration. Built on top of the `0.3.0` local pre-release; **not** a public release and no version bump was made.

## Commits

1. `8f9c91a` — ground-truth content module + 4 new showcase pages (waste, mairie, documents, civil)
2. `d2c09dd` — e-services portal, associations directory, home weather alert
3. `0961fd4` — pictogram/association + municipal-site associations topic wiring
4. `ad4f6f3` — illustration contract: register kit use cases (news-placeholder, not-found) + size correction

## Gates

| Gate | Command | Result | Evidence |
| --- | --- | --- | --- |
| Deterministic checks | `npm run check` | pass (pre-existing C5/A1 warnings only) | phase logs in `evidence/logs/2026-12-07.md` |
| Behavior tests | `npx playwright test -c playwright/playwright.config.ts` (full suite) | see final gate sweep in the phase-4 log entry | this record |
| Library build | `npm run build` | see final gate sweep | this record |
| Docs build | `npm run docs:build` | see final gate sweep (79 pages: 44 component, 3 pattern, 17 showcase + home) | this record |
| Storybook build | `npm run build-storybook` | see final gate sweep | this record |

Per-phase gate results are recorded in the `2026-12-07.md` log entries for each subagent session; the final full-suite sweep is appended as the phase-4 checkpoint of the same log.

## Open follow-up (human)

- `npx sketchbook approve illustration --review` — the illustration contract use-case registration (`spot/news-placeholder`, `spot/not-found` in `aiHints.useCases`) was carried over an editorial change. Approvals stay human; this confirmation has **not** been run.

## Declined items (with reasons)

- `pictogram/church` — heritage/culte has no natural consumer in the kit; no pictogram slot exists.
- `pictogram/forest` — no consumer: `localLife` is text-only texture; firewood permits use `pictogram/permit`.
- Permit-journey reuse for état civil — not applicable: état civil is counter-based and no clean data reuse existed.

## Evidence links

- `evidence/logs/2026-12-07.md` (phase checkpoints, phases 1–4)
- `CHANGELOG.md` (`## [Unreleased]`)
- `spec/components/illustration/contract.json` (`aiHints.useCases`)
