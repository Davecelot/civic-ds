---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:aae5015d5b0ed37713b9b8ac6286d8215a1160417f0b246ca5c7d276e1a0eab9
approved-plan: sha256:919a237f9479ab00b4550f5bd233f6389d27b5c6286275017773e990058f5603
---

# Plan: Breadcrumb (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-breadcrumb` according to `spec/components/breadcrumb/contract.json`: A trail of links showing where the current page sits in a hierarchy, built from a navigation landmark and an ordered list (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/breadcrumb/contract.json` |
| 2 | `src/components/breadcrumb/Breadcrumb.ts` |
| 3 | `src/components/breadcrumb/BreadcrumbList.ts` |
| 4 | `src/components/breadcrumb/BreadcrumbItem.ts` |
| 5 | `src/components/breadcrumb/BreadcrumbLink.ts` |
| 6 | `src/components/breadcrumb/BreadcrumbPage.ts` |
| 7 | `src/components/breadcrumb/BreadcrumbSeparator.ts` |
| 8 | `src/components/breadcrumb/BreadcrumbEllipsis.ts` |
| 9 | `src/components/breadcrumb/Breadcrumb.scss` |
| 10 | `src/components/breadcrumb/Breadcrumb.styles.ts` |
| 11 | `src/components/breadcrumb/Breadcrumb.stories.ts` |
| 12 | `src/components/breadcrumb/index.ts` |
| 13 | `playwright/tests/breadcrumb/breadcrumb.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/breadcrumb/breadcrumb.behavior.spec.ts`.

- all seven elements registered
- navigation landmark named by label
- accessibility tree: one list whose semantic children are exactly the steps
- separators presentation and aria-hidden, absent from the tree
- list and item roles set before first render, no flicker
- current page: disabled, unfocusable link node with aria-current=page
- links with href, tab order, Enter follows
- solid focus ring on keyboard focus only
- link, page and hover colors in light and dark
- ellipsis label read, icon hidden, 36px box
- default 16px chevron and replaced separator
- wrapping, gap 6px and 10px from 640px
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: navigation (landmark) containing a list of listitems.
- Native approach: nav, a.
- Accessible name: label prop as aria-label on the inner nav; link text for links..
- Keyboard `Tab`: moves through the links in order.
- Keyboard `Enter`: follows the focused link.
- ARIA: inner nav has aria-label from label.
- ARIA: list host: role=list; item host: role=listitem; set when the element connects, before it renders.
- ARIA: current page: inner span with role=link, aria-disabled=true and aria-current=page; Chromium drops aria-current from a generic node, so the role is what exposes it (checked in the accessibility tree); it has no href and is not focusable.
- ARIA: separator host: role=presentation and aria-hidden=true, so only items count in the list.
- ARIA: ellipsis: icon hidden, label read as text (not aria-hidden, unlike the reference).
- WCAG references: 1.3.1, 1.4.3, 2.1.1, 2.4.7, 2.4.8, 4.1.2.

## Risks and known drift

- list semantics: reference uses native ol and li, which cannot span custom elements
- separator size: reference icon is 14px; no 14px token
- ellipsis: reference hides the whole ellipsis from assistive technology, including its hidden label
- current page: kept: aria-current on a generic span is not exposed by Chromium's accessibility tree

## Open questions

- Q1 (answered): How do ol and li semantics survive custom element boundaries? Answer/recommendation: Host roles, checked in the accessibility tree by the spec..
- Q2 (answered): Current page: plain span with aria-current, or a disabled link role? Answer/recommendation: role=link with aria-disabled=true and aria-current=page, not focusable..
- Q3 (answered): Ellipsis hidden from assistive technology with a hidden label (reference), or announced? Answer/recommendation: Label is read; icon hidden..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
