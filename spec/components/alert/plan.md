---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-08
approved-contract: sha256:2243916c38a8674de0caa0b417477b5e075fa38c91070cebe0bd8ddddd6ada54
approved-plan: sha256:ea798f0f655e1a1041939db78822e4db68c8eab33c4980b4a7a338852bfb3cb8
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and lifecycle decision SB-0170 cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:783183278ebe51390bc7f5e1917c2e373a59491897be17abfa06c33b619392de
confirmed-by: Davecelot
---

# Plan: Alert (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Follow-up amendment 2026-12-08 (authored-role restoration)

Basis: final accessibility review LOW edge case. The component kept author role management off forever after the first authored role, so an author who later removed `role` left the live region without a role. The amendment keeps the public API unchanged: while an author `role` is present the component never overwrites it; if the author removes it, the next update restores the feedback-based role.

### Files
1. `playwright/tests/alert/alert.behavior.spec.ts` — authored-role removal test written first
2. `src/components/alert/Alert.ts` — check the role on every update
3. `spec/components/alert/contract.md` and `contract.json` (role wording + coverage), `plan.md`

## Scope

Implement and maintain `civic-alert` according to `spec/components/alert/contract.json`: A static message box for news people should notice without being interrupted: optional icon, title, description and action (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/alert/contract.json` |
| 2 | `src/components/alert/Alert.ts` |
| 3 | `src/components/alert/AlertTitle.ts` |
| 4 | `src/components/alert/AlertDescription.ts` |
| 5 | `src/components/alert/AlertAction.ts` |
| 6 | `src/components/alert/Alert.scss` |
| 7 | `src/components/alert/Alert.styles.ts` |
| 8 | `src/components/alert/Alert.stories.ts` |
| 9 | `src/components/alert/index.ts` |
| 10 | `playwright/tests/alert/alert.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/alert/alert.behavior.spec.ts`.

- all four elements registered
- neutral is role=status, danger role=alert
- empty alert already has its role; adding content keeps it
- role set before first render, no flicker
- role follows feedback; authored role kept; removing the authored role restores the component role on the next update
- border, radius, padding, grid
- icon column geometry with and without icon
- action without an icon: no empty icon column, title at the padding edge
- action at the end spanning both rows
- data-has-icon and data-has-action follow slotted content
- feedback colors in light and dark
- title weight, no truncation
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: status (feedback=neutral) or alert (feedback=danger); an explicit role attribute on the host wins.
- Accessible name: None needed: the content is the message..
- ARIA: host role is set before the first render: status for feedback=neutral, alert for feedback=danger, and follows feedback while the author has not set a role.
- ARIA: an authored role attribute is never overwritten while it is present; if the author removes it, the component resumes role management on the next update.
- ARIA: icon is decorative: authors mark it aria-hidden.
- ARIA: civic-alert-title is a plain block, not a heading; use a real heading element inside it when the alert belongs in the document outline.
- ARIA: data-has-icon and data-has-action are presentation-only host attributes set from slotchange.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 4.1.3.

## Risks and known drift

- role: the reference implementation sets role=alert on every variant
- title truncation: the reference implementation clamps the title to one line (line-clamp-1); hides content, WCAG 1.4.10
- destructive description color: the reference implementation uses destructive/90; lower contrast, WCAG 1.4.3
- title tracking: the reference implementation uses tracking-tight; no letter-spacing token exists
- action placement: the reference implementation positions the action absolutely

## Open questions

- Q1 (answered): role=alert for every variant (visual reference) or role=status for the default variant? Answer/recommendation: Default is role=status, destructive is role=alert; authored role wins..
- Q2 (answered): Title line-clamp-1 and the description's destructive/90 color? Answer/recommendation: Dropped; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve alert --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
One enter per alert, only when inserted after the page has painted (contract Q3): the Alert module sets a flag on the first animation frame after it is evaluated (after DOMContentLoaded when the document is still loading). In `connectedCallback`, an alert connecting for the first time while the flag is set gets the presentation-only `data-enter` host attribute, which runs a keyframe animation (opacity 0 to 1, translateY(`alert.enter-offset`) to 0) over `alert.enter-duration` on `alert.enter-easing`, once; the attribute is removed on `animationend`. Alerts in the initial HTML or rendered in the same task as the upgrade never animate; moving or re-rendering an alert that has appeared does not replay it. No exit motion. Role handling is unchanged. Reduced motion: no animation.

### Files (in order)
1. `spec/components/alert/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/alert/alert.behavior.spec.ts` (new motion tests; record red)
3. `src/components/alert/Alert.ts` (page-painted flag, first-connection `data-enter`)
4. `src/components/alert/Alert.scss` (`:host([data-enter])` animation)
5. `npm run generate` (rebuilds `src/components/alert/Alert.styles.ts` and token CSS)
6. `src/components/alert/Alert.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `alert.enter-duration` → `{motion.duration.fast}`, `alert.enter-easing` → `{motion.easing.enter}`, `alert.enter-offset` → `{space.stack.tight}` (4px).

### Test plan (behavior spec, written first)
- an alert present at page load has no `data-enter` and `animation-name` none
- an alert appended after load gets `data-enter`, `animation-name` set and `animation-duration` 150ms; the attribute is gone after `animationend`
- removing and re-appending the same alert element does not replay the animation
- the role (status or alert) is on the host before the first render and the text is readable during the animation (existing live-region checks)
- `page.emulateMedia({ reducedMotion: 'reduce' })`: an inserted alert has `animation-name` none (or duration 0s)
- existing coverage (roles, slots, axe) still passes

### Risks
- Single-page apps that render their first alerts in a later task will see them animate; the explicit opt-in attribute is the fallback (Q3).
- Storybook renders stories after load, so stories show the enter; the test must build its own load-time case.

### Open questions
- Q3 (contract, answered 2026-12-07): detection rule. Recommendation: first-frame flag, no new attribute. Accepted by Davecelot, 2026-12-07.

## Amendment 2026-12-08 (banner layout variant)

Status: **approved by instruction** — the user directed the agent to record approval with their name after the contract passes check ("Run it", 2026-12-08). Basis: the municipal-site weather strip (phase 6, dogfooding round) proved the pattern; promoting it to a component variant.

### Scope
Add a `layout` axis to `civic-alert`: `inline` (current card callout, default, unchanged) and `banner` — a full-width, single-row strip in the solid feedback surface: icon / title with description running inline / action at the end; no border, radius none; description inherits the banner foreground (no muted tint on a solid surface); the action drops to its own line below ~40em. Presentation only: role, announcement, reading order and the enter animation are unchanged; never dismissible by the component. New canonical axis `layout: inline | banner` registered in `spec/api.json` as a proposal (like `orientation`). Neutral banner surface: `band`/`band-foreground` (Q4 recommendation; danger: `destructive`/`destructive-foreground`, the AA pair the strip uses).

### Files (in order)
1. `spec/api.json` (register the `layout` axis, proposal) — done with this amendment
2. `spec/components/alert/contract.json`, `contract.md` (this amendment)
3. `spec/components/alert/plan.md` (this file)
4. `playwright/tests/alert/alert.behavior.spec.ts` (banner tests written first; record red)
5. `src/components/alert/Alert.ts` (reflect `layout`)
6. `src/components/alert/Alert.scss` (banner layout + surfaces)
7. `npm run generate` (rebuild `Alert.styles.ts` + token CSS)
8. `src/components/alert/Alert.stories.ts` (banner stories, light + dark)
9. `src/patterns/municipal-site/*` (adopt: replace `ms-alert-bar` with the banner; delete the strip CSS; update pattern.json/docs)
10. `npm run docs:build`

### Test plan (behavior spec, written first)
- `layout` reflects and defaults to inline; switching re-renders without changing the role
- banner is single-row: icon, title and description on one row, action at the end; below 40em the action drops below (320px check)
- banner surfaces: danger = destructive/destructive-foreground, neutral = band/band-foreground; no border; radius none; description not muted
- banner contrast in light and dark (computed styles)
- role/status behavior identical for both layouts (existing tests parameterized)
- axe clean on the banner stories
- existing inline coverage passes unchanged

### Risks
- The banner solid surface in dark mode: band-edge/band tokens flip per theme; contrast must be verified, not assumed (Q4).
- The strip's pattern-level CSS is already AA; the component must not regress it in the adoption step.

### Open questions
- Q4 (contract, answered 2026-12-08): confirm the neutral banner surface (band pair recommended). Accepted by Davecelot, 2026-12-08.

### Follow-up amendment 2026-12-08 (same day; covered by the recorded approval)
- The banner wrap keys off the banner's own width: the host is an inline-size container and the drop/indent rules moved from a viewport `@media` to `@container civic-alert-banner (max-width: 40em)` (review finding 2). New test: a banner in a 300px column on a 1000px viewport carries the indent.
- The wrapped action's indent is documented as the component's extension point `--_banner-indent` (set from light DOM by hosts with a larger icon; SB-0140), closing review finding 1 without a new public token.

## Follow-up amendment 2026-12-08 (narrow-inline action wrapping)

Status: **approved and recorded** (`npx sketchbook approve alert --by Davecelot`, 2026-12-08). Basis: the recorded visual gap — an inline article alert with an action is cramped at 320px because the action stays in the auto grid column at every width. Test-first: red **1 of 32** against the pre-amendment implementation, then green **0 of 32** (`npx sketchbook evidence red/green alert`); `npx sketchbook evidence ready alert` passed.

### Scope
Extend the banner's container-query behavior to the inline layout: an inline callout with an action is an inline-size container (`civic-alert-inline`, only when an action is slotted); below ~24em of its own width the action leaves the auto grid column and takes its own row in the content column — flush to the padding edge without an icon, aligned under the title with one (grid column alignment, not the banner indent formula). Presentation only; no new public API names, props or tokens; role, announcements, enter animation, RTL (logical properties) and reduced motion unchanged.

### Files (in order)
1. `playwright/tests/alert/alert.behavior.spec.ts` — narrow-inline test written first (red at 320px-scale container, both with and without icon)
2. `src/components/alert/Alert.scss` (container + wrap rules), `npm run generate`
3. `spec/components/alert/contract.md` (§7 + coverage), `contract.json` (coverage, action summary), this file

### Test plan
- with and without an icon: in a 300px container on a wide viewport, the action sits below the description, nothing overflows (`scrollWidth <= clientWidth`), and the action's left edge matches the title's.
