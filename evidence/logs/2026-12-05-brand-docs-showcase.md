# Brand expression, dogfooded docs site and Saint-Oradoux showcase — 2026-12-05

## Product repository state

- Product repository: `/Users/die/Desktop/civic-ds`, branch `main`, base commit `ff95428`.
- Working state: uncommitted. Record the product commit hash here once it exists; do not infer one.

## Request and plan

The owner asked to work on design and branding: the docs site felt plain, and no mockup showed a public government site built with the components. They chose to (1) dogfood the library in the docs site, (2) build a full fictional municipal site as the showcase, and (3) keep the "Stone and Moor" foundations and add a brand expression layer on top. The owner then authorised the work to run to completion without further questions.

## Decisions

Added to `spec/decisions/DECISIONS.md` as **proposed** (not accepted). Acceptance is the owner's to record:

- SB-0131: the docs site dogfoods the library (tokens, fonts, bundle; Sidebar, Command in Dialog, live previews). This supersedes the "zero JS / system fonts" stance in `docs-site/README.md`. Fonts still load from Google Fonts. Self-hosting through `typography.source.kind: local` (supported by the schema) is the recommended follow-up.
- SB-0132: the Saint-Oradoux demonstration site (`municipal-site` kit) is the reference showcase, rendered from one source in Storybook and at `/showcase/`.
- SB-0133: the brand expression layer over unchanged foundations.

The settled decisions were compared with `HEAD` using `npx sketchbook audit-decisions --git-ref HEAD`: "Settled decisions match the supplied baseline."

## Changes

- **Brand layer** (`brand/`): an original mark (moor horizon over dry-stone courses), wordmark, stone-course motif and `README.md` (usage, colour roles, motif, imagery, voice, and what never to imply). There are no shields, seals, crowns, flags or gradients.
- **Semantic tokens** added with `npx sketchbook tokens add` (with `--no-record`, since SB-0133 covers them): `color.band`, `band-foreground`, `band-muted-foreground`, `band-motif`, `highlight`, `highlight-subtle`, `highlight-subtle-foreground`, `landscape`. Contrast pairs were added for every text and UI use, and T6 passes in both modes. The dark `band` and `band-motif` values were then tuned in `spec/tokens/semantic/dark.tokens.json` (brand 900 and 800) so the band stays distinct from the dark page.
- **Kit** `src/patterns/municipal-site/`: 8 stories (Home, Services, News, NewsArticle, Council, Contact, AccessibilityStatement, HomeDark). It composes 18 existing components (19 before the article figure was removed) with no new components, and its CSS uses semantic tokens only (K1 passes). Pages are plain HTML strings, so the docs build imports the same module in Node through `docs-site/src/kit-loader.mjs`. The component gaps found (site header, footer, link, hero band, event date) are listed in the kit README as candidates for contracts.
- **Docs site**: the shell now uses `civic-sidebar`, a `civic-command` search inside `civic-dialog` (⌘K, Ctrl+K or `/`), and a `civic-toggle` for light and dark that persists. New pages: a branded landing page (hero with a live framed preview of the showcase, facts, brand specimen, live component sampler, principles), `/brand/`, `/showcase/` (7 pages), and live token galleries on Foundations. All 40 component pages have a live preview with civic content and their markup. Patterns are loaded from `harness/kits/index.json`. The Markdown renderer gained tables and bold. Stale copy was corrected: "system fonts only" and the release contents.
- `eslint.config.js`: ignores `docs-site/dist/` and gives browser globals to `docs-site/src/client/`.
- Tests: `playwright/tests/patterns/municipal-site.behavior.spec.ts` (19 tests) and 8 stored screen-reader views.

## Commands and results

| Command | Result |
| --- | --- |
| `npm run check` | All checks passed. The warnings are the existing ones: the Table literal, and C5 for Stepper and Summary List. |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed, once the docs build output was ignored and the client script had browser globals |
| `npm run test:component` | 969 passed, 1 failed. The failure was the first-run screen-reader views for the new kit, written for review by design. After review, the re-run passed. |
| `npx playwright test … municipal-site` | 20 passed (behaviour, axe in light and dark on all 7 pages, outline, landmarks, 320px reflow, labels) |
| `npx sketchbook propagate` | Rebuilt the outputs; O1 passes |
| `npx sketchbook propagate --maintainer` | **Did not complete**: it expects the docs site at `site-dist/index.html`, while this repository builds to `docs-site/dist/`. `check --maintainer` also reports existing M1 failures (no parity audit for beta Stepper and Summary List). Neither was introduced by this work. |
| `npx sketchbook audit-page` over all 60 built pages | No problems, after page titles became native `h1` elements so the outline holds without JavaScript |
| axe-core (WCAG 2.x A/AA and best practice), light and dark, 14 docs and showcase pages | No violations except a moderate `region` best-practice on the docs home skip link. It is the same markup as every other page, which pass; it is open, not fixed. |
| Keyboard search, theme persistence and narrow drawer (Playwright script) | Ctrl+K opens the palette, typing filters, Enter navigates, the theme survives a reload, and the drawer opens at 390px. No page errors. |

## Visual evidence

Screenshots are in [`../assets/screenshots/2026-12-05-brand-docs-showcase/`](../assets/screenshots/2026-12-05-brand-docs-showcase/):

- Docs: `docs-home-light`, `docs-home-dark`, `docs-component-dialog`, `docs-brand`, `docs-foundations-dark`, `docs-search-palette`, `docs-drawer-390-dark`.
- Showcase: `showcase-home-light`, `showcase-home-dark`, `showcase-home-320`, `showcase-contact-320`, `showcase-article`, `showcase-council-dark`.

Not captured: RTL. The showcase has no RTL story, and the docs RTL behaviour is unchanged component behaviour. Long-string stress states were not captured either.

## Reviews

- First taste pass, in-session against the rendered screenshots: the footer width fix, the dark band tuning, the hero breakpoint, table code wrapping and the mobile top bar. This pass was not independent.
- Independent fresh-context review of the diff (general-purpose agent, correctness, accessibility and copy). Fixed:
  - The search button had no accessible name at narrow widths.
  - The "swap brand/ and everything follows" claim overstated what changes; the copy and the kit README now name the inline strings.
  - The header now says "Fictional commune, Creuse".
  - Example links pointed to dead `#` anchors; they now go to real pages.
  - The winter market date was a Sunday.
  - The accessibility statement mentioned a collection map that does not exist.
  - Overclaims: the hero metric row is removed, and the 24×24 target is now described as equal to the WCAG 2.5.8 minimum.
  - The theme now follows a system change when no choice is stored.
  - The preview server binds to 127.0.0.1.
  - Markdown links are restricted to safe schemes, and pattern card text is escaped.
  - Left open: the Storybook URL falls back to localhost when `STORYBOOK_URL` is unset.
- Anti-slop refinement. The owner asked for it after the first pass: "several AI-indicators too noticeable, like the lateral highlighted line". It used the project skill `design-refiner` (`.agents/skills/design-refiner`), the UX Agent studio slop catalog and detector, and an unanchored `design-critic` review (docs site 28/40, showcase 25/40, both "interchangeable" before the changes). Changed:
  - **Side stripes removed:** the heather border on the lead news card, the `.notice` accent edge on every docs notice, and the grey rail on the services category links.
  - **Heather rule over every section heading removed.** Heather now appears only in the demonstration notice.
  - **Eyebrow labels removed** from every docs page, the docs hero, the showcase hero and the footer. Tracked uppercase subtitles became sentence case, including "Fictional commune, Creuse" in the wordmark SVG.
  - **Template scaffolds replaced:**
    - The six icon-tile task cards are now a plain list of task links.
    - The news card grid is now a headline list, where the newest story leads by size, not colour.
    - The docs hero metric row is removed.
    - The numbered (01–06) principles with heather rules became a definition list.
    - The six identical "Explore" cards became a list of links.
    - The councillor cards became a divided list.
  - **Decoration removed:** dot-grid backgrounds (sampler and component previews), fake browser chrome around the hero preview, the placeholder motif "photo" in the news article, the floating shadow on the hero search panel and the tinted event date tiles.
  - **Motif follows the brand rule.** It was behind the hero and footer copy, which the brand README forbids. It is now one 48px course of stones along the edge of each band.
  - **Copy:**
    - Hero headlines are now specific ("What do you need from the town hall?").
    - Aphoristic lines were rewritten.
    - Em dashes in docs copy went from 52 to 2.
    - Process IDs were removed from the landing notice.
    - Showcase dates are consistent with their weekdays.
  - **Chrome:** the docs-only showcase bar was merged into the kit's demonstration notice through a new `docsHref` option, so the page has one strip above the header, not two.
  - **Narrow screens:** a shorter search placeholder (no truncation at 320px), tighter navigation spacing and end-aligned opening hours.

## Refinement verification

| Command | Result |
| --- | --- |
| `npm run lint`, `npm run typecheck` | Passed |
| `npm run check` | All checks passed, after `npx sketchbook propagate` and removing `aspect-ratio` from the kit catalog, since the article figure is gone (K1) |
| `npx playwright test -c playwright/playwright.config.ts municipal-site screen-reader/stories -g unicipal` | 20 passed. The 8 stored screen-reader views were regenerated, reviewed and re-run green. |
| `npm run test:component` (full suite, after the refinement) | 970 passed (4.5 min) |
| `npx sketchbook audit-page` on the docs home, brand, dialog and all 7 showcase pages | No page-outline issues |
| axe-core (WCAG 2.x A/AA and best practice), light and dark, 13 docs and showcase pages | Clean, except a moderate `region` best-practice on the docs home skip link. Cause: on the home page the brand link points at the current page, so axe's first page link is inside the `civic-sidebar-menu-button` shadow root, and `compareDocumentPosition` across shadow DOM is not "following". It is an axe limitation, not a user-facing defect. |
| Screenshots | Recaptured above, after the refinement |

## Follow-up

- Owner: accept, amend or reject SB-0131, SB-0132 and SB-0133.
- Self-host IBM Plex (`typography.source.kind: local`) so the docs and showcase make no third-party requests.
- Align `propagate --maintainer` with `docs-site/dist/`, or configure the docs output path, so O1 and M1 maintainer checks can record docs builds.
- Contracts for the gaps listed in the municipal-site README (site header with a narrow-screen menu, footer, link).
- Recheck the municipality's website status before any public promotion (MUNICIPALITY-DECISION).
- The axe `region` best-practice on the docs home skip link is a shadow-DOM limitation (see above). Revisit if axe changes its first-page-link logic.
- Narrow screens: the showcase navigation wraps "Contact" onto a second line at 320px. The fix is the site-header contract with a disclosure menu, already listed as a component gap.
- `civic-stepper` small: the "Eligibility" and "Details" labels touch in narrow columns (docs home sampler). This is a component spacing issue for the Stepper owner.
- Showcase states the critique asked for: an error and success state for the contact form, and a no-results state for the home search (`states` pass).
- Set `STORYBOOK_URL` when publishing the docs site; otherwise "Open in Storybook" points at localhost.
