---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:cd5be2c1e53b2a05403954969c36408535dcb782921fbfbfdb37502e43457158
approved-plan: sha256:7d1a7e4ccb9f6db288dbf6d4d9899de899aa3c17edc585b96da5bfbbfe721557
---

# Plan: Accordion (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-accordion` according to `spec/components/accordion/contract.json`: Sections behind headings: people open only the parts they need, which keeps long pages short. Four custom elements share state through context.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/accordion/contract.json` |
| 2 | `src/components/accordion/Accordion.ts` |
| 3 | `src/components/accordion/AccordionItem.ts` |
| 4 | `src/components/accordion/AccordionTrigger.ts` |
| 5 | `src/components/accordion/AccordionContent.ts` |
| 6 | `src/components/accordion/context.ts` |
| 7 | `src/components/accordion/Accordion.scss` |
| 8 | `src/components/accordion/Accordion.styles.ts` |
| 9 | `src/components/accordion/Accordion.stories.ts` |
| 10 | `src/components/accordion/index.ts` |
| 11 | `playwright/tests/accordion/accordion.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/accordion/accordion.behavior.spec.ts`.

- heading around a native button named by its text; level prop
- single: opening closes others; collapsible closes the open item
- non-collapsible single: open trigger aria-disabled, stays open
- multiple: value list reflects
- change detail, bubbles, composed, not fired for code changes; a slotted control's change has no detail
- Arrow Up/Down wrap, Home/End, tab order intact
- Enter/Space toggle
- disabled item skipped; disabled accordion dims every trigger
- ariaControlsElements and region named by trigger (accessibility tree)
- chevron rotation
- focus ring keyboard-only in token color
- height transition from token; none under reduced motion
- content or trigger added later is wired (aria-controls, region name)
- level clamped to 2-6; whitespace in an item value warns once
- forced colors: chevron color
- axe clean (five states)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: heading + button per item; region per open panel.
- Native approach: button.
- Accessible name: Trigger text. The panel is named by its trigger..
- Keyboard `Enter`: toggle the focused item.
- Keyboard `Space`: toggle the focused item.
- Keyboard `ArrowDown`: focus the next enabled trigger, wrapping to the first.
- Keyboard `ArrowUp`: focus the previous enabled trigger, wrapping to the last.
- Keyboard `Home`: focus the first enabled trigger.
- Keyboard `End`: focus the last enabled trigger.
- Keyboard `Tab`: every enabled trigger stays in the tab order.
- ARIA: trigger: native button inside an element with role=heading and aria-level (level prop, default 3).
- ARIA: trigger: aria-expanded mirrors the item; aria-controls through ariaControlsElements to the content host (resolves from a shadow root to the light DOM above it).
- ARIA: selection=single without collapsible: the open item's trigger has aria-disabled=true.
- ARIA: content: role=region named by its trigger through ElementInternals ariaLabelledByElements (ID references would not cross shadow roots); aria-label with the trigger text where the property is unsupported.
- ARIA: closed content is visibility:hidden after the animation, so it is neither focusable nor read.
- ARIA: the chevron is aria-hidden.
- ARIA: aria-controls and the region's aria-labelledby are re-resolved when a trigger or content is added or removed later.
- ARIA: heading level is clamped to 2-6 (a non-number falls back to 3).
- ARIA: item values must not contain whitespace (the accordion value is space-separated); a console warning fires once per item otherwise.
- ARIA: forced colors: the chevron takes ButtonText.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.3.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- focus ring: the visual reference uses a translucent ring below 3:1 (WCAG 1.4.11)
- keyboard: added to the reference's markup following the APG; plain focus management, not the roving-focus controller, because triggers must stay in the tab order
- panel role: ElementInternals ariaLabelledByElements; aria-label copy of the trigger text where unsupported

## Open questions

- Q1 (answered): How is value expressed for selection=multiple? Answer/recommendation: A space-separated string in the attribute; the event detail carries a string[]..
- Q2 (answered): Roving tabindex or all triggers in the tab order? Answer/recommendation: All triggers stay in the tab order and arrows add shortcuts (APG accordion); plain focus management, not the roving-focus controller..
- Q3 (answered): Heading level? Answer/recommendation: A level prop on the trigger (default 3) rendered as role=heading with aria-level..
- Q4 (answered): Event name? Answer/recommendation: value-change, not change, so native change events from controls inside the content are not confused with it..
- Q5 (answered): Open item of a non-collapsible single accordion? Answer/recommendation: Keep its trigger focusable with aria-disabled=true (APG)..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
