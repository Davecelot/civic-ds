# Changelog

All notable changes to Civic DS are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.1] — 2027-01-01

The third public npm package of Civic DS: `@usesketchbook/civic-ds@0.5.1`. The release remains **beta / pre-1.0**: component APIs, tokens and components may still change. Packaging does not promote components; registry statuses change only through the Sketchbook lifecycle gate.

The published library files match `0.5.0` except for package metadata, the changelog, and third-party notices. Component JavaScript, TypeScript declarations, tokens, fonts and brand assets are unchanged.

### Changed

- Sketchbook CLI updated from 0.15.0 to 0.16.2 and then to 0.18.0. Studio updated to 0.2.0. Storybook updated to 11.1.2.
- Development dependency overrides now pin `glob` 15.0.14 and `minimatch` 11.0.25.
- Third-party notices now name the vendored Sketchbook CLI 0.18.0 harness files.
- Current adoption documentation describes `0.5.1` as the supported beta package.

### Fixed

- The Summary List change-link test waits for the URL hash instead of reading the address once.
- The municipal-site screen-reader story test uses a 90 second timeout so a full suite run can finish.

### Notes

- Component registry statuses in this release stay 38 `stable`, 2 `beta` and 4 `draft`. Do not read `latest` or `0.5.1` as a 1.0 compatibility guarantee.
- The hosted documentation and Storybook deployment remains part of the coded-outputs scope. Design-file realization stays out of scope (SB-0143).

## [0.5.0] — 2026-12-20

The second public npm package of Civic DS: `@usesketchbook/civic-ds@0.5.0`. The release remains **beta / pre-1.0**: component APIs, tokens and components may still change. Packaging does not promote components; registry statuses change only through the Sketchbook lifecycle gate.

### Changed

- 38 components moved from `code-only` to `stable` through the Sketchbook lifecycle gate, each with an accepted decision and recorded evidence (SB-0143). This reverses the 0.2.0 move to `code-only`. Stepper and Summary List stay `beta`; Date Input, Error Summary, File Upload and Illustration stay `draft`. The package is still pre-1.0, so `stable` is not a 1.0 compatibility guarantee.
- Design-file realization is now out of scope for the project (SB-0143), replacing the SB-0129 deferral.
- Sketchbook CLI updated to 0.14.1 and then to 0.15.0; Storybook updated to 11.
- Contract documents, Storybook docs pages and the documentation site now show the promoted statuses instead of `code-only`.
- Current adoption documentation describes `0.5.0` as the supported beta package.

### Fixed

- The permit application form no longer repeats the year in its March start-month option.
- The municipal-site weather-alert banner now aligns with the shared container edge.

### Notes

- Component registry statuses in this release are 38 `stable`, 2 `beta` and 4 `draft`. Do not read `latest` or `0.5.0` as a 1.0 compatibility guarantee.
- The hosted documentation and Storybook deployment remains part of the coded-outputs scope. Design-file realization stays out of scope (SB-0143).

## [0.4.0] — 2026-12-09

The first public npm package of Civic DS: `@usesketchbook/civic-ds@0.4.0`, published through the existing `@usesketchbook` scope with `latest` as the default installation channel. The release is **beta / pre-1.0**: component APIs, tokens and components may still change, and component registry statuses are unchanged. This supersedes the npm-publication deferral in SB-0141; Figma realization remains deferred (SB-0129).

### Added

- `@usesketchbook/civic-ds` as a separate public npm package with scoped naming, MIT code licensing, repository/homepage/bugs metadata, public access configuration and a `prepack` library build.
- Packaged library exports for the main ESM entry, per-component entries, tokens and fonts CSS, the no-bundler browser bundle and TypeScript declarations.
- A clean-consumer installation path: `npm install @usesketchbook/civic-ds`.

### Changed

- Current documentation now describes the release as **beta / pre-1.0** rather than an unstable source snapshot and uses scoped npm imports instead of source-only adoption instructions.
- The public package boundary now excludes the unresolved local harness export and nonexistent generated-types entry.

### Notes

- Component registry statuses remain unchanged; do not read `latest` or `0.4.0` as a stable-API guarantee.
- The hosted documentation and Storybook deployment remains part of the coded-outputs scope.

## [0.4.0-unstable.0] — 2026-12-09

The **first public source snapshot** of Civic DS. The coded library, Storybook and this documentation are the public outputs; documentation and Storybook are hosted together (Storybook under `/storybook/`). **No npm publication yet:** the package is not on npm, and adopters use the library from source. The snapshot is unstable — component APIs, tokens and components may change before 1.0 — and the known limitations below (deferred Figma realization, `code-only` registry statuses, demo fonts loaded from Google Fonts) are preserved as-is.

### Added

- Saint-Oradoux ground-truth content module in the municipal-site kit: real commune facts (109 inhabitants per the 2023 INSEE figure, the Communauté de communes Marche et Combraille en Aquitaine EPCI context, and the Nouvelle-Aquitaine setting) distinguished from invented demo copy in one typed `content.ts` source.
- Six new municipal-site showcase pages: **Waste and recycling** (EPCI collection calendar, déchèterie directory, tips accordion), **Town hall and contacts** (hours, who-to-contact-for-what), **Official notices and documents** (arrêtés, document table, demonstration filter), **Civil registry** (état civil démarches with required documents), **E-services portal** (static sign-in demonstration with error-summary example) and **Associations directory** (eight village associations).
- Home weather alert: a `civic-alert[feedback="danger"]` verglas demonstration banner on the showcase home.
- Full 11-seat Saint-Oradoux municipal council with mayor, deputies and commissions.
- `pictogram/association` in the illustration registry, wired to the "Associations and clubs" services topic.

### Changed

- Component documentation pages now render the props and shadow parts of every sub-element in a contract (`contract.elements[]`), closing the gap across 23 component pages.
- Docs-site accessibility fixes: the clipboard fallback restores focus to the trigger, the live region clears after use and navigation, the “Copied” state is announced through one channel, code-block Copy buttons carry contextual names, and motion demos run one way and reset.
- Ordinary municipal-site news cards use the brand’s 4:3 card crop instead of 16:9.
- `civic-alert` with `layout="inline"` and an action now drops the action to its own row when the alert itself is narrower than about 24em, extending the banner’s container-query behavior without changing the public API.
- The dark `color.band-edge` semantic token is two steps lighter so the stone-course edge reads against the dark page background.
- Docs-site raw eyebrow letter-spacing now uses the existing `font.letter-spacing.key` token.
- Input Group shell border colour is instant on focus, matching the “focus is instant” rule; unrelated transitions remain unchanged. The focus ring’s 3:1 pair is now checked against the group background as well as the page background.
- Alert authored `role` attributes win while present; removing the attribute resumes the component’s feedback-based role management on the next update.
- Card contract guidance now documents that a decorative photo’s credit may go in the card footer when the credit should not be the card’s first text.
- Illustration contract: registered the `spot/news-placeholder` and `spot/not-found` kit use cases in `aiHints.useCases`, and corrected the registered pictogram size to `small` to match kit rendering.
- Dark-mode contrast fixes: the mayor card footer link uses a `civic-button variant="link"`, and error-summary demo links share the pattern's primary link colour.

### Notes

- SB-0127, SB-0128, SB-0131–SB-0136, SB-0138 and SB-0139 were accepted by Davecelot after the implementation and evidence review; SB-0139 remains identified in historical 0.3.0 notes as a proposal at that time.
- The Alert narrow-inline contract amendment was approved by Davecelot and has a recorded red/green cycle.
- Declined during the round: `pictogram/church` and `pictogram/forest` (no consumers in the kit), and permit-journey reuse for état civil (counter-based; not applicable).

## [0.3.0] — 2026-12-07

### Added

- Extended Saint-Oradoux illustration language (SB-0137/SB-0138): redesigned pictograms and spots, scene illustrations, the stone-course edge and a rebuilt illustration registry.
- `civic-card-media` sub-element for Card (SB-0139 proposal): brand-cropped photos or illustrations, motif fallback, and a credit line.
- Illustrated Empty-state stories for the first-use, no-results, offline, service-panel and success views.
- Saint-Oradoux documentary imagery in 16:9 and 4:3 WebP/AVIF crops, with a CC0 source ledger.

### Changed

- Semantic expression tokens: `imagery.saturation`, the stone-course `color.band-edge`, a brand-slate focus ring in light and dark, and the dark `fill.subtle` surface.
- Docs site uses one shared page frame and adds expression foundations pages for motion, illustration and imagery, plus 404, search, confirmation and 500 pages.
- Showcase content now opens in a new tab from the docs navigation.
- Municipal-site kit gained the expressive search/no-results, confirmation, 404 and 500 pages, with photos, pictograms and spot illustrations under the expression rules.
- Focus-ring token fixes and transition-aware test timing for Input Group.

### Notes

- `0.3.0` is a local pre-release snapshot: registered locally, not published or released publicly.
- SB-0139 remains a proposal pending owner acceptance; the Card contract notes are deliberately unchanged until then.

## [0.2.0] — 2026-12-07

### Added

- Initial Sketchbook scaffold for a jurisdiction-neutral Web Components design system.
- Lit component adapter, Playwright tests, Storybook preview, and contract-first workflow.
- Default semantic token foundations with light/dark modes and rebuildable generated outputs.
- `civic` custom-element and CSS variable prefix.
- Initial project documentation: README, contributing guide, governance, security policy, and changelog.
- Saint-Oradoux demonstration theme: slate/granite primary, heather and moss accents, sharp stone-like radius, IBM Plex Sans, and open licenses only.
- New civic components:
  - `civic-stepper`
  - `civic-summary-list`
  - `civic-error-summary`
  - `civic-date-input`
  - `civic-file-upload`
- `Permit Journey` pattern/kit covering home/top tasks, service discovery, service detail, eligibility, authentication handoff, application form, review/check answers, payment handoff, and confirmation.
- `Municipal site` reference showcase kit (SB-0132): an eight-story Saint-Oradoux municipal site built only from existing components, shared with the docs `/showcase/` pages.
- `Report a problem` service pattern/kit with the service-content page anatomy and its paused/unavailable state.
- Brand expression layer (SB-0133): the Saint-Oradoux mark, wordmark, stone-course motif, and new semantic tokens (`color.band`, `color.highlight`, `color.landscape` and companions) over unchanged foundations.
- Documentation site that dogfoods the library (SB-0131): real tokens, fonts and component bundle in the shell; Sidebar navigation, Command palette search in a Dialog, persistent light/dark toggle, branded landing page, Brand page, live foundations galleries, service-patterns page, and Saint-Oradoux showcase pages.
- Behavior, axe and stored screen-reader tests for the new kits and form primitives.

### Changed

- Component documentation site now generates per-component pages from contract metadata.
- ESLint configuration now includes the docs-site Node globals.
- Registry recovery: 38 previously unsupported `stable` components are now `code-only`; their plans are recorded retrospectively through Sketchbook's supported `approve --backfill` path (SB-0011/SB-0129).
- Active Figma integration is deferred; coded outputs (library, Storybook, and documentation site) are the current release scope (SB-0129).
- Harness tooling upgraded from 0.12.0 to 0.12.1, keeping project-local hooks, schemas and kit registrations.
- Docs-site visual critique pass: clearer dark-mode input borders, service-channel badges grouped with their items, quieter news metadata, and corrected home-page action hierarchy.

### Notes

- `0.2.0` is a local pre-release snapshot: registered locally, not published or released publicly.
- Figma realization is deferred under SB-0129. Historical token parity remains available in the evidence workspace, but it is not an active output.
- Saint-Oradoux is a demonstration theme only and does not imply municipal endorsement.
