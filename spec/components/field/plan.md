---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:8be0c7911809ef4e9b7b1c758a765fcb28a1c9840231b0e1e4efb8543707e9d7
approved-plan: sha256:f1270794fa3bf5156cfb613f2e1b82382cfbcb1185e5891ff1c01ebbe3b47494
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:e68ec288963b2030d3ca1c3492680ca6835c8cb42c467a22be7d0afbe938aef2
confirmed-by: Davecelot
---

# Plan: Field (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-field` according to `spec/components/field/contract.json`: Layout and grouping for form controls: a labelled row or column of label, control, description and error, plus sets, groups and dividers.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/field/contract.json` |
| 2 | `src/components/field/Field.scss` |
| 3 | `src/components/field/Field.stories.ts` |
| 4 | `src/components/field/Field.styles.ts` |
| 5 | `src/components/field/Field.ts` |
| 6 | `src/components/field/FieldContent.ts` |
| 7 | `src/components/field/FieldDescription.ts` |
| 8 | `src/components/field/FieldError.ts` |
| 9 | `src/components/field/FieldGroup.ts` |
| 10 | `src/components/field/FieldLabel.ts` |
| 11 | `src/components/field/FieldSeparator.ts` |
| 12 | `src/components/field/FieldSet.ts` |
| 13 | `src/components/field/FieldTitle.ts` |
| 14 | `src/components/field/index.ts` |
| 15 | `playwright/tests/field/field.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/field/field.behavior.spec.ts`.

- field set is a native group named by its legend
- native input named and described through wiring
- error joins description only with text
- validation error: aria-invalid and label color
- wiring follows DOM changes
- label click focuses or toggles
- error live region, hidden while empty
- separator text and lines
- vertical/horizontal layout and token gaps
- group gap
- description and title tokens
- DS controls keep their own names
- axe clean (seven stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none.
- Native approach: fieldset (civic-field-set only).
- Accessible name: For a native input, select or textarea inside the field, the field wires aria-labelledby to its civic-field-label and aria-describedby to its civic-field-description and non-empty civic-field-error. civic-input, civic-checkbox and the other DS controls carry their own label, description and error inside their shadow root: they do not need Field for names, because ID references do not cross shadow roots (SB-0009). civic-field-set is a native fieldset named by its legend..
- Keyboard `Tab`: no stops of its own; moves between the controls inside.
- ARIA: civic-field-set: native fieldset with a legend, exposed as a group named by the legend and described by a civic-field-description placed directly in it; a set without a legend warns once.
- ARIA: native control in a civic-field: the field adds its own ids to aria-labelledby and aria-describedby (description, then error when it has text) and sets aria-invalid, keeping ids and an aria-invalid the author set.
- ARIA: civic-field-error: role="alert" so a message that appears is announced.
- ARIA: civic-field-separator lines are aria-hidden; its text stays readable.
- WCAG references: 1.3.1, 1.4.3, 3.3.1, 3.3.2, 4.1.2.

## Risks and known drift

- label element: the visual reference uses a native label with htmlFor; a label in a shadow root cannot reference a light-DOM control
- field role: the visual reference gives each field role=group; an unnamed group is noise, civic-field-set is the named group
- orientation: the visual reference also has a responsive orientation; deferred (Q4)
- legend: the visual reference has a separate legend component; a native legend must be a direct child of the fieldset in the same shadow root

## Open questions

- Q1 (answered): When to use Field and when the control's own label? Answer/recommendation: As recommended; documented in Usage and in anti-patterns..
- Q2 (answered): How does a label in one shadow root name a control in another tree? Answer/recommendation: civic-field wires aria-labelledby, aria-describedby and aria-invalid on its first native control, and re-wires on DOM changes..
- Q3 (answered): How is the legend done? Answer/recommendation: legend prop on civic-field-set..
- Q4 (answered): Responsive orientation? Answer/recommendation: Deferred..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
