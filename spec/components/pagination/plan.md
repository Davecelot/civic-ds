---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:bc23d7b3ef9eb0828f7d9a88b0d5eb9902a4c30c9f004034b22b06b09f63c4a3
approved-plan: sha256:9f0838b53dcff47e9c565f60cef26f381760a05f083bc07f0ac7d74f7c95e648
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:83dd840e6eb186e0676b9d980f696e894eaba72a2a1cd4fc7cfef7709b651544
confirmed-by: Davecelot
---

# Plan: Pagination (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-pagination` according to `spec/components/pagination/contract.json`: Navigation between pages of a long list: a landmark holding page links, previous and next links, and gaps. Seven custom elements.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/pagination/contract.json` |
| 2 | `src/components/pagination/Pagination.ts` |
| 3 | `src/components/pagination/PaginationContent.ts` |
| 4 | `src/components/pagination/PaginationItem.ts` |
| 5 | `src/components/pagination/PaginationLink.ts` |
| 6 | `src/components/pagination/PaginationPrevious.ts` |
| 7 | `src/components/pagination/PaginationNext.ts` |
| 8 | `src/components/pagination/PaginationEllipsis.ts` |
| 9 | `src/components/pagination/Pagination.scss` |
| 10 | `src/components/pagination/Pagination.styles.ts` |
| 11 | `src/components/pagination/Pagination.stories.ts` |
| 12 | `src/components/pagination/index.ts` |
| 13 | `playwright/tests/pagination/pagination.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/pagination/pagination.behavior.spec.ts`.

- navigation landmark, list, listitems; label renames the landmark
- native links with href
- active: aria-current and outlined look from tokens
- previous and next names, visible text, translated labels
- ellipsis aria-hidden, text kept, absent from the accessibility tree
- sizes 36px
- hover tokens
- Tab order, Enter, keyboard-only ring
- forwarded aria-label
- chevrons mirror in rtl
- previous and next named by slotted text without a label; author role kept on content and item
- axe clean

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: navigation.
- Native approach: nav.
- Accessible name: label prop (default "pagination"). Give each pagination on a page a distinct label..
- Keyboard `Tab`: moves through the links in order.
- Keyboard `Enter`: follows the focused link.
- ARIA: root: native nav landmark with aria-label.
- ARIA: content: role=list; item: role=listitem (set on the hosts, which resolve across the shadow roots in the flat tree).
- ARIA: link: native a; the current page has aria-current="page".
- ARIA: previous and next: named by the slotted text when no label is set (WCAG 2.5.3 label in name); an explicit label becomes the aria-label; with no slotted text the name is "Go to previous page" / "Go to next page".
- ARIA: ellipsis: aria-hidden, decorative; "More pages" stays in the DOM as visually hidden text.
- ARIA: civic-pagination-content and civic-pagination-item set role=list and role=listitem only when the author set no role.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.4.3, 2.4.7, 2.5.3, 2.5.8, 4.1.2.

## Risks and known drift

- link implementation: the visual reference composes its Button; civic-button cannot forward aria-current to its inner link
- active outline: the visual reference uses the border color, which is below 3:1 (WCAG 1.4.11)
- focus ring: the visual reference uses a translucent ring
- active link hover: same as the reference

## Open questions

- Q1 (answered): Reuse civic-button with href for the links? Answer/recommendation: No: civic-button forwards only aria-label, so aria-current="page" would sit on a generic host. The link renders its own anchor with the same look from pagination tokens..
- Q2 (answered): Are the ellipsis words read by assistive technology? Answer/recommendation: No: the element is aria-hidden; "More pages" stays as visually hidden text in the DOM..
- Q3 (answered): List semantics across shadow roots? Answer/recommendation: role=list and role=listitem on the content and item hosts; the flat tree puts the link inside the item..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
