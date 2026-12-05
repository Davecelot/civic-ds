# Contributing to Civic DS

Thank you for helping build a neutral, accessible design system for public services.

## Ground rules

1. **No government identity assets.** Do not add coats of arms, seals, official logos, flags, restricted government fonts, or jurisdiction-specific imagery to the core.
2. **Keep the core neutral.** Demonstration-brand names, colors, and assets must not leak into component contracts, stories, tests, or examples.
3. **Synthetic data only.** Examples, fixtures, screenshots, and demos must never contain real personal data or call real third-party government, identity, payment, SMS, email, analytics, or captcha services.
4. **Accessibility is a requirement.** Every component needs keyboard behavior, visible focus, contrast, target sizing, RTL, zoom/reflow, reduced-motion, forced-colors, and long-string checks documented and tested.
5. **No hand edits to generated files.** Change the spec, contract, token, or component source, then rebuild.

## Workflow

Civic DS uses Sketchbook’s contract-first workflow.

1. **Contract.** Add or edit `spec/components/<name>/contract.json` and `contract.md`.
2. **Plan.** Write `spec/components/<name>/plan.md`.
3. **Approval.** A person runs:
   ```bash
   npm run sketchbook -- approve <name> --by <your-name>
   ```
4. **Test-first.** Write the Playwright behavior spec and stories, record the red state, implement, record green, and prove the tests are not vacuous with the stub flow.
5. **Evidence.** Run the Sketchbook checks and component tests.
6. **Docs and current outputs.** Update Storybook docs, public guidance, and behavior evidence as required. Design-file work only when design realization is in scope (currently deferred by SB-0129).
7. **Registry.** Keep `spec/registry.json` lifecycle status accurate.

## Commands

```bash
npm run check
npm run test:component
npm run typecheck
npm run lint
npm run generate
npm run storybook
```

## Accessibility target

The universal target is **WCAG 2.2 AA**. Automated checks are necessary but not sufficient; document manual keyboard and assistive-technology coverage. The system helps adopters reach conformance but does not automatically make their complete service compliant.

## Content and localization

- Use plain language.
- Use logical, direction-neutral names.
- Test RTL and long translations.
- Dates, numbers, names, addresses, and currency must be locale-aware.
- Missing translations must not produce blank or bracketed production text.

## Licensing

- Code is MIT.
- Original documentation and any future original design assets are CC BY 4.0.
- Third-party reuse requires a recorded source, license, compatibility decision, and attribution.
- Do not copy code from projects with unclear or restrictive licenses.

## Commit and release

- The pre-commit hook runs `npm run check`.
- Changes that affect public API, tokens, templates, accessibility, or content must update docs and changelog.
- Release proposals go through the governance process and require the full release gate.
