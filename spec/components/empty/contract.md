---
component: Empty
status: code-only
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: visual reference (shadcn/ui Empty), harness process (contract-first standard)
---

# Empty

> A placeholder for a view with nothing to show. A family of six elements. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Explain an empty list, table, search or inbox, and offer the next step. Not for errors (use Alert) or loading (use Skeleton or Spinner).

## 2. Anatomy
`civic-empty` is a centered column. It holds `civic-empty-header` (with `civic-empty-media`, `civic-empty-title`, `civic-empty-description`) and `civic-empty-content` (actions).

## 3. Props / API
| Element | Prop | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `civic-empty-media` | `variant` | primary, icon | primary | icon: 40px muted rounded square with a 24px svg |
| other elements | none | | | content only |

## 4. Variant matrix
`civic-empty-media` `variant`: primary, icon.

## 5. Roles and color
Title uses the inherited text color. Description `muted-foreground`; links inside it are underlined and turn `primary` on hover. Icon media: `foreground` on `muted`.

## 6. States
None, apart from link hover and focus inside the description or content.

## 7. Dimensions and layout
Padding 24px, 48px from 768px wide; gap 24px; radius `radius.surface`. Header and content are at most 48 characters wide, centered, gap 8px (header) and 16px (content). Media sits 8px above the title. No border by default; style the host to add one.

## 8. Typography
Title 18px, weight 500. Description and content 14px. Text is centered and balanced.

## 9. Accessibility
- No roles: the content keeps its own semantics. Use a real heading element in `civic-empty-title` when it belongs in the outline.
- Decorative media is `aria-hidden` (author's responsibility; stories show it).
- Description links are underlined: color is not the only cue (WCAG 1.4.1).
- Reflows: widths are maximums, so narrow containers wrap (WCAG 1.4.10).

## 10. Usage
### Behavior
Static.
### Composition
Icon media + title + description, then one primary `civic-button` and an optional link in `civic-empty-content`.

With an illustration (SB-0137, SB-0138): put one `civic-illustration` in `civic-empty-media` with the default `primary` variant, never in `variant="icon"` (its 24px svg rule is for UI icons). Choose one expression level for the surface:

| Moment | Level | Markup |
| --- | --- | --- |
| First use of a whole region or page | L2 spot | `<civic-illustration asset="spot/first-use" size="small">` (160px) |
| No results filling a page region | L2 spot | `asset="spot/no-results" size="small"` |
| Success that ends a task | L2 spot | `asset="spot/success"`: the only art that may use heather |
| A region that cannot load (offline) | L2 spot | `asset="spot/error-offline"`, next to an Alert that carries the announced message; never coloured red |
| In-page or panel empty state tied to a service | L1 pictogram | `<civic-illustration asset="pictogram/permit" size="medium">` (64px) |
| Tables, cards, tiles, dashboards, frequent filter results | L0 text | no media, or `variant="icon"` with a UI icon |

The art is decorative: leave `label` unset so it stays `aria-hidden`; the title and description carry the message. One level per surface: no illustration in an Empty that sits inside a card with `civic-card-media` or next to another illustration.
### Choosing the props
`variant="icon"` for a quiet icon tile; the primary variant for illustrations (`civic-illustration`), images or avatar groups.
### Do / Don't
- Do say what to do next. Don't leave people at a dead end.
- Do pair the art with a title that says the same thing. Don't let the art carry the message, label it, or use it for an error the page must announce (use Alert).

## Realizations
### Figma
Deferred (SB-0129). The active coded-output scope does not claim a Figma realization. Historical design work remains available in the evidence workspace but is not a current deliverable.
### Web
Complete. `src/components/empty/`: `Empty.ts` (`civic-empty`), `EmptyHeader.ts`, `EmptyMedia.ts`, `EmptyTitle.ts`, `EmptyDescription.ts`, `EmptyContent.ts`; one shared `Empty.scss`.
### Coverage
Behavior spec `playwright/tests/empty/empty.behavior.spec.ts`: all six elements registered; centered column, gap, padding 24px / 48px from 768px, radius; balanced text; header and content max 48ch, centered, gaps; icon media: 40px muted rounded square, 24px svg; primary media has no box; variant reflects and updates; title and description typography and colors in light and dark; description links underlined, primary on hover; no roles or ARIA; axe clean (all stories). Illustration composition: first use, no results, success, offline (beside an Alert) with a 160px spot and a service panel with a 64px pictogram; the art is `aria-hidden` with no role or label, drawn at its box size in the primary media (no box, margin above the title kept); axe clean in light and dark.
### Known drift
- Description line-height 1.5 (visual reference 1.625).
- No tracking-tight (no token).
- Max width is 48ch (reference: 24rem).
- No built-in border.

## Open questions
None open (Q1, Q2 answered in the contract).

## Spec for agents
Build from contract.json only. CSS uses only `--civic-empty-*` variables (check T4). Tests first.
