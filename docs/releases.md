# Releases

This is the release process for Civic DS. It follows the Sketchbook release pattern: one changelog as the source of truth, a public docs page that renders it, and a release record that says what actually ran.

## 1. Decide the release

A release must have a recorded decision when it changes the public output: a new package, registry adoption path, hosting surface, or support promise. Add the decision to `spec/decisions/DECISIONS.md` and, when needed, a matching governance record in `evidence/governance/`.

Keep component registry statuses honest: packaging does not promote a `code-only`, `draft` or `beta` component to `stable`.

## 2. Update the changelog

`CHANGELOG.md` is the changelog source of truth. Follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/). Add the newest entry at the top, with the date and honest notes about what changed.

Every release must also be visible from the documentation site. The docs build renders `CHANGELOG.md` at [`/changelog/`](https://civic-ds.vercel.app/changelog/) and links the matching GitHub release, tagged source, and npm package when one exists. Do not duplicate release notes into the docs page.

## 3. Update the adoption resources

Before publishing, check that the current release is described consistently in:

- `README.md`
- `CHANGELOG.md`
- `SUPPORT.md`
- `SECURITY.md`
- `docs-site/README.md`
- `docs-site/src/data.mjs`
- the documentation site’s release, changelog and getting-started content
- any package metadata in `package.json`

The docs version is derived from `package.json`, so the package and docs stay aligned.

## 4. Verify the release

Run the local release gate:

```sh
npm run verify:release
npm audit --omit=dev
npm audit
```

For an npm release, also:

```sh
npm pack --dry-run
npm publish --dry-run
```

Audit the tarball for missing or unintended files, and install it into a clean consumer project before publishing.

## 5. Record the release

Record what actually ran in `evidence/releases/`, including skipped or blocked checks. Add the matching checkpoint to the date’s work log in `evidence/logs/`. Do not claim a check that was not run.

## 6. Tag and publish

Create the Git tag only after the release candidate is ready, then publish through the maintainer’s npm account. Push the release commit and tag, and let the connected Vercel deployment publish the updated documentation.

## 7. Verify after publishing

After a registry release:

1. Confirm the package metadata and dist-tag.
2. Install the published package in another clean consumer.
3. Confirm the documentation and Storybook remain available.
4. Update the release evidence with the final registry URL, deployed commit, and any remaining limitations.
