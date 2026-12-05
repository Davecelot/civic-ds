# Civic DS

Civic DS is an open-source, jurisdiction-neutral design system for government and municipal websites. It provides reusable **Web Components**, semantic **design tokens**, a public **Storybook**, a separate documentation website, and civic **patterns and templates**. A jurisdiction adopts Civic DS by changing tokens, fonts, icons, and content—not by forking components.

> **Status:** initial scaffold. The public 0.1.0 release is not ready yet. This repository currently contains the Sketchbook-generated component library and project workflow.

## Principles

- **Task-first.** Navigation and patterns serve real civic tasks, not organizational charts.
- **Journeys before atoms.** Components are designed against service journeys, including errors, handoffs, and recovery.
- **Tokens are the contract.** Government identity lives in a brand/token layer, not in component code.
- **Accessibility evidence.** The universal target is WCAG 2.2 AA; each component documents keyboard behavior, limits, and testing.
- **Localization and RTL readiness.** Foundations use logical properties and direction-agnostic naming.
- **Neutral core, themed adopters.** A small city and a national portal use the same components and their own tokens.
- **Open and license-clean.** No government seals, restricted fonts, or unverified third-party assets.

## Outputs

1. **Web Components library** (`src/components`), built with Lit through the Sketchbook workflow.
2. **Design tokens** (`spec/tokens` and `generated/css/tokens.css`) supporting light/dark modes, density, radius, and adopter theming.
3. **Storybook** (`npm run storybook`) as the component development and verification surface.
4. **Civic patterns and templates** (growing incrementally from the reference kits).
5. **Documentation website** (`docs-site/`), generated from the component and pattern metadata. Figma realization is deferred (SB-0129); historical design work remains available under `evidence/`.

## Repository layout

```text
brand.config.json      Foundations configuration
spec/                  Component contracts, tokens, registry, approvals, and portable evidence
src/components/        Web Components source
src/patterns/          Kits and page patterns
src/stories/           Storybook stories and component docs
playwright/            Behavior and accessibility tests
.storybook/            Storybook configuration
docs-site/             Public documentation site
docs/                  Harness documentation and current workflow guidance
generated/             Rebuilt outputs; do not edit by hand
evidence/              Process evidence; not required by adopters
```

Sketchbook treats `spec/` as the source of truth. Contracts, approvals, and portable evidence stay in the product so adopters can reproduce the same quality gates.

## Commands

```bash
npm run storybook        # Develop and review components
npm run check            # Run the Sketchbook quality checks
npm run generate         # Rebuild generated outputs
npm run typecheck
npm run lint
npm run build-storybook
npm run test:component   # Playwright component and accessibility tests
npm run docs:build       # Build the public documentation site
npm run docs:dev         # Serve the documentation site during development
```

Coded outputs are generated through the Sketchbook workflow: contracts, behavior specs, Storybook and the documentation site. Figma realization is deferred (SB-0129).

## Demonstration brand

The initial demonstration theme is inspired by **Saint-Oradoux-près-Crocq**, France. It is **unofficial**, uses an original visual identity, and does not imply any municipal endorsement. Government seals, official marks, restricted fonts, and real citizen data are not used. Demo content is synthetic.

## Licensing

- Code: MIT (see `LICENSE`).
- Original documentation and any future original design assets: CC BY 4.0.
- Third-party assets and dependencies keep their own licenses and are listed in `THIRD_PARTY_NOTICES.md`.
- No restricted government fonts or official identity assets are redistributed.

## Roadmap

**0.1.0 target**

- Foundations and the Saint-Oradoux demonstration brand.
- P0 civic components for navigation, forms, feedback, content, and handoffs.
- P0 templates: site shell, home, service directory/detail, eligibility, application form, review, confirmation, search, alerts, failure pages, cookies/accessibility.
- One complete synthetic permit journey.
- Storybook and the documentation website. Figma realization is deferred to later work (SB-0129).

**Later**

- Accounts and application status.
- Localized field blocks, filters, maps, and appointments.
- News/events, contact, complaints, FAQ, contextual help, and open data.
- Consultations, dashboards, Easy Read variants, and additional adopter themes.
- Framework wrappers only if adoption proves the need.

## Contributing

Read `CONTRIBUTING.md` before changing components. Component APIs are contract-first and require human approval before implementation. Every change must pass the Sketchbook checks and include behavior, accessibility, and documentation updates. Contributor behavior is governed by `CODE_OF_CONDUCT.md`; support remains pre-release and is described in `SUPPORT.md`.
