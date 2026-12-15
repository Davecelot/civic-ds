---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:70732df330d21d16fb859fa1df894b94f3379c3233f4619809e98c8588f1c0ad
approved-plan: sha256:ec3f982cc3453306cb24f81429d16b012d96a23f9689852e35c91cf9d868051e
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:f487f35d80ce84083c0318e7676702c182451a6b8ba13986fae003707bc9acee
confirmed-by: Davecelot
---

# Plan: Item (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-item` according to `spec/components/item/contract.json`: A flexible row for a piece of content with optional media, title, description and actions, usable alone, as a link, or in a list (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/item/contract.json` |
| 2 | `src/components/item/Item.ts` |
| 3 | `src/components/item/ItemGroup.ts` |
| 4 | `src/components/item/ItemSeparator.ts` |
| 5 | `src/components/item/ItemMedia.ts` |
| 6 | `src/components/item/ItemContent.ts` |
| 7 | `src/components/item/ItemTitle.ts` |
| 8 | `src/components/item/ItemDescription.ts` |
| 9 | `src/components/item/ItemActions.ts` |
| 10 | `src/components/item/ItemHeader.ts` |
| 11 | `src/components/item/ItemFooter.ts` |
| 12 | `src/components/item/Item.scss` |
| 13 | `src/components/item/Item.styles.ts` |
| 14 | `src/components/item/Item.stories.ts` |
| 15 | `src/components/item/index.ts` |
| 16 | `playwright/tests/item/item.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/item/item.behavior.spec.ts`.

- all ten elements registered
- default layout, padding, gap, radius, transparent border
- variant and size reflect; small padding and gap
- tertiary border and muted surface in light and dark
- plain row is a div, no link, no role
- href renders a native link named by the row text; Enter follows
- solid focus ring and border for keyboard focus only
- hover tint on links only
- group is a list of listitems in the accessibility tree; separator presentational
- standalone item has no role; roles set before first render
- separator rule
- media frames (icon 32px, image 40px, primary)
- media moves to the top while a description exists
- second content block does not grow
- title weight, description muted and unclamped
- actions, header and footer layout
- description links underlined
- empty href renders no link; moving an item in or out of a group updates its role
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none for a standalone item; listitem when its parent is civic-item-group; link when href is set (native a).
- Native approach: a.
- Accessible name: The row's text content, for an item with href (the link's name is everything inside it)..
- Keyboard `Tab`: focuses an item with href.
- Keyboard `Enter`: follows the link.
- ARIA: civic-item-group host: role=list; civic-item inside it: role=listitem, both set when the element connects; an item moved in or out of a group gains or loses the listitem role it was given (an author role is never touched).
- ARIA: civic-item-separator: role=presentation, so a list has only listitem children.
- ARIA: href: the whole row is one native link, so nested interactive controls should not be placed inside it.
- ARIA: data-has-description and data-fixed are presentation-only attributes set by civic-item.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 4.1.2.

## Risks and known drift

- focus ring: reference uses a ring at half strength, which falls below 3:1
- description clamp: reference clamps it to two lines, hiding content (WCAG 1.4.10)
- list semantics: reference sets role=list on the group only and uses a separator with role separator
- separator: reference composes its Separator component
- link rows: reference renders any element through asChild

## Open questions

- Q1 (answered): How does a row become a link without a render-as-child mechanism? Answer/recommendation: href renders <a part="item">..
- Q2 (answered): List semantics: who is the list and who are the items? Answer/recommendation: As recommended; checked in the accessibility tree..
- Q3 (answered): Two-line description clamp? Answer/recommendation: Dropped; logged as drift..
- Q4 (answered): Sibling rule: a second content block does not grow. Answer/recommendation: data-fixed from slotchange..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
