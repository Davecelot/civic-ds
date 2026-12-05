# Governance

Civic DS is maintained as a neutral, open, reproducible design system for public-sector websites.

## Project identity

- The core is jurisdiction-neutral.
- The Saint-Oradoux demonstration theme is unofficial and does not represent or imply municipal endorsement.
- No government seal, official mark, restricted font, or jurisdiction-specific legal content is part of the core.
- Adopters customize through tokens, fonts, icons, imagery, content, and locale packs—not component forks.

## Decision principles

1. **Tasks before org charts.** Civic patterns model real service journeys.
2. **Journeys before components.** Components exist because a service pattern needs them.
3. **Tokens are the customization contract.**
4. **Accessibility is evidence-based.** WCAG 2.2 AA is the universal target; jurisdiction mappings are documentation, not code.
5. **Localization and RTL are architectural.**
6. **License clarity is release-blocking.**
7. **Public documentation is part of the product.**
8. **Process evidence is reproducible but separate from the product.**

## Component lifecycle

- `planned`: intended but not implemented.
- `draft`: contract under development.
- `candidate`: contract approved and tests passing.
- `code-only`: implemented with contract, stories, and behavior tests, but not claimed as a released stable API and not tied to design-file realization.
- `stable`: released with docs, tests, and accessibility evidence.
- `deprecated`: still documented with migration guidance and removal timeline.

The Sketchbook registry enforces this lifecycle. A component must not become stable without a human-approved contract, test-first evidence, documentation, and design-file parity when that output is in scope. Under SB-0129, design-file realization is deferred and the formerly unsupported stable entries are recorded as `code-only`.

## Decision log

Material changes to architecture, tokens, component APIs, accessibility, governance, templates, or release process are recorded in `spec/decisions/DECISIONS.md`. The log is append-only; superseded records are marked, not rewritten.

## Contribution maturity

1. Proposal or issue.
2. Research note or pattern rationale.
3. Contract and plan.
4. Human approval.
5. Test-first implementation.
6. Documentation and current-output parity (Storybook and documentation site; design-file parity only when in scope).
7. Registry promotion.

Maintainers may reject proposals that leak jurisdiction-specific identity into the core, reduce accessibility, add unlicensed assets, or bypass the planning gate.

## Release governance

A release requires the gate described in `README.md` and the contributing guide:

- checks, tests, typecheck, and lint pass;
- accessibility evidence is current;
- RTL and localization checks pass;
- synthetic-data and external-call audit passes;
- license, dependency, and asset review passes;
- security and secret review passes;
- Storybook and documentation builds are complete; design-file parity only when that output is in scope.
- changelog, known limitations, and migration notes are published.
- CI and the local Git hooks pass the same required gates.

## Neutral core and demo brand

- Saint-Oradoux is a demonstration only.
- Its terms are included in Sketchbook’s white-label forbidden-term list as needed.
- Additional demo themes may be added later to prove adopter variety, but always as unofficial synthetic identities.

## Community conduct

Public-service design must respect users, contributors, and communities. `CODE_OF_CONDUCT.md` is the contributor behavior policy. Contributions must avoid cultural appropriation, stereotyping, discriminatory defaults, inaccessible exceptions, or content that would exclude language and ability groups.
