# Deployed verification: post-promotion status sync — 2026-12-15

## Summary

Checked that the hosted documentation site and Storybook picked up the status sync
recorded in [`2026-12-15-post-promotion-status-sync.md`](2026-12-15-post-promotion-status-sync.md).
Before the deploy finished, the hosted governance page still described `code-only`
components; after it, the hosted copy and the Storybook contract docs match the registry.
Read-only checks; nothing in the product changed.

## Product commit state

- Deployed commit: `4f05409` (`main` = `origin/main`), pushed as two commits:
  `a5e4c01` (contract status, docs, changelog) and `4f05409` (evidence).
- Hosting: Vercel builds the repository on push (`vercel.json`, `npm run site:build`).
  There are no GitHub Actions workflows (removed in the 2026-12-09 release).

## Checks and results

| Check | Result |
|---|---|
| `https://civic-ds.vercel.app/build-metadata.json` | `commitSha` `4f0540973dc4c6276e8c1f7d419db69713db9588`, version `0.4.0` |
| `/governance/` | New lifecycle copy (draft, beta and stable through the Sketchbook lifecycle gate); the old "`code-only` component is implemented but not yet released" sentence is gone |
| `/storybook/` story bundles (Progress, ButtonGroup) | contain `status: stable`, no `status: code-only` |
| `/storybook/index.json`, `/storybook/` | HTTP 200 |
| `/changelog/` | Lists released versions only; the `[Unreleased]` entry is not rendered until the next release (expected) |

## Not verified

- The other 36 promoted components' Storybook bundles were not fetched individually.
  The local build before the push had no `code-only` text in any Storybook asset
  (see the status-sync log).

## Follow-up

- Raise upstream that `sketchbook promote` does not write `contract.md` frontmatter,
  so later promotions don't drift. Not filed: it needs an issue on a public repository.
