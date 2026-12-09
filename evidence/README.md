# Civic DS — Evidence

This directory holds process evidence for **Civic DS**, the jurisdiction-neutral, open-source design system whose product code lives in this repository. It was merged from a separate sibling workspace in SB-0130.

It is process evidence, not product documentation: nothing here is required for adopters to use or understand Civic DS. Public documentation, component contracts, approvals, and machine-readable evidence needed by the Sketchbook workflow live in the product repository outside `evidence/`.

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
evidence/research/landscape/          Design-system benchmark and source register
evidence/research/pattern-inventory/  Civic pattern/template priorities
evidence/research/accessibility/      Universal accessibility and localization baseline
evidence/brand/                       Municipality, licensing, and design decisions
evidence/design/                      Visual direction and design exploration evidence
evidence/governance/                  Charter, release gates, contribution intent
evidence/audits/                      Process audit records
evidence/releases/                    Per-release evidence
evidence/logs/                        Chronological work log
evidence/assets/screenshots/          Reference captures
```

## Ground rules

- All research records include source URLs and access dates.
- “Website absent” is always treated as time-sensitive evidence, never proven permanence.
- No government seals, coats of arms, official marks, or restricted fonts are copied.
- Third-party code or design reuse requires a recorded source, license, compatibility decision, and attribution.
- Demos contain synthetic data only and never call real government or payment services.
- The evidence contents may become publicly reviewable, but only after a licensing and privacy review; until then, keep synthetic-only content and no official marks.

## Project decisions recorded so far

- Working npm package name: `@civic-ds/core` (historical candidate; superseded by SB-0142).
- Public npm beta package: `@usesketchbook/civic-ds@0.4.0` under the existing Sketchbook scope (SB-0142).
- Demonstration brand inspired by Saint-Oradoux-près-Crocq, Creuse, France; explicitly unofficial.
- First public milestone must include components, templates, and one complete service journey.
- Code licensed MIT; original documentation and Figma assets CC BY 4.0.
- Figma target file key is not tracked in product files. Active Figma integration is deferred (SB-0129); historical design evidence remains in this workspace.
- Product custom-element and CSS prefix: `civic`.
