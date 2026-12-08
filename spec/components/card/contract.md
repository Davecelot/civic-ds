---
component: Card
status: code-only
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: visual reference (shadcn/ui Card), harness process (contract-first standard)
---

# Card

> A surface that groups related content and actions. A family of seven elements, plus a proposed eighth, `civic-card-media` (SB-0139). Typed spec: [contract.json](./contract.json).

## 1. Purpose
Group related content (a summary, a form section, a settings block) on a bordered surface, with an optional header, action and footer. Not for navigation lists (use Item) and not a page layout container.

## 2. Anatomy
`civic-card` is the surface. Its default slot holds `civic-card-header` (with `civic-card-title`, `civic-card-description`, optional `civic-card-action`), `civic-card-content` and `civic-card-footer`. Every part is its own custom element with a default slot.

**Proposed (SB-0139):** an optional `civic-card-media` as the first child, before the header. It holds one `img`, `video` or `civic-illustration` in a frame at the chosen ratio, full-bleed to the card edge (no inner padding), and an optional `slot="credit"` line under the frame. Parts: `frame`, `motif` (drawn only when nothing is slotted), `credit`.

## 3. Props / API
| Element | Prop | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `civic-card` | `size` | medium, small | medium | 24px or 16px padding and gap |
| `civic-card-media` (proposed) | `ratio` | 4/3, 16/9 | 4/3 | CSS `aspect-ratio` on the frame; reflects. 4/3 is the brand card crop, 16/9 the hero crop (Q3, Q6, Q7) |
| other parts | none | | | content only |

`civic-card` sets `data-has-media` on itself from `slotchange` when its first element child is `civic-card-media` (proposed), and drops its top padding so the frame meets the border.

`civic-card-header` sets `data-has-action` on itself from `slotchange` when a `civic-card-action` child exists, and lays title and description in the first column and the action in the last, spanning both rows.

## 4. Variant matrix
`size`: medium, small (2 combinations). Proposed: `civic-card-media` `ratio` 4/3, 16/9, each with image, illustration or empty (motif), with and without credit.

## 5. Roles and color
| Part | Color |
| --- | --- |
| card | `card` background, `card-foreground` text, 1px `border` |
| description | `muted-foreground` |
| media ground (proposed) | `illustration.surface`, motif stroke `band-motif` |
| media credit (proposed) | `muted-foreground` on `card` |

**Media tokens (SB-0139, added before approval, Q9):**

| Token | Alias | Use |
| --- | --- | --- |
| `card.media.bg` | `{illustration.surface}` | Frame ground behind an illustration, a loading image or the motif |
| `card.media.motif` | `{color.band-motif}` | Stone-courses stroke when no image is slotted |
| `card.media.saturation` | `{imagery.saturation}` (semantic number 0.9, aliases `{opacity.90}`) | `filter: saturate()` on slotted `img` and `video` only (Q5) |
| `card.media.credit.fg` | `{color.muted-foreground}` | Credit text |
| `card.media.credit.font-size` | `{font.size.caption}` | Credit text |
| `card.media.credit.line-height` | `{font.line-height.caption}` | Credit text |
| `card.media.credit.gap` | `{space.stack.sm}` | Space between frame and credit |

The token pipeline has no filter `$type` (T1 accepts color, dimension, fontFamily, fontWeight, duration, cubicBezier, number and shadow), so the treatment is a number token inside `saturate()` rather than a filter string; no literal is needed. New contrast pair: `card.media.credit.fg` on `card.bg` (text). The motif and illustration ground are decorative and need no pair.

## 6. States
None: the card is not interactive.

## 7. Dimensions and layout
Radius `radius.large` (14px), shadow `elevation.sm`. Vertical padding and gap 24px (16px for `small`); header, content and footer inset by the same amount, read from the card through a private custom property. Header gap 8px. Proposed media: frame width 100% of the card, height from `ratio`, top corners rounded to `card.radius` minus `card.border-width` (a `calc()` over card variables), no inner padding; a slotted `img` or `video` fills it with `object-fit: cover`; a `civic-illustration` is centred (use `size="fluid"`). The credit sits 8px under the frame, inset like the header.

## 8. Typography
Title 16px, weight 600, line-height 1. Description 14px, muted. Proposed credit: caption size (12px), muted.

## 9. Accessibility
- No roles or ARIA: a card is a visual grouping, so its content keeps its own semantics. Put a real heading inside `civic-card-title` when the card belongs in the document outline.
- Text contrast: card text and muted description are checked against the card background in both modes.
- Reflows with the container; no fixed widths (WCAG 1.4.10).
- Proposed media: `alt` is the consumer's. Say what the photo shows and why it is on the page; a decorative photo or illustration takes `alt=""` (or no `label` on `civic-illustration`). The motif is `aria-hidden`. The credit is visible text, never a tooltip or `title`, and its links are underlined; reading order is media, credit, header. When the photo is decorative (`alt=""`), that makes the credit the card's first text; if that reading order matters, put the credit in the card footer instead of the media credit slot (it stays visible and credited). Never put text over the photo (SB-0137). Under `dir="rtl"` the frame and credit follow logical properties; photos are not mirrored, illustrations mirror only when the asset allows it (SB-0138).

## 10. Usage
### Behavior
Static. The action stays at the end of the header whatever the title length.
### Composition
Header with a `civic-button` in `civic-card-action`; form fields in `civic-card-content`; buttons in `civic-card-footer`.
### Choosing the props
Use `size="small"` for dense grids and side panels. Proposed: add `civic-card-media` only where a photo or spot illustration helps people recognise the place or service (L2 or L3 in SB-0137, one level per surface); dense grids, tables and tiles stay text-only (L0). `ratio="4/3"` by default, `16/9` for wide or featured cards.
### Do / Don't
- Do keep one clear title per card. Don't nest cards.
- Do credit every CC BY photo in `slot="credit"` ("Photo: Author, CC BY 4.0"); for a decorative photo whose credit should not be the card's first text, put the credit in the card footer instead. Don't put text, logos or a repeated placeholder in the media; leave it empty for the motif tile.

## Realizations
### Figma
Deferred (SB-0129). The active coded-output scope does not claim a Figma realization. Historical design work remains available in the evidence workspace but is not a current deliverable.
### Web
Complete. `src/components/card/`: `Card.ts` (`civic-card`), `CardHeader.ts`, `CardTitle.ts`, `CardDescription.ts`, `CardAction.ts`, `CardContent.ts`, `CardFooter.ts`, `CardMedia.ts` (`civic-card-media`, SB-0139); one shared `Card.scss`. Shadow parts only on `civic-card-media` (`frame`, `motif`, `credit`); every other host is its own surface.
### Coverage
Behavior spec `playwright/tests/card/card.behavior.spec.ts`: all seven elements registered; border, radius, padding, gap from tokens; size small tightens padding, gap and part inset; parts outside a card use the default inset; card colors in light and dark; title and description typography; data-has-action set and cleared with slotchange; action at the end spanning both rows; no roles or ARIA on any part; content in reading order; axe clean (default, with action, small, content only). Media (SB-0139): `civic-card-media` registered, `ratio` reflects (4/3 default, 16/9); frame, motif and credit parts; full-bleed with `data-has-media` (set only when first, cleared on removal), top corners at the card radius minus the border; ground, motif and credit tokens in light and dark; credit under the frame at the credit gap, inset like the header, hidden when empty; slotted `picture` and `img` desaturated with `card.media.saturation`, `img` covers the frame; motif only when nothing is slotted, `aria-hidden`; decorative `alt=""` out of the accessibility tree; reading order media, credit, header; no roles or ARIA; axe clean with media in light and dark. A link nested in the credit cannot be styled from the shadow root: give it `color: inherit` (the stories do).
### Known drift
- Header and footer borders (class hooks in the visual reference) are not in v1.
- Parts read their inset from the card through a private custom property.

## Open questions
Q1 and Q2 answered. Q3–Q9 (media proposal) accepted by Davecelot on 2026-12-07 with the recommendations; detail in contract.json:

- Q3: name the prop `ratio` (matches `civic-aspect-ratio`), not `aspect`.
- Q4: an empty media frame draws the stone-courses motif tile.
- Q5: treatment as the number token `imagery.saturation` = 0.9 inside `saturate()`, on `img` and `video` only.
- Q6: default `4/3` (brand card crop).
- Q7: CSS `aspect-ratio` on the frame, not a nested `civic-aspect-ratio`.
- Q8: credit is plain visible text, no figure/figcaption.
- Q9: add the media tokens before approval, together with a regenerate.

## Spec for agents
Build from contract.json only. CSS uses only `--civic-card-*` variables (check T4). Tests first.
