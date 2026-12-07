# Municipal site

A complete fictional municipal website for the Saint-Oradoux demonstration brand, composed from existing Civic DS components. It has a home page with search, popular tasks, news, opening hours and events. It also has a services index, a news list and an article, a council page, a contact form, an accessibility statement, a search page, a confirmation page and 404 and 500 pages. Every page shares one branded header and footer and carries a visible demonstration notice (SB-0132).

## When to use

Use it as the starting point for a small public body's whole website: the pages residents visit most, with the brand layer applied. For a single service flow (eligibility, apply, pay, confirm), use the Permit Journey pattern. The services page links to it.

## What to replace

- The content arrays at the top of `MunicipalSite.stories.ts` (tasks, news, events, opening hours, services, councillors and meetings) and the copy written inline in the page functions: the brand name and place in the header and footer, the hero, the article body and the accessibility statement. All of it is invented, including the names, which are deliberately synthetic.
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

These were composed from plain HTML and kit CSS rather than invented as components. Each is a candidate for a future contract, following contract-first and the planning gate:

- **Site header** with brand, main navigation and a narrow-screen menu. Today the navigation wraps; there is no disclosure menu.
- **Site footer** with link groups and contact details.
- **Link** with visited, external and on-dark variants. Plain anchors are styled per surface.
- **Hero / page heading** band with breadcrumb, title and lead.
- **Event date** (`.ms-date`): a plain day and month column, no tile.

## States

- `Home`: notice, header, hero with search, popular tasks as a link list, latest news, opening hours, events, footer.
- `Services`: breadcrumb, category navigation, a notice pointing to the Permit Journey, services grouped with channel badges.
- `News`: news list with categories and dates, pagination.
- `NewsArticle`: breadcrumb, metadata, body copy, quote, list, a call-to-action alert, related news.
- `Council`: councillors with avatars, a meetings table, questions in an accordion.
- `Contact`: demonstration notice, labelled form in field sets, other contact channels, opening hours.
- `AccessibilityStatement`: status alert, statement details in a summary list, limitations, contact action.
- `HomeDark`: the home page in dark mode.
- `Search`: search results with the no-results empty state (spot `no-results`).
- `Confirmation`: a success panel with the reference number (spot `success`, the page's one 300ms arrival).
- `NotFound`: the 404 page (spot `not-found`), plain copy and ways on.
- `ServerError`: the 500 page, text only (L0).

## Expression (SB-0137)

- One expression level per surface: the services directory uses pictograms (L1), the search, confirmation and 404 pages one spot each (L2), the home hero, news cards and the article photos (L3); the 500 page is text only.
- Photos come from `brand/imagery/` through `media.ts` (`picture()`): AVIF with a WebP fallback, explicit size, `loading="lazy"` except the hero, `saturate(var(--civic-imagery-saturation))`, and a visible credit. Pass `assetBase` to `renderShowcasePage` for where `brand/` is served (`''` in Storybook, `/brand/` on the docs site).
- News cards use `civic-card-media` (SB-0139); an item without a photo leaves the media empty for the motif.
- The home hero band ends in the stone-course edge (`brand/illustration/edge/edge.css`, imported by the stylesheet), once per view, over the photo.
- `renderShowcaseFragment(name, { level })` returns one piece (news cards, directory, no-results, success, 404, 500) without the shell, for documentation pages.
