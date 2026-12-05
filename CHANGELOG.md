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
- `Permit Journey` pattern/kit covering home/top tasks, service discovery, service detail, eligibility, authentication handoff, application form, review/check answers, payment handoff, and confirmation.
- Lightweight zero-dependency documentation site at `docs-site/` with generated component pages and a Patterns page.

### Changed

- Component documentation site now generates per-component pages from contract metadata.
- ESLint configuration now includes the docs-site Node globals.
- Registry recovery: 38 previously unsupported `stable` components are now `code-only`; their plans are recorded retrospectively through Sketchbook's supported `approve --backfill` path (SB-0011/SB-0129).
- Active Figma integration is deferred; coded outputs (library, Storybook, and documentation site) are the current release scope (SB-0129).

### Notes

- The public 0.1.0 release is not ready.
- Figma realization is deferred under SB-0129. Historical token parity remains available in the evidence workspace, but it is not an active output.
- Saint-Oradoux is a demonstration theme only and does not imply municipal endorsement.
