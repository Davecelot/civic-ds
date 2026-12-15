---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:21775fdb6bd246f84250554fdc30d5dc4dafe331cb62e7af32a4686eccacf08a
approved-plan: sha256:a12a6d8c1183eac2776b5e0b232ade353d910acfedb16f9973d1d47b9bd9eb23
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:e474b779d743ea09cf65477d05ae14aa83d1ad49c3ec77ebf132f3f126c768c0
confirmed-by: Davecelot
---

# Plan: Dialog (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-dialog` according to `spec/components/dialog/contract.json`: A modal window over the page: the rest of the page is inert until it closes. Used for a focused task (search, a short form, a confirmation). Eight custom elements share the open state through context.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/dialog/contract.json` |
| 2 | `src/components/dialog/Dialog.ts` |
| 3 | `src/components/dialog/DialogTrigger.ts` |
| 4 | `src/components/dialog/DialogContent.ts` |
| 5 | `src/components/dialog/DialogHeader.ts` |
| 6 | `src/components/dialog/DialogFooter.ts` |
| 7 | `src/components/dialog/DialogTitle.ts` |
| 8 | `src/components/dialog/DialogDescription.ts` |
| 9 | `src/components/dialog/DialogClose.ts` |
| 10 | `src/components/dialog/context.ts` |
| 11 | `src/components/dialog/Dialog.scss` |
| 12 | `src/components/dialog/Dialog.styles.ts` |
| 13 | `src/components/dialog/Dialog.stories.ts` |
| 14 | `src/components/dialog/index.ts` |
| 15 | `playwright/tests/dialog/dialog.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/dialog/dialog.behavior.spec.ts`.

- open reflects; set in markup opens on connect; set from code opens and closes
- hideCloseButton removes the built-in close button; closeLabel names it ("Close" by default), icon aria-hidden
- civic-toggle bubbles, composed, after each change from a person or code
- civic-cancel bubbles, composed, cancelable on Escape and on a backdrop press and release; not on the close button, civic-dialog-close or code
- a prevented civic-cancel keeps the dialog open (Escape twice, backdrop); the close button still closes it after
- trigger opens on click, Enter and Space; trigger and close wrappers add no role (display contents)
- civic-dialog-close control and the built-in close button close
- native modal dialog in the accessibility tree; the page behind cannot be clicked or focused
- page does not scroll on wheel while open, scrolls again after; nested dialogs keep the lock until the last closes
- moved to another container while open: stays modal with its backdrop and scroll lock; the lock is released on close
- nested: Escape closes the top dialog first
- focus on open: autofocus element, a Command with autofocus, else the first focusable, else the close button
- focus on close returns to the trigger control; a removed trigger raises no error and focus falls to the document
- Escape inside a Command closes the dialog (Q5)
- Tab and Shift+Tab stay among the dialog controls, close button last
- a drag from inside the surface released on the backdrop and a click on the surface padding do not close and fire no civic-cancel; a backdrop click still closes after
- name from the title and description from the description (element references, accessibility tree)
- name from aria-label on civic-dialog-content without a title
- title is a level 2 heading (ElementInternals, accessibility tree)
- a title and description added after opening are linked again
- missing-name warning once
- axe clean: default, open in markup, no close button, form, long content, search palette, nested, RTL (opened through the trigger), dark mode
- 320px wide: viewport margin kept, surface scrolls inside, no horizontal page scroll; wide: max-width token
- from 40em header start-aligned and footer a row at the end; below, header centered and footer stacked in DOM order
- close button at the inline end, mirrors in RTL
- a long title on a narrow screen does not run under the close button
- forced colors: CanvasText border
- form inside: required blocks submit, FormData values, open = false in the submit handler closes and returns focus
- surface, backdrop, title and description read their component tokens
- moved while open stays modal with the scroll lock; re-rendered while detached stays open; autofocus re-applied after a move

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: dialog (modal).
- Native approach: dialog.
- Accessible name: PROPOSAL: the civic-dialog-title text, through an element reference (ID references do not cross shadow roots, SB-0009); with no title, host aria-label on civic-dialog-content is forwarded. The description, when present, is the accessible description..
- Keyboard `Escape`: close the dialog (fires civic-cancel first; a prevented civic-cancel keeps it open); ignored while an input method is composing text.
- Keyboard `Tab`: move to the next focusable element inside the dialog; from the last it wraps to the first (Shift+Tab from the first wraps to the last); the page behind is inert.
- Keyboard `Shift+Tab`: move to the previous focusable element inside the dialog.
- Keyboard `Enter`: on the trigger's control, open the dialog.
- Keyboard `Space`: on the trigger's control, open the dialog.
- ARIA: PROPOSAL: role=dialog and the modal state come from the native dialog shown modally, so the page behind is inert and out of the accessibility tree while it is open.
- ARIA: on open, focus moves to the first element with autofocus inside the content, otherwise to the first focusable element, otherwise to the close button (APG); for long or read-first content an author puts autofocus on a static start element with tabindex=-1 (APG).
- ARIA: on close, focus returns to the element that was focused before opening (normally the trigger's control); if that element is gone, focus falls back to the document.
- ARIA: name: the dialog is labelled by civic-dialog-title through an element reference; with no title, aria-label on civic-dialog-content is forwarded; where element references are unsupported, the title text is copied into aria-label.
- ARIA: description: the dialog is described by civic-dialog-description through an element reference; omitted where unsupported (a description is optional, APG).
- ARIA: references are re-resolved when a title or description is added or removed later.
- ARIA: civic-dialog-title is a heading at level 2 (the dialog is its own context).
- ARIA: the built-in close button is a Button named by closeLabel (default "Close"; translate it); its icon is aria-hidden.
- ARIA: the backdrop is presentational; a press and release both on it close the dialog, a drag that starts inside the surface does not.
- ARIA: the trigger and close wrappers add no role: the slotted control keeps its own role and name.
- ARIA: while open, the page behind does not scroll; nested dialogs keep it locked until the last one closes.
- ARIA: forced colors: the surface keeps a visible border.
- WCAG references: 1.3.1, 1.4.3, 1.4.10, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- surface element: A native <dialog part="dialog"> in civic-dialog-content's shadow root, shown with showModal(), with a default slot; it provides the top layer, inertness and focus restore. Backdrop via ::backdrop. The reference uses a portal and a focus-trap script.
- name and description: ariaLabelledByElements / ariaDescribedByElements on the inner <dialog> pointing at the title and description hosts; aria-label copy of the title text where element references are unsupported (the title is observed, so a later change to its text is copied again; the description has no fallback and is omitted there); host aria-label on civic-dialog-content forwarded when there is no title. The title host is role heading, level 2 through ElementInternals (Playwright's role engine does not read it; the spec reads the browser's accessibility tree).
- trigger and close: display:contents wrappers listening for click on the host (the reference's asChild). aria-haspopup is not set: attributes on an civic-button host do not reach its inner button (SB-0009), and the APG does not require it.
- initial focus: The platform's dialog focusing steps do not look for autofocus in slotted content, so after showModal() the content focuses its own first [autofocus] element; the first-focusable and close-button fallbacks are the platform's.
- Escape: Handled on keydown inside the dialog (preventDefault, then civic-cancel), not on the platform cancel event, which is cancelable only once per user activation; an Escape that a control inside already prevented is left alone. The platform cancel and close events are still handled for close requests that do not come from the key.
- civic-toggle on first render: open set in markup opens on connect without an civic-toggle (not a change), as Collapsible's civic-toggle.
- scroll lock: overflow hidden and scrollbar-gutter stable on the document element while any civic-dialog is open (counted for nested dialogs), the author's inline values restored on close. Blocks user scrolling (wheel, keys, touch); script can still call scrollBy, as with any overflow hidden. A native modal dialog does not lock scrolling.
- light dismiss: pointerdown and click both outside the surface's box. closedby=any is not used: not in every supported browser.
- form method=dialog: A form in the light DOM has no ancestor dialog (the dialog is in a shadow root), so method=dialog does not close it.
- header and footer at 40em: A wider-viewport rule (media query at 40em, as Breadcrumb); the design file draws the wide layout.
- footer order on narrow screens: footer on narrow screens stacks in DOM order (owner, WCAG 1.3.2/2.4.3); the visual reference reverses it
- close button and title: The button is absolutely positioned; a slotted civic-dialog-header reserves inline-end space for it (dialog.header.close-space) while it is shown, so a long title wraps before it. The reference does not reserve the space.
- motion: The reference fades and zooms; deferred (Q2).

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: the visual reference's Dialog docs page and registry entry, the APG Dialog (Modal) pattern, existing semantic tokens..
- Q1 (answered): Two semantic tokens are missing: the backdrop color (black at 50% in the visual reference) and the surface max width (32rem in the visual reference). Add color.overlay and size.dialog.max-width (plan.md, Semantic tokens to add)? Answer/recommendation: Yes. color.overlay and size.dialog.max-width are added (approved by the owner); the contract uses them through dialog.backdrop and dialog.max-width..
- Q2 (answered): Deferred: non-modal dialog, alert dialog (confirmations), sheet/drawer, enter/exit animation, header and footer that stay in view while only the body scrolls. Confirm they stay out of this version? Answer/recommendation: Defer all five (non-modal, alert dialog, sheet, animation, sticky header and footer); the whole surface scrolls for now..
- Q3 (answered): Built-in close button (the visual reference's default; the APG recommends a visible close) with hideCloseButton and closeLabel, or compose-only with civic-dialog-close? Answer/recommendation: Built-in close button, hideable with hideCloseButton, translatable with closeLabel..
- Q4 (answered): Tab at the last element: accept the native modal behavior (focus may pass through the browser's controls) or wrap inside the page with script, as the APG and the reference do? Answer/recommendation: Revised by the owner on 2026-11-16: wrap inside the page, as the APG and the reference do. Tab from the last control wraps to the first and Shift+Tab from the first wraps to the last, inside the page (APG; Q4 revised 2026-11-16), through the shared focus-wrap helper also used by the Sidebar drawer. (First answer, 2026-11-12: native modal behavior, no script trap.).
- Q5 (answered): Composition with civic-command (authored concurrently): does Command honor autofocus on its host and call preventDefault on an Escape it consumes itself? Answer/recommendation: Confirmed: civic-command focuses its search field through autofocus on its host and never consumes Escape (both covered by its behavior spec), so a dialog around it closes on Escape..
- Q6 (answered): Manual screen-reader pass (VoiceOver, NVDA) on the name and description through element references and on the aria-label fallback. Answer/recommendation: The manual pass is replaced by the automated screen-reader views (SB-0113): playwright/tests/dialog/__screen-reader__/dialog-closed.txt and dialog-open.txt, plus the story views in playwright/tests/dialog/__screen-reader__/stories/..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve dialog --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
Enter and exit motion (contract Q7, revisiting the deferral in Q2): `[part=dialog]` and its `::backdrop` move from `opacity: 0` (surface also `translateY(dialog.enter-offset)`) to rest when `[open]`, through `@starting-style`, over `dialog.enter-duration` on `dialog.enter-easing`; on close they return to the start values over `dialog.exit-duration` on `dialog.exit-easing`, with `transition-behavior: allow-discrete` on `display` and `overlay` so the surface stays in the top layer until the fade ends. The `:modal` layout rules move to `[part=dialog]` so the layout holds while closing. Focus handling, inert and scroll lock are unchanged and not delayed. Reduced motion: no transition. No zoom.

### Files (in order)
1. `spec/components/dialog/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/dialog/dialog.behavior.spec.ts` (new motion tests; record red)
3. `src/components/dialog/Dialog.scss` (open and closed values, `@starting-style`, allow-discrete)
4. `npm run generate` (rebuilds `src/components/dialog/Dialog.styles.ts` and token CSS)
5. `src/components/dialog/Dialog.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `dialog.enter-duration` → `{motion.duration.normal}`, `dialog.enter-easing` → `{motion.easing.enter}`, `dialog.exit-duration` → `{motion.duration.fast}`, `dialog.exit-easing` → `{motion.easing.exit}`, `dialog.enter-offset` → `{space.stack.sm}` (8px; no semantic motion-distance token exists).

### Test plan (behavior spec, written first)
- open: the surface reports transition-duration 200ms with the enter curve and ends at opacity 1, transform none; the backdrop ends at opacity 1
- focus is on the expected element immediately after open (no wait for the transition)
- close: transition-duration 150ms with the exit curve; focus is back on the trigger immediately; the dialog is gone from the top layer after the fade
- `page.emulateMedia({ reducedMotion: 'reduce' })`: transition-duration `0s`; open and close take effect at once
- existing coverage (focus order and wrap, Escape, backdrop press, scroll lock, nested dialogs, axe, screen-reader views) still passes, with waits on state rather than fixed delays

### Risks
- Existing tests that assert the dialog is hidden right after close may need to wait for the end of the 150ms fade (or use reduced motion).
- Firefox does not support `overlay`, so close is instant there; enter still animates. Acceptable.
- A backdrop press during the closing fade must not reopen or double-close; covered by the existing backdrop test.

### Open questions
- Q7 (contract, answered 2026-12-07): adopt the motion without zoom. Recommendation: yes. Accepted by Davecelot, 2026-12-07.
