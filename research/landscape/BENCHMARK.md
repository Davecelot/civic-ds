# Design-system benchmark

Research date: 5 December 2026.  
Discovery source: [Supernova — Top 10 government design systems](https://www.supernova.io/blog/top-10-government-design-systems-enhancing-digital-public-services?utm_medium=organic&utm_source=brave). Claims below were checked against official documentation or repositories wherever practical.

## Conclusion

The strongest product is not a fork of any single system. Mature public-sector design systems converge on:

- semantic tokens as the reuse and customization contract;
- one framework-neutral implementation layer, increasingly Web Components;
- a separate public documentation site;
- patterns, templates, and content guidance as first-class deliverables;
- accessibility and release evidence published alongside the system.

The clearest opportunity for Civic DS is combining that convergence with **license-clean assets**, **RTL and localization readiness**, **governance-neutral design**, and **Sketchbook’s repeatable contract/approval/test/evidence workflow**.

## Benchmark table

| System | Delivery model | Key lesson for Civic DS | Reuse posture |
|---|---|---|---|
| [GOV.UK Design System](https://design-system.service.gov.uk/) — [code](https://github.com/alphagov/govuk-frontend) | npm HTML/Sass/Nunjucks; separate docs site | Strongest research-backed service patterns, content guidance, error recovery, and “when not to use” documentation. Separate code and docs. | MIT code; Crown/OGL docs; GOV.UK Transport font restricted. Use patterns and methodology, not visual identity or font. |
| [Helsinki HDS](https://hds.hel.fi/) — [code](https://github.com/City-of-Helsinki/helsinki-design-system) | Tokens/core/React monorepo; Storybooks; municipal visual identity | Tokens as the reuse boundary; strong city-scale art direction; top-task navigation and language tiers. | MIT code; Figma kit CC BY 4.0; Helsinki Grotesk restricted. Design inspiration plus architecture model; do not redistribute font. |
| [Obelisco V2](https://gcba.github.io/Obelisco-V2/) — [code](https://github.com/gcba/Obelisco-V2) | Bootstrap 5 CSS library; Spanish-first civic docs | Useful Spanish-language content and template presentation; municipal service vocabulary. | No root LICENSE file was verified during research. Treat as inspiration-only until clarified. |
| [DESY — Gobierno de Aragón](https://desy.aragon.es/) | Vite, Tailwind 4, Nunjucks plus Angular and Ionic; GOV.UK Frontend lineage | Excellent pattern taxonomy and broad portal/webapp/email/document template coverage for a mid-size public administration. | EUPL-1.2 code/examples; Figma community library. Adaptation and attribution possible; not a wholesale Web Components base. |
| [UAE AEGov DS v4](https://designsystem.gov.ae/) — [current repo](https://github.com/TDRA-ae/aegov-designsystem) | Stencil Web Components with React/Vue/Angular wrappers; v4 supersedes archived v3 | Strongest bilingual/RTL benchmark: `dir`-driven layout, per-script typography, entity token theming, blocks and patterns. | Package declares MIT, but root LICENSE missing during research. Do not copy code without clearance; RTL model is excellent prior art. |
| [USWDS](https://designsystem.digital.gov/) — [code](https://github.com/uswds/uswds) | Core package, Sass tokens, templates; Elements Web Components direction | Strong token vocabulary, trust components, forms guidance, accessibility, and Web Components migration rationale. | Public domain/CC0 posture with some asset exceptions. Strong architecture reference. |
| [NL Design System](https://nldesignsystem.nl/) — [Utrecht](https://github.com/nl-design-system/utrecht) | Federated organization repos; shared token vocabulary; template repo model | Best white-label/federation model: shared vocabulary, organization-specific themes, contribution maturity, adoption without forking components. | Open by repo. Architecture model to generalize, not a single installable system. |
| [SGDS Singapore](https://www.designsystem.tech.gov.sg/) — [Web Components repo](https://github.com/GovTechSG/sgds-web-component) | Lit Web Components; docs; tokens | Confirms Lit-based Web Components are viable in a government context. | MIT. Good implementation precedent. |
| [Design System Italia](https://designers.italia.it/design-system/) | Bootstrap Italia plus new Web Components Dev Kit; Figma/tokens | Shows migration path from CSS framework to Web Components and open Figma/token publishing. | BSD and open design assets. Useful reference. |
| [NSW Design System](https://designsystem.nsw.gov.au/) | Web, Storybook, templates, Figma kit | Excellent homepage, search/no-results, map/location, and Easy Read template gallery. Template-first thinking. | Open system. Template and state coverage model. |
| [DSFR](https://www.systeme-de-design.gouv.fr/) — [code](https://github.com/GouvernementFR/dsfr) | Official French government system; mandatory adoption | Strong example of identity-driven governance, but restrictive reuse terms. | Inspiration only. Do not base our system on it. |
| [GOLD Design System, Australia](https://designsystemau.org/) | Community continuation after official program ended | Governance continuity and community stewardship lesson for a multi-stakeholder open project. | Study governance; not a live implementation model. |

## Convergence points

1. **Tokens are the contract.** Adopter identity must live in token and brand layers, not component code.
2. **Web Components are an emerging public-sector solution.** SGDS, UAE v4, and Italy’s Dev Kit support the direction; USWDS has a documented migration rationale.
3. **Documentation should be separate but continuous.** Storybook is a developer surface; the public docs site explains service design, content, and adoption.
4. **Patterns and templates are product deliverables.** Components alone are insufficient for real service journeys.
5. **Accessibility evidence must be explicit.** Component accessibility contracts, testing methods, known limitations, and statements matter.
6. **Governance determines survival.** Systems tied to one team, vendor, or program can stall; Civic DS should design for external contribution and neutral stewardship.
7. **No system cleanly pairs modern Web Components with license-clean cross-jurisdiction branding.** This is our differentiation.

## Explicit cautions

- “Open” or public does not guarantee redistribution rights.
- Restricted fonts, official marks, seals, flags, and government identity assets are not reusable.
- Accessibility claims do not transfer automatically to adopters; the system supports but does not confer compliance.
- Website-absence findings and live repository status are time-sensitive; recheck before public release.
- Localized legal content must remain jurisdiction-specific in the documentation layer, not encoded into the neutral core.

## Differentiators for Civic DS

1. License-clean neutral core plus an original demonstration brand.
2. Lit Web Components with semantic tokens and logical-property RTL foundations.
3. Government journey patterns, templates, and failure states as first-class outputs.
4. Machine-readable component contracts and repeatable evidence through Sketchbook.
5. Separate but reproducible process evidence for audits and governance.
