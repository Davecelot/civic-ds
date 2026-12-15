---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-08
approved-contract: sha256:8c3a7786f4d8108eeac4501aa7aede7cc074ce9f8bf9ba95fd490ecac4ae71cd
approved-plan: sha256:aa56f1beefd557e7268034e928005a8dd14304c87c6c0f587be4a496f7301e11
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:5d72558b2c3f6c5dd4f82722e50503bb8c77718aed175ab105c5d8b77cf8790a
confirmed-by: Davecelot
---

# Plan: Card (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-card` according to `spec/components/card/contract.json`: A surface that groups related content and actions: header, title, description, action, content and footer (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/card/contract.json` |
| 2 | `src/components/card/Card.ts` |
| 3 | `src/components/card/CardHeader.ts` |
| 4 | `src/components/card/CardTitle.ts` |
| 5 | `src/components/card/CardDescription.ts` |
| 6 | `src/components/card/CardAction.ts` |
| 7 | `src/components/card/CardContent.ts` |
| 8 | `src/components/card/CardFooter.ts` |
| 9 | `src/components/card/Card.scss` |
| 10 | `src/components/card/Card.styles.ts` |
| 11 | `src/components/card/Card.stories.ts` |
| 12 | `src/components/card/index.ts` |
| 13 | `playwright/tests/card/card.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/card/card.behavior.spec.ts`.

- all seven elements registered
- border, radius, padding, gap from tokens
- size small tightens padding, gap and part inset; parts outside a card use the default inset
- card colors in light and dark
- title and description typography
- data-has-action set and cleared with slotchange; action at the end spanning both rows
- no roles or ARIA on any part
- content in reading order
- axe clean (default, with action, small, content only)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none (generic container).
- Accessible name: None. Card has no role, so it is not a landmark or a named region; the title is a visual heading. For a heading in the document outline, put a real heading element inside civic-card-title..
- ARIA: no roles or ARIA on any card element: content keeps its own semantics.
- ARIA: civic-card-header sets data-has-action (presentation only).
- WCAG references: 1.3.1, 1.4.3, 1.4.10.

## Risks and known drift

- header and footer borders: the reference implementation adds padding with [.border-b] and [.border-t] class hooks
- part inset: the reference implementation hard-codes px-6 on each part and relies on size variants reaching them through group selectors

## Open questions

- Q1 (answered): How does the header know it has an action, without sibling selectors across shadow roots? Answer/recommendation: Host attribute from slotchange (data-has-action)..
- Q2 (answered): Optional header and footer borders? Answer/recommendation: Out of scope for v1..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 card media)

Status: **proposed; needs the owner's approval** (`sketchbook approve card --by <name>`). Basis: SB-0137 point 1 (levels L2/L3, one level per surface) and point 4 (owned or CC0/CC BY documentary photos with a recorded source, about 10% desaturation, never text over photos, a motif tile when no image); SB-0138 (`civic-illustration`); proposed record SB-0139. Evidence: `brand/README.md` Imagery (16:9 hero, 4:3 card) and the news-card recommendation in `evidence/research/personality-patterns-benchmark.md` section 2. Test-first: red against the current implementation, then green.

### Scope
A new sub-element `civic-card-media`, modelled like the other card parts (own file, shared `Card.scss`, no shadow parts beyond `frame`, `motif`, `credit`):
- `ratio` 4/3 (default) | 16/9, reflected, applied with CSS `aspect-ratio` on the frame (Q3, Q6, Q7).
- Full-bleed: `civic-card` sets `data-has-media` from `slotchange` when its first element child is `civic-card-media` and drops `padding-block-start`; the frame has no inline padding and rounds its top corners to `card.radius` minus `card.border-width`.
- Slotted `img` and `video`: `width: 100%`, `height: 100%`, `object-fit: cover`, `filter: saturate(var(--civic-card-media-saturation))`. Slotted `civic-illustration`: centred on `card.media.bg`, never filtered.
- Empty default slot: the stone-courses motif inlined (`aria-hidden`) on `card.media.bg`, stroked in `card.media.motif` (Q4).
- `slot="credit"`: a caption line under the frame, inset like the header, hidden when empty (Q8).
- No change to existing parts, props or tokens.

### Files (in order)
1. `spec/tokens/semantic/base.tokens.json` (`imagery.saturation`, `$type` number, 0.9) and the media tokens plus contrast pair in `spec/components/card/contract.json`, then `npm run generate` (Q9; before approval)
2. `playwright/tests/card/card.behavior.spec.ts` (new media tests; record red)
3. `src/components/card/CardMedia.ts` (new element; motif SVG inline)
4. `src/components/card/Card.ts` (`data-has-media` from `slotchange`)
5. `src/components/card/Card.scss` (media, frame, credit and `[data-has-media]` rules)
6. `src/components/card/index.ts` (export)
7. `npm run generate` (rebuilds `Card.styles.ts` and `src/index.ts`)
8. `src/components/card/Card.stories.ts` (media 4/3 and 16/9 with a CC BY photo and credit, illustration, empty motif, RTL, dark; photos from a recorded source under the docs assets, not committed without `SOURCES.md`)
9. `spec/components/card/contract.json` realization files and coverage; `contract.md` Coverage

### Tokens
| Token | Alias |
| --- | --- |
| `card.media.bg` | `{illustration.surface}` |
| `card.media.motif` | `{color.band-motif}` |
| `card.media.saturation` | `{imagery.saturation}` (new semantic number token, 0.9) |
| `card.media.credit.fg` | `{color.muted-foreground}` |
| `card.media.credit.font-size` | `{font.size.caption}` |
| `card.media.credit.line-height` | `{font.line-height.caption}` |
| `card.media.credit.gap` | `{space.stack.sm}` |

The pipeline has no filter `$type` (T1), so the treatment is a number token inside `saturate()`; no `sketchbook-allow-literal` is needed. Only `calc(var(--civic-card-radius) - var(--civic-card-border-width))` combines existing card variables.

### Test plan (behavior spec, written first)
- `civic-card-media` registered; `ratio` reflects, defaults to 4/3; frame `aspect-ratio` is 4 / 3 and 16 / 9; frame width equals the card's inner border-box width (full-bleed, no inline padding)
- card with media first: `data-has-media` set, `padding-block-start` 0, frame top edge at the card's inner border edge; removing the media clears the attribute and restores padding
- media not first (after the header): no `data-has-media`, padding unchanged
- slotted `img`: `object-fit: cover`, computed `filter: saturate(0.9)`; slotted `civic-illustration`: `filter: none`, centred
- empty default slot: motif part present and `aria-hidden`; with an image: motif absent
- credit: rendered under the frame, caption font size, `muted-foreground` color in light and dark, hidden when empty, reading order media, credit, header
- top corner radius equals card radius minus border width; bottom corners square
- `dir="rtl"`: credit aligned to the inline start; image not mirrored
- no roles or ARIA on `civic-card-media`; the `img` keeps its `alt`
- axe clean: photo with alt, decorative photo `alt=""`, illustration, empty motif, with credit link
- existing card coverage still passes

### Risks
- A `<picture>` element: `::slotted()` reaches only the top-level element, so the inner `img` cannot be sized or filtered from the shadow root. Document `img` with `srcset` and `sizes`; for `<picture>`, the consumer styles the inner `img`. Stories cover `img` only.
- `filter` creates a compositing layer per image; fine for a card grid, worth checking on long lists.
- Corner clipping relies on the media's own radius (the card keeps `overflow: visible` so focus rings of card content are never clipped).
- `slotchange` misses a media element moved later in the children; the card re-checks on every `slotchange`, which fires for reordering too.
- Licensing: a CC BY photo without its credit breaks the licence. The credit slot is optional by API; stories and docs show it on every CC BY example, and `SOURCES.md` records each image.
- The motif SVG duplicates `brand/stone-courses.svg`; keep one source (import at build time) if the illustration registry pattern allows it.

### Open questions (all accepted by Davecelot, 2026-12-07, with the recommendation; detail in contract.json)
- Q3 (answered): `ratio`, not `aspect`, to match `civic-aspect-ratio`.
- Q4 (answered): an empty frame draws the stone-courses motif tile.
- Q5 (answered): `imagery.saturation` = 0.9 (number, aliases `{opacity.90}`) inside `saturate()`, `img` and `video` only.
- Q6 (answered): default 4/3.
- Q7 (answered): CSS `aspect-ratio`, no nested `civic-aspect-ratio`.
- Q8 (answered): credit as plain visible text, no figure/figcaption.
- Q9 (answered): media tokens, contrast pair and `imagery.saturation` added before approval, then regenerated (done 2026-12-07).
