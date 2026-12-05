---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:6945139592ef5c46af917e911e67d436c959e323f4ecc39594d79d7d21a0f4e5
approved-plan: sha256:bdbd8afdd784204b9eece712d4941d475f077a865d2c54c0304073d831a19ee6
---

# Plan: Tabs (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-tabs` according to `spec/components/tabs/contract.json`: Switches between panels of related content, one visible at a time, with a row or column of tabs. Four custom elements share state through context.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/tabs/contract.json` |
| 2 | `src/components/tabs/Tabs.ts` |
| 3 | `src/components/tabs/TabsList.ts` |
| 4 | `src/components/tabs/TabsTrigger.ts` |
| 5 | `src/components/tabs/TabsContent.ts` |
| 6 | `src/components/tabs/context.ts` |
| 7 | `src/components/tabs/Tabs.scss` |
| 8 | `src/components/tabs/Tabs.styles.ts` |
| 9 | `src/components/tabs/Tabs.stories.ts` |
| 10 | `src/components/tabs/index.ts` |
| 11 | `playwright/tests/tabs/tabs.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/tabs/tabs.behavior.spec.ts`.

- tablist, tab and panel roles; only the selected panel displayed
- value selects; first enabled tab by default
- click selects
- change detail, bubbles, composed, not for code changes; a slotted control's change has no detail
- one tab stop; Tab reaches the panel
- arrows wrap and select, disabled skipped, Home/End
- disabled tab
- manual activation with Enter and Space
- vertical orientation keys and aria-orientation
- right-to-left reverses the arrows
- ariaControlsElements and panel name in the accessibility tree
- list variants from tokens (track, indicator)
- focus ring keyboard-only in token color
- author role on the list kept; value naming no enabled tab falls back to the first enabled tab; late-added tab or panel is wired
- forced colors: selected tab and line indicator
- axe clean (five stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: tablist, tab and tabpanel.
- Native approach: button.
- Accessible name: Tab text. A panel is named by its tab. Name the tab list with aria-label when the context does not..
- Keyboard `Tab`: enters the list on the selected tab, then moves to the selected panel.
- Keyboard `ArrowRight`: next enabled tab (previous in right-to-left); wraps.
- Keyboard `ArrowLeft`: previous enabled tab (next in right-to-left); wraps.
- Keyboard `ArrowDown`: next enabled tab in a vertical list.
- Keyboard `ArrowUp`: previous enabled tab in a vertical list.
- Keyboard `Home`: first enabled tab.
- Keyboard `End`: last enabled tab.
- Keyboard `Enter`: select the focused tab (manual activation).
- Keyboard `Space`: select the focused tab (manual activation).
- ARIA: list: role=tablist and aria-orientation set as host attributes (following orientation), unless the author set a role, which is kept.
- ARIA: tab: native button with role=tab, aria-selected, one tab stop (roving tabindex, applied to the inner button).
- ARIA: tab: aria-controls through the ariaControlsElements property (an element reference from a shadow root to the light DOM above it resolves; an ID would not).
- ARIA: panel: role=tabpanel as a host attribute, named by its tab with ElementInternals ariaLabelledByElements; where unsupported the tab text is copied into aria-label.
- ARIA: panel: tabindex=0 so a panel with no focusable content is reachable by keyboard.
- ARIA: inactive panels are display:none.
- ARIA: references between tabs and panels (aria-controls, ariaLabelledByElements) are re-resolved whenever tabs or panels are added, removed or change value.
- ARIA: a value that names no enabled tab (empty, unknown, disabled) selects the first enabled tab.
- ARIA: forced colors: the selected tab of the primary variant is Highlight on HighlightText; the line variant draws its indicator in Highlight.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- focus ring: the visual reference uses a translucent ring plus border; changed for WCAG 1.4.11
- inactive tab text: the visual reference uses foreground in light and muted-foreground in dark
- selected tab in dark mode: the reference uses an input-tinted fill and a border in dark
- tab height: the reference subtracts 1px for its transparent border
- tab focus: keeps the generic host free of tabindex so axe sees tab as an owned child of tablist
- roles: aria-label copy of the tab text where the property is unsupported
- selected indicator: the visual reference marks the selected tab with a light fill and shadow only (about 1.3:1 in dark); the selected pill also gets a 3:1 input-colored border in the default variant; the line variant keeps its indicator (WCAG 1.4.11)

## Open questions

- Q1 (answered): Which element carries tabindex for roving focus? Answer/recommendation: The inner button. The roving-focus controller works on the civic-tabs-trigger hosts (so retargeted key events match), and the host's tabIndex accessor forwards to its button; a tabindex on the generic host breaks the tablist/tab ownership check in axe..
- Q2 (answered): Cross-root references between tab and panel? Answer/recommendation: ariaControlsElements on the tab button; ElementInternals ariaLabelledByElements on the panel, with an aria-label copy as fallback..
- Q3 (answered): Manual activation? Answer/recommendation: Offer it as the activation prop; automatic is the default..
- Q4 (answered): Event name? Answer/recommendation: value-change, so native change events from controls inside a panel are not confused with it..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
