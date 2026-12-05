# Civic DS governance charter

Status: initial charter.  
Date: 5 December 2026.

## Mission

Create a jurisdiction-neutral, open-source design system that any government or municipality can use and make its own, starting with the components, patterns, and templates that public service websites actually need.

## Product commitments

- A Web Components component library built with Lit through Sketchbook.
- Semantic design tokens and theme layers.
- A public Storybook for development and verification.
- A separate public documentation website.
- Civic patterns and templates as first-class deliverables.
- Accessibility, content, localization, and release evidence.
- A neutral core plus one original demonstration brand.

## Core values

1. Task-first, not org-chart-first.
2. Journeys and real service states, not isolated atoms.
3. Accessibility evidence, not accessibility claims.
4. Localization and RTL as architectural requirements.
5. Openness, reuse clarity, and no unauthorized copying.
6. Components stay neutral; jurisdictional identity lives in tokens and content.
7. Documentation and evidence are maintained continuously, not retrofitted.

## First public milestone

The first public release must include all three of the user’s requested outputs:

1. A usable P0 Web Components component library.
2. P0 civic patterns and templates.
3. One complete end-to-end service journey, including failure and handoff states.

Internal build order remains: thin vertical slice first, then expansion to P0 breadth.

## Folder split

- `~/Desktop/civic-ds` is the open-source product.
- `~/Desktop/civic-ds-evidence` holds process evidence and is not required by adopters.
- Public product documentation stays in the product repository.
- Sketchbook-required portable contracts, approvals, and machine-readable evidence stay in the product repository.
- Raw research, benchmark notes, audits, screenshots, and logs stay in the evidence workspace.

## Licensing

- Code: MIT.
- Original documentation and Figma assets: CC BY 4.0.
- Third-party assets only with recorded license, compatibility, and attribution.
- No restricted fonts or official government identity assets.
- Demo content explicitly unofficial and synthetic.

## Quality target

WCAG 2.2 AA as the universal target. Jurisdiction-specific mappings live in documentation. The system supports, but does not automatically confer, an adopter’s compliance.

## Governance principles

- Neutral project name and neutral core; the demo municipality never names the core.
- Custom element prefix and token prefix isolate jurisdictional identity.
- White-label forbidden-term checks prevent demo-brand leakage into the core.
- Component APIs require human-approved contracts.
- Every component ships with documented keyboard behavior, tests, known limitations, tokens, and docs.
- Deprecated APIs remain documented with migration guidance.
- Contributions follow a maturity path from proposal through tested candidate to stable component.
- Evidence is reproducible and dated.
- No release happens without the release gate.

## Release gate

A release requires:

1. Automated and manual accessibility checks pass.
2. RTL, zoom, reflow, reduced-motion, forced-colors, and long-string checks pass.
3. Synthetic-data-only demos and no real external calls.
4. License, dependency, and asset review clean.
5. Security and secret scans pass.
6. Storybook and public docs complete for everything shipped.
7. Figma parity verified.
8. Changelog and known limitations published.
9. Release evidence archived in the evidence workspace.
10. Municipality web-presence disclaimer rechecked before public communication.

## Non-goals for v1

- Framework-specific official wrappers beyond Web Components.
- Full jurisdictional legal compliance library.
- Native app component tier.
- Real identity/payment integrations.
- Multiple fully separate design-system packages.
