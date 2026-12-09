# Public source release — one hosted deployment

## Decision

Date: 2026-12-09  
Decision: Publish this repository as a public GitHub repository and host the documentation site and Storybook together through one Vercel deployment. The source snapshot is `0.4.0-unstable.0` and is explicitly unstable.  
Product decision: SB-0141.

## Scope

- Public GitHub repository: source, contracts, tokens, documentation and process evidence.
- One combined static output, `site-dist/`:
  - Documentation at `/`.
  - Storybook at `/storybook/`.
- One Vercel project connected to the repository, with production deploys from `main` and previews per pull request.
- A GitHub pre-release tag identifying the first public source snapshot.
- Local quality checks, reviews and release verification only.
- Removal of `.github/workflows/ci.yml` so the public repository does not run GitHub Actions.

## Explicitly excluded or deferred

- npm publication: the package remains `"private": true`; no dist-tag, tarball publication or registry adoption path is published.
- Figma realization and design parity as a release blocker: unchanged from SB-0129.
- Public support commitments: not introduced by this decision.

## Supersedes

- The public-repository deferral recorded under SB-0129.
- SB-0129's npm and Figma deferrals remain unchanged.

## Human authorization

- Davecelot approved the final publication plan in session and instructed "Go ahead" on 2026-12-09.
- The decision was recorded as accepted under that authorization.

## Watch-outs

- This is a source release, not an npm release: use the repository, not an npm package.
- There is no hosted CI safety net; the local hooks and `verify:release` command are the release gate.
- Release evidence must name what actually ran locally, including any skipped or blocked check.
- Vercel build settings are version-controlled; Storybook assets must remain resolvable under `/storybook/` across domains.
