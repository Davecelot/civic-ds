---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:7f432fc77a6c5bd891423c0fad504af6481dbe4718afb968322722e56d581dd6
approved-plan: sha256:25535590b7168b6385018dce3bec9e71d28b95445c38fe0c51e0d02f99f08cab
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:c9825708979e041380bfaf2eb0258349f4f6bbf8754a6adcd6379d1ed75d6052
confirmed-by: Davecelot
---

# Plan: ScrollArea (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-scroll-area` according to `spec/components/scroll-area/contract.json`: A region that scrolls its content natively, with themed thin scrollbars and keyboard access when there is something to scroll to.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/scroll-area/contract.json` |
| 2 | `src/components/scroll-area/ScrollArea.ts` |
| 3 | `src/components/scroll-area/ScrollBar.ts` |
| 4 | `src/components/scroll-area/ScrollArea.scss` |
| 5 | `src/components/scroll-area/ScrollArea.styles.ts` |
| 6 | `src/components/scroll-area/ScrollArea.stories.ts` |
| 7 | `src/components/scroll-area/index.ts` |
| 8 | `playwright/tests/scroll-area/scroll-area.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/scroll-area/scroll-area.behavior.spec.ts`.

- native vertical scrolling by default
- civic-scroll-bar chooses axes, updates when removed
- scrollable: focus stop and region named by label
- nothing to scroll: no tabindex, no region
- overflow re-checked on content growth and shrink
- overflow still detected after the element is moved in the DOM
- Tab focus, arrow/Page/End scrolling, keyboard-only ring
- thin scrollbar and thumb color from token
- one-time missing-label warning
- axe clean (four stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: region while scrollable, otherwise none.
- Accessible name: label prop. Without a label the viewport stays focusable but is not exposed as a region, and a console warning fires once per element..
- Keyboard `Tab`: focus the viewport while it can scroll.
- Keyboard `ArrowUp`: scroll up (native).
- Keyboard `ArrowDown`: scroll down (native).
- Keyboard `ArrowLeft`: scroll left (native).
- Keyboard `ArrowRight`: scroll right (native).
- Keyboard `PageUp`: scroll one page up (native).
- Keyboard `PageDown`: scroll one page down (native).
- Keyboard `Home`: scroll to the start (native).
- Keyboard `End`: scroll to the end (native).
- ARIA: viewport: tabindex=0, role=region and aria-label only while content overflows, so every scrollable area can be reached and operated without a mouse (WCAG 2.1.1).
- ARIA: a resize observer re-evaluates overflow when the viewport or the content changes size; it is re-attached when the element is moved in the DOM.
- ARIA: scrollbars are native, styled with scrollbar-width and scrollbar-color.
- WCAG references: 1.4.4, 1.4.10, 1.4.11, 2.1.1, 2.4.7, 4.1.2.

## Risks and known drift

- scrollbars: the visual reference draws its own scrollbar parts; native bars keep wheel, touch, drag and keyboard behavior
- thumb color: the visual reference uses the border color, below 3:1 (WCAG 1.4.11)
- keyboard: the reference has no keyboard stop (WCAG 2.1.1)
- scrollbar thickness: CSS offers keywords only, so no dimension token applies

## Open questions

- Q1 (answered): Custom scrollbar elements or native scrollbars? Answer/recommendation: Native, so wheel, touch, drag and keyboard stay the browser's; style with scrollbar-width and scrollbar-color. civic-scroll-bar only declares the axis..
- Q2 (answered): How do keyboard users reach the content? Answer/recommendation: The viewport gets tabindex=0 and role=region with an aria-label while it overflows..
- Q3 (answered): Scrollbar thumb color? Answer/recommendation: color.input (3:1 on the background); the reference's border color is too light for WCAG 1.4.11..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
