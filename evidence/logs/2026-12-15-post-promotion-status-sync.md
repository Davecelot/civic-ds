# Post-promotion status sync: contract documents, docs site and changelog — 2026-12-15

## Summary

A check after the push of `80d2daf` found that the SB-0143 stable promotion had
updated each `contract.json` and `spec/registry.json`, but not the frontmatter of the
matching `contract.md`. `sketchbook promote` does not write that frontmatter. Because
Storybook embeds the raw `contract.md` on its docs pages, the hosted Storybook showed
`status: code-only` for components the registry lists as `stable`. The documentation
site also still said that nothing should be treated as a stable API, and the changelog
had no entry for the promotion.

The registry and the decisions were correct; only the derived documents had drifted.
No lifecycle status was changed by hand.

## Product commit state

- Base: `80d2daf` (`main` = `origin/main`), clean before this work.
- Left uncommitted for the owner to review and commit.

## Changes

- `spec/components/*/contract.md` (38 files): frontmatter `status: code-only` →
  `status: stable`, applied only where the matching `contract.json` is `stable`.
  No other contract text changed.
- `docs-site/src/pages/content.mjs`: Roadmap/Release and Governance copy now gives the
  current statuses (38 stable, 2 beta, 4 draft). It describes the lifecycle as draft →
  beta → stable through the gate, says design-file realization is out of scope
  (SB-0143, replacing the SB-0129 wording), and keeps the SB-0142 pre-1.0 caveat: `stable`
  is not a 1.0 compatibility guarantee.
- `docs-site/src/pages/generated.mjs`: the component index notice explains `stable`
  instead of `code-only`.
- `CHANGELOG.md`: new `[Unreleased]` entry for the promotion, the SB-0143 scope change,
  the CLI 0.14.1 and Storybook 11 updates, and this documentation sync.
- Repository docs that still described the SB-0129 state:
  - `GOVERNANCE.md`: the lifecycle list now matches the registry schema (`candidate`,
    which the schema doesn't have, becomes `wip`; `beta` added; `stable` defined per
    SB-0143; `code-only` marked as legacy) and statuses change only through `sketchbook promote`.
  - `CONTRIBUTING.md`: design-file work is out of scope (SB-0143) and statuses are
    changed through `promote`.
  - `README.md` (2 places), `AGENTS.md`, and the stepper and summary-list `contract.md`
    files: "Figma realization is deferred (SB-0129)" → "out of scope (SB-0143)". The
    AGENTS.md instruction not to bring back design sync without a new decision is unchanged.
- Left on purpose: the historical CHANGELOG entries (0.2.0) and `DECISIONS.md` (append-only);
  `docs/releases.md` and the schemas, which name `code-only` only as a possible value;
  and the `spec/api.json` state alias (`focus-within` → Focus, there since the scaffold).
  That alias is the one remaining A1 warning. Changing it would change the API of stable
  components and would need its own decision.
- `generated/propagation.json`: refreshed by `sketchbook propagate`. The contract edits
  made O1 fail as expected until the outputs were rebuilt; only the hash and timestamp changed.

## Verification (local, 2026-12-15)

| Gate | Result |
|---|---|
| `npm run check` before the edits | passed with 41 warnings (38 contract.md/contract.json status mismatches) |
| `npm run check` after the edits, before propagate | O1 failed (stale outputs), as expected |
| `sketchbook propagate` | outputs rebuilt |
| `npm run check` after propagate | **All checks passed**; 3 warnings that predate this work (two allowed literals, one api.json spelling) |
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm run test:component` | 1241 passed, 2 failed for environmental reasons (`ERR_NETWORK_IO_SUSPENDED` during navigation in the aspect-ratio and skeleton screen-reader stories); both passed on a targeted rerun, 2/2 |
| `npm run site:build` | success; no `code-only` in built Storybook assets; the only remaining `code-only` text is in the changelog page's history |
| Hosted site before the fix | components index already correct (38/2/4 from the registry); Storybook contract docs and release/governance copy were stale |


## Follow-up

- Redeploy to update the hosted Storybook and docs copy (happens when the owner pushes).
- `sketchbook promote` could also update `contract.md` frontmatter; worth raising upstream
  so later promotions don't drift.
