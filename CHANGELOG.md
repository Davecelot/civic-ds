# Changelog

All notable changes to Civic DS are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
