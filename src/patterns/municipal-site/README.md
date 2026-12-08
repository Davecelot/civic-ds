# Municipal site

A complete fictional municipal website for the Saint-Oradoux demonstration brand, composed from existing Civic DS components. It has a home page with a seasonal weather-alert strip, search, popular tasks, news, opening hours and events; a services index whose categories are vertical tabs; a news list over two pages with a filter-chips demonstration, each of the ten news items with its own full article page; pages for the council, official documents, the civil registry, waste and recycling, the town hall, the e-services portal, the associations directory and heritage and environment; a contact form with an FAQ and an accessibility statement. It closes with a search page with its no-results state, a confirmation page, and 404 and 500 pages — 28 pages in all, all under one branded header and footer with a visible demonstration notice (SB-0132).

## When to use

Use it as the starting point for a small public body's whole website: the pages residents visit most, with the brand layer applied. For a single service flow (eligibility, apply, pay, confirm), use the Permit Journey pattern. The services page links to it.

## What to replace

- The content arrays and copy in `content.ts` (tasks, news, events, opening hours, services, councillors, meetings, article body, council FAQ, contact topics, the accessibility statement, the confirmation and error pages). All of it is invented, including the names, which are deliberately synthetic.
- `brand/` and `brand.config.json` with your own identity. The header, hero and footer read the mark and the motif from `brand/`, and colour comes only from tokens.
- The demonstration notice (`.ms-demo`), once the site is real and official.
- `#page` anchors (Storybook) or `/showcase/…` paths (docs site) with your routes. Pass `base` to `renderShowcasePage`.
- The contact form's `onsubmit="return false"` with your real handler, and the home search with your site search.

## How to adapt

- Layout lives in `municipal-site.css` and uses semantic tokens only. The band colours (`color.band*`), the heather accent (`color.highlight*`) and the motif colour (`color.band-motif`) are brand-expression tokens added in SB-0133.
- Pages are plain HTML strings, so any server or static generator can render them. `renderShowcasePage(page, { base, permitHref, docsHref })` returns one complete page. `docsHref` adds a link back to your documentation inside the demonstration notice.
- Keep one `h1` per page and the `main` landmark. Keep the demonstration notice while any content is synthetic.
- Heather appears only in the demonstration notice. Section headings, tasks and news carry no accent rules or side stripes: hierarchy comes from type size, weight and spacing.

## Component gaps found while composing

The pattern already composes the published library wherever it fits — tabs, dialogs, the sidebar, the table, the stepper and the rest of the batch added in SB-0137. These five were still composed from plain HTML and kit CSS rather than invented as components, and each is a candidate for a future contract, following contract-first and the planning gate:

- **Site header** with brand, main navigation and a narrow-screen menu. Today the navigation wraps; there is no disclosure menu.
- **Site footer** with link groups and contact details.
- **Link** with visited, external and on-dark variants. Plain anchors are styled per surface.
- **Hero / page heading** band with breadcrumb, title and lead.
- **Event date** (`.ms-date`): a plain day and month column, no tile.

## States

- `Home`: weather-alert strip, notice, header, hero with search, popular tasks as a link list, latest news, opening hours, events, footer.
- `Services`: breadcrumb, the category directory as vertical tabs, a notice pointing to the Permit Journey, services grouped with channel badges.
- `News`: news list page 1 with filter-chips demonstration (all/announcements/events), categories and dates, pagination.
- `News2`: page 2 of the news list, reached by the pagination.
- `NewsArticle` … `NewsArticle10`: one full article page per news item — breadcrumb, metadata, body copy, quote, list, a call-to-action alert and related links. Articles 2–10 carry the `news-placeholder` spot; two articles come from the imagery ledger with photos.
- `Council`: councillors with avatars, a meetings table, questions in an accordion.
- `Documents`: a published-documents table with a labelled demo filter and empty state, and arrêté notices as items.
- `Civil`: état civil démarches with their documents, the mairie-of-your-domicile note and a demonstration copy-request form with a radio group, a date input and the order steps in a stepper.
- `Waste`: collection-calendar table with a details dialog, déchèterie directory with pictograms, glass drop points and tips.
- `Mairie`: town hall contacts with a practical-information sidebar.
- `Portal`: static e-services demonstration — labelled sign-in with remember-me checkbox and FranceConnect-style aside, a first-use spot, a failed-sign-in state with an error summary, a supporting-documents upload, and a loading demonstration with skeletons and a spinner.
- `Associations`: eight invented village associations with fictional contact points and meeting cadences.
- `Heritage`: the parish church, the Chemin du Chanvre footpath, the Tours de Crocq and the woods, with church and forest pictograms.
- `Contact`: demonstration notice, labelled form in field sets with a confirmation preview dialog, an FAQ in collapsibles, other contact channels, opening hours.
- `Accessibility`: status alert, statement details, limitations, and two labelled preference-switch demonstrations.
- `HomeDark`: the home page in dark mode.
- `Search`: search results with the no-results empty state (spot `no-results`).
- `Confirmation`: a success panel with the reference number (spot `success`, the page's one 300ms arrival).
- `NotFound`: the 404 page (spot `not-found`), plain copy and ways on.
- `ServerError`: the 500 page, text only (L0).

## Expression (SB-0137)

- One expression level per surface: the services directory uses pictograms (L1), the search, confirmation and 404 pages one spot each (L2), the home hero and news cards photos (L3); two articles come from the imagery ledger with photos, the rest carry the `news-placeholder` spot (L2); the 500 page is text only.
- Photos come from `brand/imagery/` through `media.ts` (`picture()`): AVIF with a WebP fallback, explicit size, `loading="lazy"` except the hero, `saturate(var(--civic-imagery-saturation))`, and a visible credit. Pass `assetBase` to `renderShowcasePage` for where `brand/` is served (`''` in Storybook, `/brand/` on the docs site).
- News cards use `civic-card-media` (SB-0139); an item without a photo leaves the media empty for the motif.
- The home hero band ends in the stone-course edge (`brand/illustration/edge/edge.css`, imported by the stylesheet), once per view, over the photo.
- `renderShowcaseFragment(name, { level })` returns one piece (news cards, directory, no-results, success, 404, 500) without the shell, for documentation pages.
