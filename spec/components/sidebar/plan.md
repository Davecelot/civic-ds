---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:4d7f6eb8b5a9d7b3384b817d84798e7b096cabe564b026fa4342d32bb038afd0
approved-plan: sha256:1565a211a487cf7100faa7213dc4648226fd88c3609ec2c4059251bfc1cf7037
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:6c45e4a1746b8d3e10bf605295b050589f3bcf47d0d3f4122831fd7bc769933b
confirmed-by: Davecelot
---

# Plan: Sidebar (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-sidebar` according to `spec/components/sidebar/contract.json`: A named navigation panel at the start edge of an app or docs layout: a header, groups of links with a group label, the current page marked, and a footer. On wide viewports it can collapse off-canvas; on narrow viewports it becomes a modal drawer opened by a trigger. Eleven custom elements share state through a provider.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/sidebar/contract.json` |
| 2 | `src/components/sidebar/SidebarProvider.ts` |
| 3 | `src/components/sidebar/Sidebar.ts` |
| 4 | `src/components/sidebar/SidebarHeader.ts` |
| 5 | `src/components/sidebar/SidebarContent.ts` |
| 6 | `src/components/sidebar/SidebarFooter.ts` |
| 7 | `src/components/sidebar/SidebarGroup.ts` |
| 8 | `src/components/sidebar/SidebarGroupLabel.ts` |
| 9 | `src/components/sidebar/SidebarMenu.ts` |
| 10 | `src/components/sidebar/SidebarMenuItem.ts` |
| 11 | `src/components/sidebar/SidebarMenuButton.ts` |
| 12 | `src/components/sidebar/SidebarTrigger.ts` |
| 13 | `src/components/sidebar/context.ts` |
| 14 | `src/components/sidebar/index.ts` |
| 15 | `src/components/sidebar/Sidebar.scss` |
| 16 | `src/components/sidebar/Sidebar.styles.ts` |
| 17 | `src/components/sidebar/Sidebar.stories.ts` |
| 18 | `playwright/tests/sidebar/sidebar.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/sidebar/sidebar.behavior.spec.ts`.

- native nav landmark named by label; label and collapsible reflect their defaults
- empty label warns once in the console
- menus are role=list with role=listitem items; an author role is kept; no menu roles
- groups named by their group label through ariaLabelledByElements (Chromium accessibility tree), including a label added later
- menu button renders a link with href, a button without; click is native, bubbles and composes
- active sets aria-current=page only with href; one current item
- trigger: native button named by label, aria-expanded per mode, ariaControlsElements to civic-sidebar, no ID
- provider expanded reflects, defaults to true; civic-toggle bubbles and composes from the trigger and from code
- offcanvas: collapsed panel has zero width, is hidden from the accessibility tree and the tab order; Enter and Space toggle
- Collapsed story starts hidden; collapsible=none never hides and hides the trigger (wide)
- Tab order: links in document order, then the trigger
- focus ring keyboard-only in the focus-ring token; hover and current fill, color and weight from tokens
- panel width, height, colors and border, menu button height and trigger size from tokens
- the media query equals (width < sidebar.breakpoint), inlined at build time
- RTL: panel at the right edge (wide), drawer at the right edge (narrow)
- dark mode panel color; forced colors: Highlight marker on the current item, panel border kept; reduced motion: no transition
- narrow: panel out of the layout; trigger opens a modal dialog drawer named by label; Enter opens it; focus moves inside
- Tab wraps from the last focusable to the first and Shift+Tab back, inside the open drawer; a summary counts, hidden candidates do not
- Escape and a press and release on the backdrop close it and return focus to the trigger; a drag from inside does not
- activating a menu link closes the drawer; crossing to wide closes it and shows the panel
- focus inside the sidebar moves to the trigger when the viewport crosses the breakpoint, both ways
- an empty breakpoint token warns once and keeps the wide layout
- trigger re-links to a sidebar added later; warns once without ariaControlsElements
- without ariaLabelledByElements, the copied group name follows a label text change
- a long menu button or group label wraps without clipping and grows the row
- the drawer leaves expanded and civic-toggle alone; drawer width, surface and backdrop from tokens; collapsible=none still gives a drawer
- axe clean: Default, Collapsed, Not collapsible, Narrow drawer open, RTL, Dark
- a modified or non-primary click on a menu link keeps the drawer open

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: navigation (panel); list and listitem (menu); group (group); button with aria-expanded (trigger); modal dialog (drawer, narrow viewports).
- Native approach: nav, a, button, dialog.
- Accessible name: Landmark and drawer: the label prop. Group: its group label. Menu button: its text. Trigger: its label prop (default "Toggle Sidebar")..
- Keyboard `Tab`: moves through the trigger and the links in document order; inside the open drawer it stays within the drawer.
- Keyboard `Shift+Tab`: moves backwards; stays within the open drawer.
- Keyboard `Enter`: follows the focused link; on the trigger, toggles the panel or opens the drawer.
- Keyboard `Space`: on the trigger, toggles the panel or opens the drawer.
- Keyboard `Escape`: closes the open drawer and returns focus to the trigger.
- Keyboard `Control+B / Meta+B`: toggles the sidebar like the trigger (panel on wide viewports unless collapsible=none, drawer on narrow); ignored while typing in a text field or editable region.
- ARIA: panel: a native nav landmark named by label (aria-label inside the panel's own tree, so no ID reference crosses a shadow root, SB-0009).
- ARIA: menu: role=list; menu item: role=listitem, set on the hosts only when the author set no role (the pagination pattern); no menu or menuitem roles, since these are site links.
- ARIA: group: role=group named by its group label through an element reference (ariaLabelledByElements, as in Tabs); where unsupported the label text is copied into aria-label; with no label (and no author aria-label or aria-labelledby) the group has no role.
- ARIA: menu button: a native link when href is set, otherwise a native button; active sets aria-current=page on the link.
- ARIA: trigger: a native button with aria-expanded that follows the visible state (panel shown on wide viewports, drawer open on narrow) and aria-controls through an element reference to the panel (ariaControlsElements), never an ID.
- ARIA: drawer: a native modal dialog named by label; the rest of the page is inert while it is open; Escape and a press and release both on the backdrop close it (as in Dialog); focus moves to the first focusable element inside and returns to the trigger on close, whether Escape, the backdrop or an activated menu link closed it.
- ARIA: viewport change: when the panel and the drawer swap while focus is inside the sidebar, focus moves to the trigger (or to the first menu button when the trigger is hidden).
- ARIA: a collapsed panel (wide) and a closed drawer (narrow) are removed from the accessibility tree and the tab order.
- ARIA: trigger with collapsible=none on a wide viewport: hidden, since it controls nothing there.
- ARIA: forced colors: the current item keeps a visible marker (Highlight) and the panel keeps its border.
- ARIA: closing the panel from code (expanded = false) while focus is inside it moves focus to the trigger.
- ARIA: trigger: aria-keyshortcuts="Control+B Meta+B" announces the toggle shortcut.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 1.4.10, 2.1.1, 2.1.2, 2.4.1, 2.4.3, 2.4.7, 2.5.8, 4.1.2.

## Risks and known drift

- trigger size: the visual reference is 28px; 32px is the system small control size (WCAG 2.5.8 target size)
- collapsible=none on narrow viewports: the visual reference renders a plain block and loses the navigation on phones; here the trigger still opens the drawer
- drawer focus wrap: the native modal lets Tab leave the last control for the browser UI, so a keydown handler on the drawer wraps from last to first and back; custom elements count as focusable only when their shadow root delegates focus, and hidden or inert candidates are skipped
- drawer motion: it slides in on open (@starting-style) and closes without an exit slide
- menu button and group label text: the visual reference truncates on one line; wrapping keeps text spacing and zoom readable (WCAG 1.4.12, 1.4.10), and one line still renders 32px high
- aria-controls: set through ariaControlsElements; Chromium reflects it as an empty aria-controls attribute; where the property is missing there is no aria-controls (informative only) and the trigger warns once in the console (SB-0108)
- href default: a menu button without an address carries href="" on the host and renders a native button

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: the visual reference docs and registry entry, and the APG landmark, disclosure and modal dialog patterns..
- Q1 (answered): Sidebar surface colors: the visual reference has its own sidebar color roles (light neutral 50, dark neutral 900); no semantic token matches both modes. Add semantic tokens? Answer/recommendation: Yes. color.sidebar, color.sidebar-foreground and color.sidebar-border are added (approved by the owner)..
- Q2 (answered): Panel width (16rem wide, 18rem in the drawer): no foundation or semantic size covers it. Which token? Answer/recommendation: Yes. size.sidebar.width (256px) and size.sidebar.drawer-width (288px) are added (approved by the owner)..
- Q3 (answered): Drawer backdrop color: no semantic scrim token exists (Dialog needs the same). Answer/recommendation: Yes. The shared color.overlay (also used by Dialog) is the drawer backdrop..
- Q4 (answered): Narrow-viewport breakpoint (the visual reference uses 768px). Tokens cannot be used in a media query. Answer/recommendation: A breakpoint token with a build step (owner decision): breakpoint foundation tokens from the breakpoints standard and a semantic size.breakpoint.narrow; sidebar.breakpoint is inlined into the stylesheet's media query at build time and read at runtime by the provider from --civic-sidebar-breakpoint (getComputedStyle); no literal and no script constant (SB-0109, SB-0110)..
- Q5 (answered): Should activating a link in the open drawer close it (for single-page apps that do not reload)? Answer/recommendation: Yes: activating a menu link in the open drawer closes it..
- Q6 (answered): Manual screen-reader pass (VoiceOver and NVDA) of the landmark name, group names, current page and the drawer. Answer/recommendation: The manual pass is replaced by the automated screen-reader views (SB-0113): playwright/tests/sidebar/__screen-reader__/sidebar-drawer-closed.txt, sidebar-drawer-open.txt and sidebar-wide.txt, plus the story views in playwright/tests/sidebar/__screen-reader__/stories/..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
