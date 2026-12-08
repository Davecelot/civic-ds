# Municipal-site showcase — plan (SB-0137 continuation)

Approved 2026-12-07 by the user (chat). Scope: pattern-level only. No component
contracts change in this round; a `civic-alert` banner variant is a follow-up
decision, not built here.

## Constraints (from pattern.json / AGENT-WORKFLOWS / code comments)

- Pages are plain HTML strings (Node publishes them); stories must stay strings.
- All pattern CSS is `ms-*` namespaced, semantic tokens only.
- Expression levels (SB-0137): one expressive element per surface; pictograms
  level 1 outside links; spots level 2; photos level 3; server-error level 0.
- Demo weather notice is never dismissible.
- No duplicated data across pages; content lives in `content.ts`.
- Pages need h1 + main landmark; pictogram church/forest/heritage assets exist.

## Phase 1 — Homepage weather alert → slim banner strip

- Replace the stacked `civic-alert` block (stories L329–334) with a compact
  full-bleed `ms-alert-bar` strip: icon (civic-illustration pictogram, level 1) +
  short label + "Read the details" link, visually attached to the hero band
  (no extra `.ms-section` gap; the strip sits above the hero band top edge).
- CSS: `ms-alert-bar` + `__inner/__label/__link` variants; responsive 320px
  reflow; `role="status"`? No — keep `role="alert"` semantics from civic-alert? Decision:
  plain region with `aria-label="Weather alert"`; text reads normally.
- Keep copy from `content.ts` weatherAlert (shorten title for the strip; full
  details already exist on home/services context).

## Phase 2 — News made real (full articles)

- Promote all 10 news items to real article pages. New PAGES entries:
  `news-article-2` … `news-article-10` (page 1 keeps id `news-article`).
- Pagination: page 1 = first 4 items (current), page 2 = remaining 6.
  - Controls link `news` and `news-2` (new PAGES id) correctly; previous/next
    disabled state honored via civic-pagination props; works in both
    Storybook (`#anchor`) and docs site (route) via existing `href()`.
- Article pages: hero-free simple article template (reuse existing
  news-article layout), each with photo or `spot/news-placeholder` per media
  ledger rules; related-links block pointing at topical pages (council, waste,
  heritage, portal, associations, mairie).
- Home links: headlines + "All news" keep working; card links point at the
  item's own article.

## Phase 3 — Dogfooding batch (fit content, keep expression levels)

| Component | Where | Notes |
|---|---|---|
| `tabs` | services page — categories | one per surface rule |
| `dialog` | waste page — collection calendar details; contact — form result confirmation | trigger button pattern |
| `switch` | accessibility page — preference demos | aria-labelled |
| `radio-group` | civil page — document type request | form group |
| `date-input` | civil page — request form date of event | |
| `file-upload` | portal — supporting documents upload demo | |
| `stepper` | civil page — order-a-document steps | |
| `collapsible` | contact page — FAQ | |
| `toggle-group` | news listing — filter (all/announcements/events) | filter chips as links-level demo |
| `sidebar` | mairie page — opening hours / practical info | |
| `skeleton` + `spinner` | portal — loading states demo | |

Components explicitly NOT added this round (no natural fit): `aspect-ratio`,
`button-group`, `command`, `direction`, `input-group`, `kbd`, `label`,
`scroll-area`, `slider`, `toggle`.

## Phase 4 — Verification & evidence

- Update `pattern.json` (tags, states count, landmarks as needed).
- Playwright: pattern spec iterates pages automatically — regenerate
  screen-reader snapshots for all new/changed pages (currently 2 covered).
- Run: `npm run check`, `npm run typecheck`, `npm run test:component`
  (pattern subset), `npm run docs:build`.
- Record civic-evidence checkpoint for this round.
- 2nd design eye: run `design-refiner` pass on the changed surfaces before
  final report.
