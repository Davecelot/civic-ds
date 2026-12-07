# Personality benchmark: illustration, imagery, motion and state craft

Date: 2026-12-07 · Phase 0 of [`../design/EXPRESSION-LAYER-PLAN.md`](../design/EXPRESSION-LAYER-PLAN.md) · Feeds decision SB-0137 (proposed).

## Method and sources

- **Taste canvases** were made with `extract-taste` (ibelick/skills, vendored in `.agents/skills/`), one per source, in `taste/<slug>/index.html`. Each opens in a browser as a pan-and-zoom canvas.
  - Every canvas has the same **Application** piece, "Empty state · no permit applications yet", so the sources can be compared like for like.
  - The copied source screenshots (`source.*`) are git-ignored and kept for comparison only. All pictures in the canvases are original drawings.
  - All canvases pass `node .agents/skills/extract-taste/measure.mjs check` with no problems.
- **Pattern benchmark** with Chefcito (Mobbin plus design-system docs): [`personality-patterns-benchmark.md`](personality-patterns-benchmark.md).
- **Baseline audit** (`improve-ui` and `baseline-ui`): [`../audits/2026-12-07-improve-ui-baseline.md`](../audits/2026-12-07-improve-ui-baseline.md).

| Canvas | Source | Feels (from the canvas header) |
|---|---|---|
| [`taste/saint-oradoux-baseline`](taste/saint-oradoux-baseline/index.html) | our docs home and showcase (before) | calm, service-first civic; slate band over granite, type does all the work, one heather dash, colour-only motion |
| [`taste/carbon`](taste/carbon/index.html) | carbondesignsystem.com | engineered calm; one cyan hero band; a thin serif voice over blueprint-like UI drawings |
| [`taste/helsinki-hds`](taste/helsinki-hds/index.html) | hds.hel.fi | plain, square and municipal, carried by one saturated blue block and a soft wave edge |
| [`taste/helsinki-helfi`](taste/helsinki-helfi/index.html) | hel.fi | a civic front page with nerve: deep blue blocks, square black buttons, soft tinted panels, the wave as a seam |
| [`taste/govuk`](taste/govuk/index.html) | design-system.service.gov.uk | plain-spoken and sturdy; personality lives in a yellow focus |
| [`taste/uswds`](taste/uswds/index.html) | designsystem.digital.gov | friendly federal; stacked flat colour bands, a whisper-thin headline, one warm geometric illustration |
| [`taste/nl-design-system`](taste/nl-design-system/index.html) | nldesignsystem.nl | community-run and warm inside strict rules; pictures held in an owned frame shape |
| [`taste/canada`](taste/canada/index.html) | design.canada.ca | plain, institutional, sure of itself; one red rule, every link underlined, nothing moves |

Captures were taken in headless Brave, which rendered dark schemes where the site had one (our own site, NL). Values read by eye are listed in each canvas header and its build report. Measured motion versus documented motion is called out below.

## What the references agree on

1. **Personality comes from one owned shape, used with discipline, not from decoration.**
   - Helsinki uses its wave edge (koros) only where a colour block meets the page or where it cuts a hero photo. Measured: period 96px, depth 14px on HDS; 69 and 11 on hel.fi.
   - NL frames pictures in one owned shape.
   - Canada has a single 72×6 red rule under the page title.
   - Our stone-course motif can play the same role, but today it is a near-invisible 48px strip.
2. **Colour blocks, not effects.** Every reference uses one saturated block colour for the hero and notices, pale tints for panels, and white or light grey for everything else. None uses gradients or soft shadows. This already fits our brand rules.
3. **Illustration is flat, drawn from the system's own world, and rationed.**
   - Carbon draws its own UI parts in two or three tints of one blue, with a flat offset tint instead of a shadow.
   - Helsinki uses flat shapes with a single outline colour.
   - USWDS has one 2px-stroke geometric scene per hero, cropped by the band edge.
   - GOV.UK and Canada keep pictures out of task content.
   - Pictograms (monoline, 48px or more) are kept separate from illustrations everywhere.
4. **Public-sector sites barely animate.**
   - GOV.UK, USWDS, NL and Canada run no transitions on content.
   - Helsinki's only motion is a 200ms chevron turn.
   - Carbon measured 70ms (`cubic-bezier(.2,0,.38,.9)`) and 110ms on controls. Its expressive 400–700ms family is documented, but was not seen running on the home page.
   - Personality lives in **state craft** instead: GOV.UK's yellow focus fill with a 4px black bar, USWDS's 4px outline offset 4px, a thickening underline on hover, a 2px press drop, and whole-tile hover fills.
5. **Small helpful interactions beat motion.** Examples: Canada's "Did you find what you needed? Yes/No" that turns into a thank-you, "Copied" in place, and a submit button that keeps its width and says "Sending…".

## Where we are thin (baseline canvas and audit)

- **No pictures.** There are 0 images, 0 illustrations and 0 video. The empty state is a 40px icon on a muted tile (`--civic-empty-media-icon-bg`).
- **Accents are underused or misused.** Heather appears only as an 8×2 dash. Moss is reserved for illustrations that don't exist. The Foundations spacing bars use heather as a large fill, which breaks the brand rule (baseline-ui).
- **The motif is a footnote.** In dark mode it is `brand-800` on the band, close to invisible, and it never reaches cards, empty states or images.
- **Motion is colour fades only.** There are no feedback or success moments.
- **Focus has no personality.** Focus ring, input border and hint text share one grey (`color.ring` = `color.input` = `muted-foreground` = neutral-400).
- **Four verified UI defects to fix first** (from the improve-ui audit):
  - the top bar overflows at 320px
  - the footer list is offset
  - Stepper `size="small"` labels don't shrink
  - the sampler badges vanish in dark mode

## Direction for Saint-Oradoux (target taste)

```
Feels:  a calm civic service with a sense of place: slate blocks, granite ground, stone-course edges, one heather moment
Rules:  1 The stone-course edge (fixed courses, never wavy) appears only where colour changes or across a hero picture; max one per view
        2 Pictures: flat granite tints + slate, 1.5-unit monoline on a 32-unit grid, one outline colour, heather ≤ 5% and only on success
        3 Controls move 100–150ms on the standard curve; one 300ms arrival per page, on success or first paint; nothing loops
        4 Focus is the loudest state: a dedicated focus token distinct from input borders, 3px ring, 2px offset, instant
        5 Photos: documentary (place, buildings, hands at work), ≈10% desaturated, cut by the stone edge, never text on top
Avoid:  gradients, soft shadows, mascots, confetti, wavy ornaments, drawn controls that look clickable, humour on error pages
```

**Expression levels.** Use one per surface and pick it by how serious the moment is, following the Chefcito benchmark:

| Level | Asset | Where |
|---|---|---|
| L0 | text only | tables, tiles, repeated empty states, dense forms |
| L1 | pictogram, 48–96px, one colour | errors, 404/500, permission, service directory, onboarding steps |
| L2 | spot illustration, 160–240px, granite tints with optional heather | first use, success or confirmation, news without an image |
| L3 | scene illustration or photo, 16:9 | hero, editorial, news header, docs home |

**Motion, refined from Phase 1 of the plan.** The research supports a smaller set than first planned:
- Keep `fast` 150, `normal` 200 and `slow` 300.
- Add only `instant` = 100ms (the foundation step already exists), for press and toggle feedback.
- Add one `expressive` easing (`cubic-bezier(.4,.14,.3,1)`), used only for the single 300ms arrival.
- No 400–700ms step. No reference uses it in civic content, and it conflicts with "no attention-seeking animation".

**Borrowed micro-interactions:**
- in-place "Copied"
- a fixed-width submit that shows "Sending…"
- per-file upload status
- a page-feedback "Was this useful? Yes/No" that becomes a thank-you
- whole-card hover fill with a fixed arrow
- a thicker underline on link hover

All of them are zero-duration or 100–150ms.

**Rejected:**
- Carbon's per-letter canvas hero (it has no pause control).
- NL's saturated purple and pink bands and lime focus.
- USWDS's two competing accent colours.
- Two saturated block colours side by side (Helsinki).
- Drawn controls that look clickable (Carbon).
- Duolingo- or Wise-style celebrations.

## Changes to the plan

- **Phase 1:** the motion token set shrinks as described above. Add a **dedicated focus token** (semantic, contrast-paired) and fix the shared grey roles.
- **Phase 2:** the pictogram grid and stroke follow the canvases (1.5 units on 32). The **stone-course edge** becomes a brand asset and a CSS utility with fixed proportions, replacing the decorative strip.
- **Phase 3:** add the "photo cut by the edge" treatment and the motif-tile fallback for news without an image.
- **New PR 0, before the expression work:** fix the four improve-ui defects and the heather-fill violation.
