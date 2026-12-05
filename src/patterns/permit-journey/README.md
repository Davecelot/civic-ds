# Permit journey

Three pages of a fictional municipal permit journey — home with top tasks, service discovery with search and an empty state, and a service detail page with fees and actions — composed from existing Civic DS components.

## When to use

The public-facing front of a service catalogue: a home page with the most common tasks, a searchable/filterable list of services (with a no-results state), and a service detail page with structured content, fees and actions.

## What to replace

- Everything in `data.ts`: listings, categories, eligibility options and copy. The demo data is fully synthetic; keep it that way or swap in your own source.
- `#apply`, `#discover`, `#service-*`, `#results-*` and the other `#anchor` hrefs with real routes. Navigation in the stories is visual only — there is no routing.
- `bindDiscoveryFilter` in `PermitJourney.stories.ts` with routing or a service call; the markup does not change.
- The decorative inline SVGs with your icon set.

## How to adapt

- Styling lives in `permit-journey.css` only and uses semantic tokens; components style themselves. Do not add component tokens or literal values here.
- Keep one `h1` per page and follow it with `h2` sections in order.
- Keep labels on every field, and keep the paused-service notice as a danger Alert with the apply button disabled — the reason for the disabled state must be readable.

## States

- `Home` — notice, search, top tasks, category cards.
- `Discovery` — search, category filter, results, pagination (the demo filter is live).
- `DiscoveryNoResults` — the Empty state replaces the result list; clear the search to bring results back.
- `ServiceDetail` — breadcrumbs, badges, danger notice, Tabs (overview, requirements, fees), fee Table, disabled apply.
- `ServiceDetailAvailable` — the same detail page for an available permit.
