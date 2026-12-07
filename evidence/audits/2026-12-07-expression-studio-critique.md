# Studio critique: expression layer (docs site and municipal showcase)

Date: 2026-12-07. Reviewer: `ux-agent:design-critic`. It ran in isolation and saw no detector output and no author notes.

**Inputs**
- 10 screenshots from `evidence/assets/screenshots/2026-12-07-expression-docs/`
- `docs-site/src/pages/index.mjs`, `docs-site/src/pages/expression.mjs`
- `src/patterns/municipal-site/MunicipalSite.stories.ts`, `municipal-site.css`

**Status:** P1 1, 3 and 4 fixed on 2026-12-07. P1 2 was a full-page screenshot artifact (the sidebar is sticky at 100svh). P2 and P3 are open. See the log. These are agent findings, not a human audit sign-off.

## Score: 28 / 40 (Nielsen)

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | The confirmation page shows no status for the email copy |
| 2 | Match with the real world | 3 | Design-system jargon in the Services alert ("Permit Journey pattern") |
| 3 | User control and freedom | 3 | The confirmation page's only exit is the home page |
| 4 | Consistency and standards | 2 | Topic labels differ between the cards and the category nav; badge variants are mixed; the commune name is inconsistent |
| 5 | Error prevention | 2 | The plot number has no format example |
| 6 | Recognition over recall | 3 | Services rows don't look clickable |
| 7 | Flexibility and efficiency | 3 | — |
| 8 | Aesthetic and minimalist | 3 | Brick-pattern tiles on news cards without a photo |
| 9 | Error recovery | 3 | — |
| 10 | Help and documentation | 3 | The Services lead promises durations and documents that the rows don't give |

**Specificity verdict:** authored, but unevenly.
- The wordmark, illustration family, photo credits and local copy are specific to Saint-Oradoux.
- The 404 copy, the Services grid and the lower half of the docs home are generic.

## Priority issues

1. **P1: the stone-course edge reads as castle crenellation and almost disappears in dark mode.**
   - Redraw the tile with irregular stone widths and depths.
   - End the showcase band above the photo instead of biting into it.
   - Set `--civic-stone-edge-color` in dark mode to a token with at least 1.5:1 against the page.
2. **P1: the docs sidebar background stops partway down the page** (`docs-site/src/layout.mjs`). Make the column stretch, or make the sidebar sticky at full height.
3. **P1: news cards without a photo show a full brick-motif tile.** This is louder than the rule allows: the L2 rule says a news item without an image gets the `spot/news-placeholder` illustration. Use that spot, or drop the media slot.
4. **P1: the Services page has duplicate navigation with conflicting labels**, and its lead promises information the rows don't give. Keep one taxonomy, and either add a description line to each row or cut the promise.
5. **P2: design-system jargon in a resident-facing alert** (`MunicipalSite.stories.ts`, "Permit Journey pattern").
6. **P2: soft card shadows**, which the brief refuses. Set the card elevation to none for Saint-Oradoux and keep the 1px border.
7. **P2: pale colour swatches are invisible on the docs home and the Illustration page.** Use a stronger border on the swatches.
8. **P3: inconsistent channel badges.** In dark mode the hero "Get started" button and the search primary button lose their hierarchy.

## Needs a render check

- the contrast of the edge teeth over photo highlights
- the accessible names of the 22 "Copy" buttons on the Illustration page
- whether the empty `civic-card-media` exposes an empty figure
- the dark "Get started" button against the band at 3:1

## Strengths

- **Photo discipline:** no text on photos, and a visible credit on each.
- **A usable rule:** the L0–L3 levels ("the more serious the moment, the less art").
- **The motion budget holds:** one arrival per page, transform and opacity only, and a reduced-motion override.
