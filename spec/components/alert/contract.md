---
component: Alert
status: code-only
version: 0.2.2
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-08
source: visual reference (shadcn/ui Alert), harness process (contract-first standard)
---

# Alert

> A static message box for news people should notice without being interrupted. A family of four elements, as an inline callout or a full-width banner strip. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Tell people something important that stays on screen: a result, a warning, an error, with an optional action. Not for transient confirmations (toast) or for blocking decisions (dialog).

## 2. Anatomy
`civic-alert` is the callout. Slots: `icon` (optional, decorative svg) and the default slot with `civic-alert-title`, `civic-alert-description` and an optional `civic-alert-action`.

## 3. Props / API
| Element | Prop | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `civic-alert` | `feedback` | neutral, danger | neutral | colors and live-region role |
| `civic-alert` | `layout` | inline, banner | inline | presentation only (Q4, confirmed 2026-12-08). inline: the card callout. banner: full-width single-row strip in the solid feedback surface; role and announcement unchanged. Origin: the municipal-site weather strip (SB-0137 dogfooding round). |
| parts | none | | | content only |

## 4. Variant matrix
`feedback`: neutral, danger × `layout`: inline, banner (4 combinations).

## 5. Roles and color
| Feedback | Layout | Background | Text | Description |
| --- | --- | --- | --- | --- |
| neutral | inline | `card`, 1px `border` | `card-foreground` | `muted-foreground` |
| danger | inline | `card`, 1px `border` | `destructive` | `destructive` |
| neutral | banner | `band` (solid) | `band-foreground` | `band-foreground` |
| danger | banner | `destructive` (solid) | `destructive-foreground` | `destructive-foreground` |

The banner drops the border and the surface radius (`radius.none`): it is a full-width strip; edge-to-edge is the container's job, the component stays a block.

## 6. States
None interactive: an action control inside has its own states.

**One-time enter (SB-0137 amendment, 2026-12-07; motion, not a state).** An alert whose first connection comes after the page's first paint (inserted by script) plays one enter: opacity 0 to 1 and a 4px rise (`alert.enter-offset`) over `alert.enter-duration` (`motion.duration.fast`) on `motion.easing.enter`, through a presentation-only `data-enter` host attribute. An alert present at load never animates; moving or re-rendering does not replay it; removal is instant. Under `prefers-reduced-motion: reduce` it appears at once.

## 7. Dimensions and layout
Inline: grid with columns icon (16px) / content / action. With no icon the first column is 0 wide and the gap disappears. Padding 12px block, 16px inline; radius `radius.surface` (10px); row gap 2px, column gap 12px. The icon sits 2px lower to align with the title's first line.

Banner: one row — icon / title, description running inline after the title (column gap between them) / action at the end. Same padding-x, `banner.padding-y` (compact); no border; radius none. The description inherits the banner foreground (no muted tint: on a solid surface the muted pair may fail contrast). The banner is an inline-size container; when the banner itself is narrower than ~40em the action drops to its own line — a container query, so a banner in a narrow column on a wide viewport wraps by its own width, not the screen. The dropped action stays flush to the text edge, indented by the icon column; the indent (`--_banner-indent`, icon size + inline gap) is the documented extension point for a host whose icon is larger than the 16px svg (for example a pictogram): set it from light DOM (SB-0140).

Inline narrow amendment (2026-12-08): an inline callout with an action is also an inline-size container (only when an action is slotted). When the callout itself is narrower than ~24em (the cramped width of a 320px article column) the action leaves the auto grid column and takes its own row in the content column — flush to the padding edge without an icon, aligned under the title with one. Same container-query behavior as the banner, same reading order; no new props or tokens.

## 8. Typography
14px. Title weight 500. Description 14px.

## 9. Accessibility
- Role is decided by `feedback` and set on the host before the first render: `status` (polite) for neutral, `alert` (assertive) for danger. Assertive announcements for neutral information interrupt screen-reader users, so one role for both values is avoided. An explicit `role` attribute on the host is never overwritten while it is present; if the author removes it, the component resumes role management on the next update.
- Live regions announce changes to a region that exists. To announce a message that appears after load, insert the `civic-alert` first (empty) and add the text next, or rely on `role=alert`, which most assistive technology also announces on insertion. An alert rendered with the page is read in normal order, not announced.
- Color is not the only signal: danger alerts should say what went wrong in the title or description (WCAG 1.4.1).
- `civic-alert-title` is a visual title, not a heading element. Put a real heading inside it when the alert belongs in the document outline.
- Title is not truncated and the description is not tinted at 90% (WCAG 1.4.10, 1.4.3).
- The enter animation never delays the live region: the role is set before first render and the text is in the tree from the first frame; none under reduced motion (WCAG 2.3.3).
- `layout=banner` is presentation only: same role, same announcements, same reading order. The component has no dismiss; a dismiss control is the author's (the demonstration notices stay non-dismissible by pattern rule).

## 10. Usage
### Behavior
Static content; the host role updates when `feedback` changes, while an author role attribute wins and, once removed, the component resumes role management.
### Composition
`civic-button` in `civic-alert-action` for "Undo" or "Retry". Icon from the icon library, `slot="icon"`, `aria-hidden="true"`.
### Choosing the props
`danger` for errors that need attention now; `neutral` for information and success.
### Do / Don't
- Do write the title as the outcome ("Upload failed"). Don't rely on the icon or color alone.

## Realizations
### Figma
Deferred (SB-0129). The active coded-output scope does not claim a Figma realization. Historical design work remains available in the evidence workspace but is not a current deliverable.
### Web
Complete. `src/components/alert/`: `Alert.ts` (`civic-alert`), `AlertTitle.ts`, `AlertDescription.ts`, `AlertAction.ts`; one shared `Alert.scss`. Slots `icon` and default.
### Coverage
Behavior spec `playwright/tests/alert/alert.behavior.spec.ts`: all four elements registered; neutral is role=status, danger role=alert; empty alert already has its role; adding content keeps it; role set before first render, no flicker; role follows variant; authored role kept, and removing the authored role restores the component role on the next update; border, radius, padding, grid; icon column geometry with and without icon; action at the end spanning both rows, dropping to its own row flush to the text edge when the inline callout itself is narrower than ~24em (container query, no banner indent); data-has-icon and data-has-action follow slotted content; variant colors in light and dark; title weight, no truncation; axe clean (all stories). Banner (0.2.0): layout reflects and follows the attribute; banner is single-row (icon/title+description/action) with the action dropping when the banner itself is narrower than ~40em (container query on the host — a narrow column on a wide viewport wraps by its own width) and staying flush to the text edge (icon column + gap when an icon is slotted, padding edge without); the neutral banner drops the action the same way and both banners stay inside the row near the breakpoint; solid surface colors per feedback, no border, radius none; description takes the banner foreground; a banner without an icon puts the title at the padding edge; banner contrast in light and dark; role unchanged by layout; axe clean (banner stories).
### Known drift
- Role by feedback (visual reference: always alert).
- No title line-clamp, no /90 description tint (WCAG).
- No tracking-tight (no token).
- Action is a grid column, not absolutely positioned.

## Amendments
### 2026-12-08 (narrow-inline action wrapping)
An inline callout with an action becomes an inline-size container and, below ~24em of its own width, drops the action to its own row in the content column (flush to the padding edge without an icon, aligned under the title with one). Extension of the banner's container-query behavior; presentation only, no new public API names or tokens (§7, coverage below).

## Open questions
Q1, Q2 answered in the contract.
- Q3 (answered, accepted by Davecelot 2026-12-07): how an insertion is told apart from page load (recommendation: a module flag set on the first animation frame after the upgrade; alerts connected before it do not animate).
- Q4 (answered, confirmed by Davecelot 2026-12-08): the banner's solid surface per feedback — danger = destructive/destructive-foreground (proved by the strip), neutral = band/band-foreground, as implemented and parity-audited; the `layout` axis proposal is confirmed.

## Spec for agents
Build from contract.json only. CSS uses only `--civic-alert-*` variables (check T4). Tests first.
