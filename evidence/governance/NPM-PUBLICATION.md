# Public npm beta publication

## Decision

Date: 2026-12-09  
Decision: Publish Civic DS as `@usesketchbook/civic-ds@0.4.0` to the public npm registry, with `access: public` and the `latest` dist-tag. The release is documented as **beta / pre-1.0**.  
Product decision: SB-0142.

## Scope

- One separate package under the existing `usesketchbook` scope: `@usesketchbook/civic-ds`.
- Publisher account: `davecelot`.
- Public package boundary: main ESM entry, per-component entries, tokens and fonts CSS, the no-bundler browser bundle, TypeScript declarations, package metadata, changelog, MIT license, CC BY 4.0 license, third-party notices, and the Saint-Oradoux demonstration brand assets.
- Adoption documentation and the docs site describe the beta npm install path and scoped imports.
- Local release verification and registry dry-runs remain the release gate; no new GitHub Actions workflow is introduced.

## Supersedes

- SB-0141's npm-publication deferral.
- The remaining npm-deferral wording inherited from SB-0129.

## Preserved

- Figma realization remains deferred (SB-0129).
- Component registry statuses remain unchanged; the package being public does not promote any component to `stable`.
- The no-GitHub-Actions release posture.
- No new formal support commitments; `SUPPORT.md` continues to describe beta support honestly.

## Package identity

- The package is separate from `@usesketchbook/cli` and `@usesketchbook/opencode-plugin`.
- Consumers install only `@usesketchbook/civic-ds` and its runtime dependencies.
- Sketchbook remains the development and verification harness, not a required consumer runtime.
- `latest` is npm's default install channel, not an API-stability promise.

## Human authorization

- Davecelot approved the scoped-package strategy and the beta `0.4.0` target in session, then instructed "Go ahead" on 2026-12-09.
- A separate final confirmation is required before the irreversible external npm publication.

## Watch-outs

- Do not merge Civic DS into the CLI package or create a separate Civic account/scope without a new decision.
- Do not relabel registry components as `stable` as part of packaging.
- Release evidence must record what actually ran locally, including skipped checks.
- If publication has to be withdrawn later, do so through a new decision rather than silently rewriting history.
