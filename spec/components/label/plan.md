---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:0d867a8ec87b98998d900859ab91ad44fbb81e6e53ce9aa77e8a5615f41dfe77
approved-plan: sha256:965567f63226a8c61d41b85d4954847611d842733c47b9c983241ad880ee1c37
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:3d72e7897696769fe76f9024f2e8e5c7192f916c8f7e2ca6f1ac642007ca773d
confirmed-by: Davecelot
---

# Plan: Label (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-label` according to `spec/components/label/contract.json`: A stand-alone text label for a control: it forwards clicks to the control and, where the platform allows, names it.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/label/contract.json` |
| 2 | `src/components/label/Label.ts` |
| 3 | `src/components/label/Label.scss` |
| 4 | `src/components/label/Label.styles.ts` |
| 5 | `src/components/label/Label.stories.ts` |
| 6 | `src/components/label/index.ts` |
| 7 | `playwright/tests/label/label.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/label/label.behavior.spec.ts`.

- look from tokens; icon beside text
- for + native checkbox toggles and focuses; for + text input focuses; wrapped control activated
- for + civic-input (shadow input) focuses the inner input
- native input named through aria-labelledby; existing value kept; cleanup on retarget and removal; late control
- role-bearing custom host named and activated
- disabled dims and forwards nothing; disabled control and inner links left alone
- not focusable; axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none on the host: the name is delivered to the control, not announced as a role.
- Accessible name: The label's text content names the control through aria-labelledby, set on the control (see association rules)..
- ARIA: association: for=<id> (or a wrapped control) finds the control in the label's own tree scope; the click is forwarded to it (focus, then click for non-text controls).
- ARIA: naming: the label gets an id if it has none and the control gets aria-labelledby with that id, appended to any value the author set and removed when the label goes away, changes target or the control is replaced.
- ARIA: shadow DOM: ID references do not cross shadow roots (SB-0009), so naming reaches a control only if its host is the element carrying the role or the native control in the same tree (native input, or a host with its own role); a civic-* control that renders its input inside a shadow root is named by its own label prop, and civic-label then only forwards clicks and adds the visual label.
- ARIA: ElementInternals.labels lists native label elements only: civic-label is not one, so a form-associated control's labels collection does not include it.
- ARIA: not focusable itself; clicks on links or buttons inside the label are not forwarded.
- WCAG references: 1.3.1, 1.4.3, 2.5.3, 3.3.2, 4.1.2.

## Risks and known drift

- naming mechanism: the visual reference renders a native label element; civic-label cannot be one, so ElementInternals.labels does not list it
- shadow-wrapped controls: IDREFs do not cross shadow roots (SB-0009)
- disabled styling: the visual reference dims through peer and group disabled selectors

## Open questions

- Q1 (answered): How does civic-label associate with a control, given IDREFs do not cross shadow roots? Answer/recommendation: As described in accessibility.aria: for or nesting, click forwarding, aria-labelledby on same-tree targets; civic-* controls with an inner shadow input are named by their own label..
- Q2 (answered): Should the label mirror the control's disabled state? Answer/recommendation: A disabled prop; no mirroring..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
