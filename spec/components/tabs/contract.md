---
component: Tabs
status: code-only
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: shadcn/ui (visual reference and names), WAI-ARIA APG Tabs pattern
---

# Tabs

> Switches between panels of related content, one visible at a time. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Offer peer views of the same subject on one page. If choosing a tab changes the page or the URL, use links instead.

## 2. Anatomy
Four elements: `civic-tabs` (layout and selected value, part `root`), `civic-tabs-list` (tablist, part `list`, `variant`), `civic-tabs-trigger` (native button with `role="tab"`, part `trigger`), `civic-tabs-content` (tabpanel, part `panel`).

## 3. Props / API
| Element | Prop | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `civic-tabs` | `value` | text | "" | selected tab; empty selects the first enabled one |
| `civic-tabs` | `orientation` | horizontal, vertical | horizontal | list direction and arrow keys |
| `civic-tabs` | `activation` | automatic, manual | automatic | select on focus, or on Enter/Space |
| `civic-tabs` | event `change` | detail `{ value: string }` | | after a person picks another tab; a slotted control's own `change` also bubbles here: check `event.target === host` |
| `civic-tabs-list` | `variant` | primary, line | primary | filled track, or transparent with an indicator |
| `civic-tabs-trigger` | `value`, `disabled` | text, boolean | "", false | pairs with the panel of the same value |
| `civic-tabs-content` | `value` | text | "" | the tab this panel belongs to |

## 4. Variant matrix
`variant` (primary, line) × `orientation` (horizontal, vertical).

## 5. Roles and color
Track `muted`; inactive tab text `muted-foreground`; selected tab `background` with `foreground` text, a small shadow and a 1px `input` border (3:1 against the track, so the selection does not rest on the fill, WCAG 1.4.11); line variant uses a `foreground` indicator; ring `ring`.

## 6. States
selected, hover (text moves toward `foreground`), focus-visible (3px solid ring on a tab or on a panel), disabled (opacity 0.5).

**Motion (SB-0137 amendment, 2026-12-07).** Line variant: the selected tab's indicator fades in (opacity) over `tabs.transition-duration` (`motion.duration.fast`) on `motion.easing.standard`; the previous indicator disappears at once. Primary variant: the existing colour, background and shadow fade is unchanged. No sliding indicator (Q5). Under `prefers-reduced-motion: reduce` the change is instant.

## 7. Dimensions and layout
List height 36px with a 3px inset, track radius 10px, tab radius 8px, tab padding 8px by 4px, icon 16px. The root stacks list and panel with an 8px gap (a row when vertical).

## 8. Typography
14px, weight 500, from the control type tokens.

## 9. Accessibility
- The list has `role="tablist"` and `aria-orientation` as host attributes (an author `role` is kept); each tab is a native button with `role="tab"` and `aria-selected`.
- One tab stop: the selected tab. Arrow keys move focus (reversed in right-to-left), Home and End jump; with automatic activation the focused tab is selected. Disabled tabs are skipped.
- `aria-controls` uses `ariaControlsElements`; the panel is named by its tab through `ariaLabelledByElements`, or an `aria-label` copy where unsupported. ID references cannot cross shadow roots, element references from the inside outward can.
- References between tabs and panels are re-resolved when tabs or panels are added, removed or change `value`. A `value` that names no enabled tab selects the first enabled tab.
- Forced colors: the selected tab of the primary variant is `Highlight` on `HighlightText`; the line variant draws its indicator in `Highlight`.
- The panel is focusable (`tabindex="0"`); inactive panels are `display: none`.
- The indicator fade is presentational: `aria-selected` and the panel switch change at once; none under reduced motion (WCAG 2.3.3).

## 10. Usage
### Behavior
Selecting a tab shows its panel and hides the rest. `change` fires for people's actions only, on the host; a `change` from a form control inside a panel bubbles too, with another target and no detail.
### Composition
`civic-tabs` > `civic-tabs-list` > `civic-tabs-trigger`, then one `civic-tabs-content` per tab.
### Choosing the props
Use `line` for lightweight sub-navigation, `vertical` for side lists, `manual` when showing a panel is costly.
### Do / Don't
- Do keep labels short and unique. Do not put controls inside a tab.

## Realizations
### Figma
Deferred (SB-0129). The active coded-output scope does not claim a Figma realization. Historical design work remains available in the evidence workspace but is not a current deliverable.
### Web
Complete. src/components/tabs/Tabs.ts, src/components/tabs/TabsList.ts, src/components/tabs/TabsTrigger.ts, src/components/tabs/TabsContent.ts, src/components/tabs/context.ts. Parts: root, list, trigger, panel.
### Coverage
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
- axe clean (five stories)
### Known drift
- focus ring: the visual reference uses a translucent ring plus border; changed for WCAG 1.4.11
- inactive tab text: the visual reference uses foreground in light and muted-foreground in dark
- selected tab in dark mode: the reference uses an input-tinted fill and a border in dark
- tab height: the reference subtracts 1px for its transparent border
- tab focus: keeps the generic host free of tabindex so axe sees tab as an owned child of tablist
- roles: aria-label copy of the tab text where the property is unsupported

## Open questions
Q1 to Q4 answered; see contract.json.
- Q5 (answered, accepted by Davecelot 2026-12-07): sliding shared indicator or per-tab fade (recommendation: per-tab fade; a sliding bar across shadow roots needs measuring script).

## Spec for agents
Build from contract.json only. CSS uses only `--civic-tabs-*` variables (check T4). Tests first (rule test-first).
