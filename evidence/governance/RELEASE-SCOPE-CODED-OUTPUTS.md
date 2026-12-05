# Release scope — coded outputs first

## Decision

Date: 2026-12-05  
Decision: For the first milestone, Civic DS publishes the **coded outputs only**: the Web Components library, Storybook, the full documentation site, civic patterns, and the supporting workflow. Figma realization is deferred.  
Product decision: SB-0129.

## Supersedes

This refines `governance/RELEASE-SCOPE.md`, which still describes the broader original target. The original Figma goal remains a later option, not part of the first release gate.

## First milestone includes

- 40 registry components with contracts and behavior specs.
- Saint-Oradoux demonstration foundations, light/dark modes, and token build.
- Storybook as the interactive reference.
- Full documentation site with foundations, components, patterns, accessibility, localization, theming, releases, and governance.
- Permit Journey pattern and synthetic civic content.
- Full local and CI quality gates.

## First milestone explicitly excludes

- Figma component library realization.
- Design-file parity as a release blocker.
- Published npm package (publication comes after packaging review).
- Public repository announcement and support commitments.

## Release gate

- Sketchbook deterministic checks pass.
- Lint, typecheck, component behavior tests, library build, Storybook build, documentation build, and local hooks pass.
- Current accessibility and parity evidence exists for shipped beta components.
- Registry statuses honestly distinguish `code-only` from `beta` and reserve `stable` for release-level evidence.
- Changelog, known limitations, and deferred-output record are published.
- Security, license, synthetic-data, and secret review pass.

## Historical Figma work

Token synchronization reached a verified read-back of 33,456 comparisons with zero mismatches, and two components were realized. This is useful evidence for a future design milestone, but it is not claimed as an active output under SB-0129.
