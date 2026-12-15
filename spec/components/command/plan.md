---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:ff498b584503875f21275b143f70ce11f36e0bfd4eff6554b00f44ea3a5f0cae
approved-plan: sha256:6c8eb9f9511050e5c1478a6cd46c0af84ca2339cf4dd2f495243d59fbe363b68
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:09be84328e9f8a69d16f42f9ed173d9a003d5d9cadcfa706310eac8b3e69070a
confirmed-by: Davecelot
---

# Plan: Command (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-command` according to `spec/components/command/contract.json`: A search field that filters a list of grouped actions or destinations; Arrow Up and Down move the active item and Enter selects it. Used inline or inside a dialog as a command palette. Eight custom elements share state through context.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/command/contract.json` |
| 2 | `src/components/command/Command.ts` |
| 3 | `src/components/command/CommandInput.ts` |
| 4 | `src/components/command/CommandList.ts` |
| 5 | `src/components/command/CommandEmpty.ts` |
| 6 | `src/components/command/CommandGroup.ts` |
| 7 | `src/components/command/CommandItem.ts` |
| 8 | `src/components/command/CommandSeparator.ts` |
| 9 | `src/components/command/CommandShortcut.ts` |
| 10 | `src/components/command/context.ts` |
| 11 | `src/components/command/Command.scss` |
| 12 | `src/components/command/Command.styles.ts` |
| 13 | `src/components/command/Command.stories.ts` |
| 14 | `src/components/command/index.ts` |
| 15 | `playwright/tests/command/command.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/command/command.behavior.spec.ts`.

- combobox field controlling a listbox of options in named groups; label names field and list
- missing label warns once
- filter auto: all terms, case and accent insensitive, keywords, document order; empty groups and separators hidden
- filter manual: nothing hidden
- item value defaults to trimmed text without the shortcut
- first enabled match active after typing; arrows skip disabled; loop off and on; hover
- disabled item: aria-disabled, token opacity, never selected
- Enter and click fire civic-select (value, bubbles, composed, target item); never from code; Enter never submits a form
- Home/End move the caret; Escape not handled; one tab stop
- aria-controls and aria-activedescendant as element references, re-resolved on filtering and on late items
- empty state only with no match; polite status announces the count after typing pauses
- shortcut hidden from assistive technology; active item fill, text and inset ring from tokens; sizes from tokens
- right to left; scroll into view; inside a native dialog; autofocus on the host; forced colors
- axe clean in every story (one rule filtered on the list scroller, see drift)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: combobox (the search field) controlling a listbox of options, with group for each titled group.
- Native approach: input type=text.
- Accessible name: label on civic-command names the search field and the listbox. A group is named by its label. An option is named by its text; the shortcut hint is not part of the name..
- Keyboard `ArrowDown`: next enabled visible item becomes active; stops at the last unless loop.
- Keyboard `ArrowUp`: previous enabled visible item becomes active; stops at the first unless loop.
- Keyboard `Enter`: selects the active item (fires civic-select); never submits a surrounding form.
- Keyboard `Home`: moves the caret to the start of the search text (APG editable combobox), not to the first item.
- Keyboard `End`: moves the caret to the end of the search text.
- Keyboard `Escape`: not handled, so it reaches the container (a dialog closes).
- Keyboard `Tab`: leaves the command; the search field is its only tab stop.
- Keyboard `Printable characters`: edit the search text; the first matching enabled item becomes active.
- ARIA: search field: native input with role=combobox, aria-expanded=true (the list is always shown), aria-autocomplete=list, aria-label from label; autocomplete, autocorrect and spellcheck off.
- ARIA: search field to list: aria-controls through the ariaControlsElements property; an element reference from a shadow root to the light DOM above it resolves, an ID would not (SB-0009).
- ARIA: active item: aria-activedescendant through the ariaActiveDescendantElement property on the search field, pointing at the active civic-command-item host; cleared when no item matches.
- ARIA: list: role=listbox as a host attribute with aria-label copied from label.
- ARIA: group: role=group as a host attribute with aria-label from its label; the visible heading is aria-hidden so it is not read twice.
- ARIA: item: role=option as a host attribute, aria-selected=true only on the active item, aria-disabled=true when disabled.
- ARIA: separator and empty state are role=none inside the listbox (a listbox owns only options and groups); the empty text is announced through the status region.
- ARIA: shortcut hint: aria-hidden; when the app really registers the shortcut, the consumer sets aria-keyshortcuts on the item.
- ARIA: decorative icons in the search field and items are aria-hidden.
- ARIA: filtered-out items, empty groups and separators while searching are hidden from the accessibility tree, not only visually.
- ARIA: references (aria-controls, aria-activedescendant) are re-resolved when items are added, removed or filtered.
- ARIA: forced colors: the active item is Highlight on HighlightText.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.3, 2.4.7, 2.5.8, 4.1.2, 4.1.3.

## Risks and known drift

- Home and End: the visual reference's library moves to the first and last item
- match order: the visual reference's library ranks matches by a fuzzy score
- active item indicator: the visual reference uses the accent fill only (about 1.1:1 against the popover surface)
- shortcut on the active item: the visual reference keeps the muted color
- search icon: the visual reference uses foreground at 50% opacity
- dialog sizing: the visual reference enlarges the field (48px) and items inside its dialog
- axe scrollable-region-focusable: axe exempts a combobox-controlled listbox only through an ID in aria-controls; element references (SB-0103) are invisible to it, so the behavior spec filters this one rule on the list scroller only (owner decision, 2026-11-12)
- empty state exposure: also aria-hidden="true", since axe flags aria-required-children on the listbox otherwise; the visible text is unchanged
- initial active item: the first enabled item is active on load
- pointer focus: mousedown on an item is prevented so the field keeps focus
- manual filter: groups and separators are never hidden; only the empty state follows the items present
- focus with no active item: the search row shows the active item's ring (command.item.active.ring-color and ring-width) while focus is in the field and no item is active, so focus is never invisible (owner decision, 2026-11-12)
- announcement delay: 500ms debounce in Command.ts, to confirm in review
- input method composition: Enter is ignored while isComposing, so confirming an IME candidate never selects an item
- browser floor: civic-command-input logs a console warning once where Element.prototype has no ariaActiveDescendantElement

## Open questions

- Q1 (answered): The list maximum height (300px in the visual reference) and the shortcut letter spacing (widest, 0.1em) have no semantic token. Add size.list.max-height and font.letter-spacing.key (plan.md, Semantic tokens to add)? Answer/recommendation: Yes. size.list.max-height (300px) and font.letter-spacing.key (font.letter-spacing.widest, 0.1em; SB-0106, SB-0107) are added; the contract uses them through command.list.max-height and command.shortcut.letter-spacing. No literal..
- Q2 (answered): Built-in filtering: every space-separated term of the search text must appear in value or keywords (case and accent insensitive), document order kept. Enough for the docs palette, or rank matches? Answer/recommendation: Keep the all-terms substring rule (case and accent insensitive), document order, no ranking; ranking can come later behind filter=manual..
- Q3 (answered): Confirm Command is not form-associated (its search text is never submitted), as an explicit exception to rule form-associated-controls. Answer/recommendation: Confirmed: not form-associated, an explicit exception to rule form-associated-controls (the search text is never submitted). A value-picking combobox will be its own, form-associated component. Recorded in SB-0103..
- Q4 (answered): Focus indication: no ring on the search field (caret only, as in the reference), and an added 2px inset ring on the active item so the active item does not rely on a fill below 3:1 (WCAG 1.4.11). Accept? Answer/recommendation: Accepted: caret only on the search field, a 2px inset ring on the active item; the a11y-auditor confirms it in the live keyboard pass..
- Q5 (answered): ariaActiveDescendantElement (element reflection) is how the active item crosses the shadow boundary. Screen-reader announcement must be confirmed by hand (VoiceOver with Safari, NVDA with Chrome and Firefox). Answer/recommendation: The manual pass is replaced by the automated screen-reader views (SB-0113): playwright/tests/command/__screen-reader__/command-arrow-down.txt and command-filtered.txt, plus the story views in playwright/tests/command/__screen-reader__/stories/..
- Q6 (answered): Deferred: async results with a loading state, nested pages, multi-select, registering global shortcuts (such as Cmd+K to open), item href, a controlled active value, vim-style Ctrl+N/P keys. Leave out of 0.1? Answer/recommendation: Leave all of them out of 0.1. The site owns the opening shortcut; navigation happens in the civic-select listener..
- Q7 (answered): Anti-patterns: only one is grounded in a source (interactive content in an option, APG Listbox). Any others from the owner? Answer/recommendation: Ship with the one grounded anti-pattern; add more as reviews find them..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
