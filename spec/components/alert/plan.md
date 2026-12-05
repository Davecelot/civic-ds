---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:0a5498b5bb6dddf5a107eb515646acf8ab76e4760b2a22e73baf270bda219887
approved-plan: sha256:932ea3dc13cdcd48a7b9f86e532dd3afd5a8a69193149a186ee5b5256004be3e
---

# Plan: Alert (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-alert` according to `spec/components/alert/contract.json`: A static message box for news people should notice without being interrupted: optional icon, title, description and action (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/alert/contract.json` |
| 2 | `src/components/alert/Alert.ts` |
| 3 | `src/components/alert/AlertTitle.ts` |
| 4 | `src/components/alert/AlertDescription.ts` |
| 5 | `src/components/alert/AlertAction.ts` |
| 6 | `src/components/alert/Alert.scss` |
| 7 | `src/components/alert/Alert.styles.ts` |
| 8 | `src/components/alert/Alert.stories.ts` |
| 9 | `src/components/alert/index.ts` |
| 10 | `playwright/tests/alert/alert.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/alert/alert.behavior.spec.ts`.

- all four elements registered
- neutral is role=status, danger role=alert
- empty alert already has its role; adding content keeps it
- role set before first render, no flicker
- role follows feedback; authored role kept
- border, radius, padding, grid
- icon column geometry with and without icon
- action without an icon: no empty icon column, title at the padding edge
- action at the end spanning both rows
- data-has-icon and data-has-action follow slotted content
- feedback colors in light and dark
- title weight, no truncation
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: status (feedback=neutral) or alert (feedback=danger); an explicit role attribute on the host wins.
- Accessible name: None needed: the content is the message..
- ARIA: host role is set before the first render: status for feedback=neutral, alert for feedback=danger, and follows feedback while the author has not set a role.
- ARIA: an authored role attribute is never overwritten.
- ARIA: icon is decorative: authors mark it aria-hidden.
- ARIA: civic-alert-title is a plain block, not a heading; use a real heading element inside it when the alert belongs in the document outline.
- ARIA: data-has-icon and data-has-action are presentation-only host attributes set from slotchange.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 4.1.3.

## Risks and known drift

- role: the reference implementation sets role=alert on every variant
- title truncation: the reference implementation clamps the title to one line (line-clamp-1); hides content, WCAG 1.4.10
- destructive description color: the reference implementation uses destructive/90; lower contrast, WCAG 1.4.3
- title tracking: the reference implementation uses tracking-tight; no letter-spacing token exists
- action placement: the reference implementation positions the action absolutely

## Open questions

- Q1 (answered): role=alert for every variant (visual reference) or role=status for the default variant? Answer/recommendation: Default is role=status, destructive is role=alert; authored role wins..
- Q2 (answered): Title line-clamp-1 and the description's destructive/90 color? Answer/recommendation: Dropped; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
