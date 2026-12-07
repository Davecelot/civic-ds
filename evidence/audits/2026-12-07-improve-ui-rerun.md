# improve-ui re-audit against the Phase 0 baseline

Date: 7 December 2026. Worktree `expression-layer-phase0` (uncommitted changes on top of `51f4e3c`).
Method: `.agents/skills/improve-ui/SKILL.md`. No product files were changed; this report is the only file written. At most three verified findings per surface. Baseline: `evidence/audits/2026-12-07-improve-ui-baseline.md`, plus "Where we are thin" in `evidence/research/personality-benchmark.md`.

How this was run: `npm run docs:build` (the dist was older than `generated/`; 73 pages built). Served with `PORT=4392 node docs-site/serve.mjs` and stopped afterwards. Measured with the repo's Playwright Chromium in **both** light and dark (`colorScheme` forced), at 1440 and 320 px, on `/`, `/components/card/`, `/showcase/` and `/showcase/news/`. The baseline captured dark only.
Captures and scripts are in `/Users/die/.claude/jobs/57095677/tmp/improve-ui-rerun/`: `<page>-<width>-<scheme>.png` (full page) and `-fold.png`, `m.json` (computed styles), `sc-edge-zoom.png`, and `m.mjs`, `m2.mjs`, `m3.mjs`.
No page errors or console errors on any of the 16 loads. Each page has one `h1` and one `main`.

## Baseline findings: status

| # | Baseline finding | Status | Evidence |
| --- | --- | --- | --- |
| 1 | The top bar overflows at 320 px | **Resolved** | The `@media (max-width: 47.99em)` block now comes after the base search-button rule (`layout.mjs:288-295`). At 320 px the search button computes `min-inline-size: 0px` and is 42 px wide. `scrollWidth` is 320 on `/` and `/components/card/` in both themes, and no element overflows the page. The wide tables and code on the card page sit inside `div.table-scroll` and `pre`, both `overflow-x: auto`. |
| 2 | The footer "Overview" link is offset | **Resolved** | `layout.mjs:317` now has `.docs-footer li { margin: 0; }`. Every footer `li` computes `margin-top: 0px`, and the first row shares one top value (2735 on the home page at 1440, 3115 on the card page). |
| 3 | Stepper `size="small"` labels don't shrink | **Resolved** | `Stepper.scss:13` now reads `font-size: var(--_stepper-font-size)`. The `size="small"` stepper in the home sampler computes 12 px (`font.size.caption`) in both themes and at both widths. In `home-1440-*.png`, "Eligibility" and "Details" now read as two labels. |
| 4 | Sampler badges and items vanish in dark mode | **Resolved** | `.home-sampler` now has `background: var(--civic-color-background)` (`index.mjs:245`). In dark the sampler is `rgb(8,10,13)`; the "Online" (secondary) fill is `rgb(35,39,42)`; the "New" badge and the tertiary item have `rgb(35,39,42)` 1px borders. All are visible in `home-1440-dark.png`. The edges stay low-contrast (about 1.3:1), but the contract only asks for a fill and a border, and both are now drawn. |

baseline-ui items from the same report: `text-wrap: pretty` is added (`layout.mjs:360`); `tabular-nums` on `td` is added (`layout.mjs:395`); the Foundations spacing bars now use `--civic-color-primary` instead of heather (`content.mjs:68`). Still open: the raw `letter-spacing: 0.08em` in `layout.mjs:338` and `index.mjs:197`.

Baseline rejected candidates (personality), re-checked:
- **No imagery:** addressed by decision. SB-0137 points 1 and 4 now allow pictures. The docs home has an L3 scene in the hero. The showcase home has a 16:9 CC0 photo with a visible credit, `saturate(0.9)`, cut by the stone edge and with no text over it (`sc-edge-zoom.png`). News has two credited photos and two motif tiles.
- **Weak hero CTA in dark:** still as it was. "Get started" is `variant="secondary"` (`index.mjs:61`) and shows as a dark grey block on the band in `home-1440-dark.png`. In light it now reads well. There is still no contract for on-band buttons, so this stays a decision, not a defect.
- **Two primary buttons in one view:** unchanged ("See the brand" `index.mjs:75` and the sampler's "Continue"). Still ambiguous.
- **No micro-interactions:** partly addressed. The card page now ends with "Was this page useful? Yes / No" (SB-0137 point 6, in-place feedback).

## "Where we are thin": status

| Item | Status | Evidence |
| --- | --- | --- |
| No pictures | Largely resolved | See above. |
| Accents underused or misused | Heather misuse resolved; still thin | The spacing bars are now primary. Heather is still only the eyebrow dash and the brand swatch. No heather success moment was seen on these four surfaces. |
| The motif is a footnote | Changed, unevenly by theme | The motif now reaches card media as the empty-frame tile. In dark it is `#1b2735` on `#0e1822` (about 1.2:1, near invisible). In light it is `#314254` on `#f1f6fa` (about 9.5:1, the loudest graphic on the news page). See the rejected candidate under News. |
| Motion is colour fades only | Partly addressed | Commit `51f4e3c` adds SB-0137 micro-interactions; the page-feedback widget is on the card page. |
| Focus has no personality | **Partly resolved, and the evidence log disagrees with the source** | The ring now has its own width and gap: 3px, offset 2px (`--civic-focus-ring-offset`). Its colour is still the shared grey. At runtime `--civic-color-ring` = `--civic-color-input` = `--civic-color-muted-foreground` = `#707478` (light) and `#9da1a6` (dark). The source is `spec/tokens/semantic/light.tokens.json:82-83` (`{color.neutral.500}`) and `dark.tokens.json:81-82` (`{color.neutral.400}`). But `evidence/logs/2026-12-07.md:135` says commit `bf87c18` set `color.ring` to brand-600 / brand-300. `EXPRESSION-LAYER-PLAN.md:236-245` offers that change or a gap-only alternative, and the owner's instruction was "go with the gap". Either the log is wrong or the colour change was lost. SB-0137 point 6 ("a dedicated focus token distinct from input borders and hint text") is still unmet. This is not listed as a finding below because the right correction (change the token or correct the log) is an owner decision. |
| Four verified defects | All four resolved | See the table above. |

## Design language
- Audited surface: (1) docs home `/` (`docs-site/src/pages/index.mjs` in `layout.mjs`); (2) component page `/components/card/` (`docs-site/src/component-page.mjs` in `layout.mjs`, fed by `spec/components/card/contract.json`); (3) showcase home `/showcase/` and (4) `/showcase/news/` (`docs-site/src/pages/showcase.mjs` shell plus `src/patterns/municipal-site/MunicipalSite.stories.ts`).
- Design sources: `brand/README.md` (Motif, Imagery); `spec/decisions/DECISIONS.md` SB-0137 (accepted) and SB-0139 (proposal; Q3–Q9 accepted by the owner per `spec/components/card/contract.md:97`); `spec/components/card/contract.json` and `contract.md`; `generated/css/tokens.css`.
- Documented decisions: crop "16:9 for heroes, 4:3 for cards" (`brand/README.md:53`); card media `ratio` 4/3 by default and 16/9 for wide or featured cards (`contract.md:27,80`; aiHints use case "civic-card-media ratio=4/3 as the first child (16/9 for a wide card)"); motif used "quietly … at low contrast" (`brand/README.md:42`); an empty media frame draws the motif (Q4); imagery is about 10% desaturated, credited, with no text on photos (SB-0137 point 4); one stone edge per view (SB-0137 point 3).
- Governing owners and consumers: `component-page.mjs` renders every component page; `MunicipalSite.stories.ts` `newsCards` renders the news grid on `/showcase/news/` (and wherever the docs reuse it); `Card.styles.ts` and `Card.scss` own the media frame.
- Explicit exceptions: None documented.

## Findings

### Docs home `/`
No supported findings. Checked: the hero scene in light and dark, the band edge, the sampler in both themes, 320 px reflow (`home-320-light.png`), and the footer. The CTA and two-primaries candidates stay rejected (see above). The stone-course shapes inside the hero illustration are artwork, not a second edge, so SB-0137 point 3 is not breached.

### Component page `/components/card/`

| # | Problem | Evidence | Proposed change | Scope | Confidence |
| --- | --- | --- | --- | --- | --- |
| C1 | The page leaves out the props and parts of the family's sub-elements. For Card this hides `civic-card-media`'s `ratio` and its `frame`, `motif` and `credit` parts, and it states "No shadow parts are documented in the contract". That contradicts the same page's lead ("optional media …") and its "Use for" line, which tells readers to set `ratio=4/3`. | **Contract:** `spec/components/card/contract.json` `elements[0]` (`civic-card-media`) defines `props.ratio` (4/3, 16/9) and three anatomy entries with `part` (`frame`, `motif`, `credit`). **Runtime:** `component-page.mjs` builds Props from `contract.props` and Parts from `contract.anatomy` only (lines 110-150); nothing reads `contract.elements`. The built page shows one prop (`size`) and the sentence "No shadow parts are documented in the contract." (`components-card-1440-light.png`). Reach: 23 contracts have `elements`, and many of them have element-level parts or props (for example accordion 7 parts, command 10, field 11, sidebar 11, pagination 8 props). | In `docs-site/src/component-page.mjs`, also render each `contract.elements[]` entry: add its `props` to the Props section and its anatomy entries that have a `part` to the Parts section, with the element tag as the caption, using the existing `table()` helper. | Every component page whose contract has `elements` (23) | High |

Rejected: the page labels media "(PROPOSAL, SB-0139)" even though `CardMedia.ts` ships. The page shows the contract correctly, and SB-0139 is still a PROPOSAL in `DECISIONS.md`, so the copy cannot change until the decision does.

### Showcase home `/showcase/`
No supported findings. In both themes and at both widths: the photo is `saturate(0.9)`, credited, with no text over it, and cut by one stone edge at the colour change (`sc-edge-zoom.png`). The stone strip above the footer is the brand motif strip (`brand/README.md:42`), not a second edge. No overflow at 320 px.

### Showcase news `/showcase/news/`

| # | Problem | Evidence | Proposed change | Scope | Confidence |
| --- | --- | --- | --- | --- | --- |
| N1 | The news cards crop their media at 16:9, the brand's hero crop, although they are ordinary cards in a three-column grid (about 355 px wide at 1440). | **Contract:** `brand/README.md:53` "Crop with Aspect Ratio (16:9 for heroes, 4:3 for cards)"; the card contract makes 4/3 the default and keeps 16/9 for "wide or featured cards" (`contract.md:27,80`; aiHints use case "A news, place or service card…: ratio=4/3 … (16/9 for a wide card)"). SB-0137 point 1 also keeps 16:9 for L3 (hero, editorial, news *header*). **Runtime:** `MunicipalSite.stories.ts:368` renders `<civic-card-media ratio="16/9">` for every news card. All four frames measure 355 px wide with `ratio="16/9"` in both themes (`m2` output; `showcase-news-1440-light.png`). | Change `ratio="16/9"` to `ratio="4/3"` at `src/patterns/municipal-site/MunicipalSite.stories.ts:368`, and update the matching assertion at `playwright/tests/patterns/municipal-site.behavior.spec.ts:97`. | News grid in the municipal-site pattern (showcase `/showcase/news/` and the docs that reuse it) | Medium. The rule and the runtime are deterministic. The test shows the implementer chose 16/9 on purpose, but no design decision records why. |

Rejected candidates (raise as decisions):
- **The motif tile is loud in light and invisible in dark.** `card.media.motif` maps to `color.band-motif`: `#314254` on `#f1f6fa` in light (about 9.5:1) and `#1b2735` on `#0e1822` in dark (about 1.2:1). `brand/README.md:42` asks for the motif "quietly … at low contrast", so light breaks that intent. The owner accepted the token mapping in Q9, and the fix needs a choice of token, so this is not a finding.
- **Card headers sit at different heights.** Cards with a photo credit have their header 24 px lower than motif cards in the same row (591 vs 567). The contract puts the credit under the frame on purpose, and the fix is ambiguous (reserve space or move the credit).

## Improve first
C1. It has deterministic evidence: the page states something the contract contradicts. It reaches 23 component pages. The fix is in one generator file and uses an existing helper.

Owner decisions this audit could not settle: the focus-ring colour, where `evidence/logs/2026-12-07.md:135` contradicts the token source and SB-0137 point 6 is still unmet; the light-theme motif contrast; and the dark-theme hero CTA.
