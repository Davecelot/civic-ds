<div align="center">

<img src="brand/saint-oradoux-mark.svg" alt="Civic DS" width="96" height="96" />

# Civic DS

**A design system for government websites. Neutral core, your identity.**<br />
Reusable Web Components, semantic design tokens and civic patterns — a jurisdiction adopts Civic DS by changing tokens, fonts, icons and content, not by forking components.

<br />

[![Status](https://img.shields.io/badge/Status-0.4.0--beta-e07a3f?style=flat-square&labelColor=555)](./CHANGELOG.md)
[![License](https://img.shields.io/badge/Code-MIT-6aa84f?style=flat-square&labelColor=555)](./LICENSE)
[![Docs license](https://img.shields.io/badge/Docs%20%26%20art-CC%20BY%204.0-6aa84f?style=flat-square&labelColor=555)](./LICENSE-CC-BY-4.0)
[![Docs](https://img.shields.io/badge/Docs-civic--ds.vercel.app-8e7cc3?style=flat-square&labelColor=555)](https://civic-ds.vercel.app/)

[What is Civic DS](#what-is-civic-ds) · [Quick start](#quick-start) · [How it works](#how-it-works) · [Roadmap](#roadmap) · [Maintenance](#maintenance) · [Public docs](https://civic-ds.vercel.app/)

</div>

<br />

> **Beta / pre-1.0.** Component APIs, tokens and components may change before 1.0. Install from npm with `npm install @usesketchbook/civic-ds`; clone the repository to develop or rebuild the system.

## What is Civic DS

Civic DS is a jurisdiction-neutral design system for government and municipal websites, built with the [Sketchbook](https://github.com/Davecelot/sketchbook) contract-first workflow. Everything an adopter needs to reproduce the same quality gates — contracts, approvals and portable evidence — lives in the repository.

| Part | What it is |
| --- | --- |
| **Sources of truth** | `brand.config.json`, semantic tokens in `spec/tokens/`, one contract per component, a decision log. |
| **Web Components** | 44 Lit components in `src/components/` for navigation, forms, feedback, content and handoffs. |
| **Design tokens** | Light/dark modes, density, radius and adopter theming, rebuilt into `generated/css/tokens.css`. |
| **Civic patterns** | Site shell, permit journey and report-issue templates in `src/patterns/`, growing incrementally. |
| **Storybook** | Component development and verification surface, hosted with the docs under `/storybook/`. |
| **Documentation site** | `docs-site/`, generated from component and pattern metadata, at [civic-ds.vercel.app](https://civic-ds.vercel.app/). |
| **Evidence** | Process evidence in `evidence/`, including historical design work. Design-file realization is out of scope (SB-0143). |

### Principles

- **Task-first.** Navigation and patterns serve real civic tasks, not organizational charts.
- **Journeys before atoms.** Components are designed against service journeys, including errors, handoffs and recovery.
- **Tokens are the contract.** Government identity lives in a brand/token layer, not in component code.
- **Accessibility evidence.** The universal target is WCAG 2.2 AA; each component documents keyboard behavior, limits and testing.
- **Localization and RTL readiness.** Foundations use logical properties and direction-agnostic naming.
- **Neutral core, themed adopters.** A small city and a national portal use the same components and their own tokens.
- **Open and license-clean.** No government seals, restricted fonts or unverified third-party assets.

## Quick start

Install the package and load the foundations before using any component:

```sh
npm install @usesketchbook/civic-ds
```

```js
import '@usesketchbook/civic-ds';
import '@usesketchbook/civic-ds/tokens.css';
import '@usesketchbook/civic-ds/fonts.css';
```

Develop or rebuild the system from source:

```sh
git clone https://github.com/Davecelot/civic-ds.git
cd civic-ds
npm ci
npm run storybook   # Develop and review components
npm run check       # Run the Sketchbook quality checks
```

Other commands:

```sh
npm run generate         # Rebuild generated outputs
npm run typecheck
npm run lint
npm run build-storybook
npm run test:component   # Playwright component and accessibility tests
npm run docs:dev         # Serve the documentation site during development
npm run docs:build       # Build the public documentation site
```

## How it works

Coded outputs are generated through the Sketchbook workflow: contracts, behavior specs, Storybook and the documentation site. Edit the source that owns the change, then rebuild.

```mermaid
flowchart LR
  S["Edit a source<br/>brand · tokens · contract · decision"] --> G["Rebuild<br/>npm run generate"]
  G --> K{"Sketchbook checks<br/>+ behavior tests"}
  K -- fail --> S
  K -- pass --> O["Outputs<br/>CSS · components · Storybook · docs"]
```

A new component follows the contract-first path: contract and plan, human approval at the planning gate, tests first, implementation, then verification and review before promotion. Approvals and audit sign-offs stay human.

| You edit | The harness generates | Never edit |
| --- | --- | --- |
| `brand.config.json` | Foundation tokens | `spec/tokens/interface.json` |
| `spec/tokens/semantic/*` | Light and dark theme variables | `generated/**` |
| `spec/components/<name>/contract.json` | Component styles, docs, stories | `src/components/*/*.styles.ts`, `src/index.ts` |

<details>
<summary><b>Components (44)</b></summary>

Accordion, Alert, Aspect Ratio, Avatar, Badge, Breadcrumb, Button, Button Group, Card, Checkbox, Collapsible, Command, Date Input, Dialog, Direction, Empty, Error Summary, Field, File Upload, Illustration, Input, Input Group, Item, Kbd, Label, Native Select, Pagination, Progress, Radio Group, Scroll Area, Separator, Sidebar, Skeleton, Slider, Spinner, Stepper, Summary List, Switch, Table, Tabs, Textarea, Toggle, Toggle Group, Typography.

</details>

<details>
<summary><b>Repository layout</b></summary>

```text
brand.config.json      Foundations configuration
brand/                 Demonstration brand assets
spec/                  Component contracts, tokens, registry, approvals, portable evidence
src/components/        Web Components source
src/patterns/          Kits and page patterns
src/stories/           Storybook stories and component docs
playwright/            Behavior and accessibility tests
.storybook/            Storybook configuration
docs-site/             Public documentation site
docs/                  Harness documentation and workflow guidance
generated/             Rebuilt outputs; do not edit by hand
evidence/              Process evidence; not required by adopters
```

Sketchbook treats `spec/` as the source of truth. Contracts, approvals and portable evidence stay in the product so adopters can reproduce the same quality gates.

</details>

## Roadmap

**Current: `0.4.0` (beta / first public npm package)**

- Foundations and the Saint-Oradoux demonstration brand.
- P0 civic components for navigation, forms, feedback, content and handoffs.
- P0 templates: site shell, home, service directory/detail, eligibility, application form, review, confirmation, search, alerts, failure pages, cookies/accessibility.
- One complete synthetic permit journey.
- Storybook and the documentation website, hosted together. Design-file realization is out of scope (SB-0143).

**Later**

- Accounts and application status.
- Localized field blocks, filters, maps and appointments.
- News/events, contact, complaints, FAQ, contextual help and open data.
- Consultations, dashboards, Easy Read variants and additional adopter themes.
- Framework wrappers only if adoption proves the need.

## Maintenance

Civic DS is maintained by a single maintainer and **is not open to external contributions**: pull requests are not accepted. The source is available under MIT, so forks are welcome.

- **Issues** are open for bug reports, questions and feedback — see [SUPPORT.md](./SUPPORT.md).
- **Security vulnerabilities** are handled privately through [SECURITY.md](./SECURITY.md); please don't open a public issue for those.
- Component APIs are contract-first and require human approval before implementation; every change passes the Sketchbook checks with behavior, accessibility and documentation updates. [GOVERNANCE.md](./GOVERNANCE.md) describes how decisions are made.

## Demonstration brand

The initial demonstration theme is inspired by **Saint-Oradoux-près-Crocq**, France. It is **unofficial**, uses an original visual identity and does not imply any municipal endorsement. Government seals, official marks, restricted fonts and real citizen data are not used. Demo content combines real public facts (population of 109 per the 2023 INSEE figure, the Communauté de communes Marche et Combraille en Aquitaine EPCI, the Nouvelle-Aquitaine region) with synthetic people, events and services.

## Docs

- [Public documentation](https://civic-ds.vercel.app/) — guides, tokens, components and patterns; Storybook lives under `/storybook/`.
- [Public changelog](https://civic-ds.vercel.app/changelog/) — rendered from `CHANGELOG.md`.
- [Repository harness documentation](./docs/harness.md) for workflow guidance.
- [Decisions](./spec/decisions/DECISIONS.md): why the system is the way it is.
- [Release process](./docs/releases.md): how Civic DS verifies, documents and publishes a release.
- [Changelog](./CHANGELOG.md), [security policy](./SECURITY.md), [support](./SUPPORT.md).

## Licensing

- **Code:** MIT — see [LICENSE](./LICENSE).
- **Original documentation, brand assets and illustrations:** CC BY 4.0 — see [LICENSE-CC-BY-4.0](./LICENSE-CC-BY-4.0) for the text and file-level scope. Covers original docs, original artwork under `brand/` and rebuilt illustration assets under `generated/illustration/assets/`; does not apply to code (MIT) or third-party assets, which keep their own licenses.
- **Third-party assets and dependencies** keep their own licenses and are listed in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- No restricted government fonts or official identity assets are redistributed.
