# Civic DS — Evidence Workspace

This repository holds process evidence for **Civic DS**, the jurisdiction-neutral, open-source design system being developed in the sibling folder `~/Desktop/civic-ds`.

It intentionally stays separate from the open-source product. Nothing in this workspace is required for adopters to use or understand Civic DS. Public documentation, component contracts, approvals, and machine-readable evidence needed by the Sketchbook workflow live in the product repository.

## What belongs here

- Research notes, benchmark records, and primary-source registers.
- Brand exploration, municipality candidate evidence, licensing decisions, and design direction.
- Accessibility, security, and Figma parity audit records.
- Release and publication evidence.
- Working logs and screenshots.

## What does not belong here

- Source code or component contracts for the design system.
- Public user documentation.
- Generated Sketchbook outputs.
- Confidential personal data, real service data, credentials, or material that cannot be redistributed or reviewed.
- Information presented as public product documentation.

## Workspace structure

```text
research/landscape/          Design-system benchmark and source register
research/pattern-inventory/  Civic pattern/template priorities
research/accessibility/      Universal accessibility and localization baseline
brand/                       Municipality, licensing, and design decisions
design/                      Visual direction and design exploration evidence
governance/                  Charter, release gates, contribution intent
audits/                      Process audit records
releases/                    Per-release evidence
logs/                        Chronological work log
assets/screenshots/          Reference captures
```

## Ground rules

- All research records include source URLs and access dates.
- “Website absent” is always treated as time-sensitive evidence, never proven permanence.
- No government seals, coats of arms, official marks, or restricted fonts are copied.
- Third-party code or design reuse requires a recorded source, license, compatibility decision, and attribution.
- Demos contain synthetic data only and never call real government or payment services.
- The evidence repository may become publicly reviewable later, but only after a licensing and privacy review of its contents.

## Project decisions recorded so far

- Working npm package name: `@civic-ds/core`.
- Demonstration brand inspired by Saint-Oradoux-près-Crocq, Creuse, France; explicitly unofficial.
- First public milestone must include components, templates, and one complete service journey.
- Code licensed MIT; original documentation and Figma assets CC BY 4.0.
- Figma target file key is not tracked in product files. Active Figma integration is deferred (SB-0129); historical design evidence remains in this workspace.
- Product custom-element and CSS prefix: `civic`.
