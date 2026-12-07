# Report a problem

A fictional municipal **Report a problem** journey composed from existing Civic DS components: a service overview carrying the shared service-content anatomy, then the report steps — category, location, details with an accessible native photo upload (plus an upload-error state), contact details, check answers — and finally a confirmation with a reference, a tracking page and a paused/unavailable state. This is the first archetype from the pattern taxonomy in `evidence/research/service-patterns/REFERENCE-SYNTHESIS.md`.

## When to use

Any non-transactional "tell us about something" journey: reporting a street, park, lighting or waste problem, but structurally the same shape as fix-my-street style services. The pattern shows the form narrative and the surrounding service content, not integrations. All steps are synthetic stubs for the Saint-Oradoux demo brand.

## What to replace

- Everything in `data.ts`: categories, tracking history, demo answers and copy. The demo data is fully synthetic; keep it that way or swap in your own source.
- `#overview`, `#category`, `#location`, `#details`, `#contact`, `#review`, `#confirmation`, `#tracking`, `#report-home` and the other `#anchor` hrefs with real routes. Navigation in the stories is visual only — there is no routing.
- **The photo upload**: it is a plain native `input type=file` inside a labelled `civic-field` with clear selected/none messaging. It is a deliberate stand-in and **will be replaced by the pending File Upload contract** — when that lands, swap the control out and keep the Field wrapper, its label/description and its error messaging.
- The `Error Summary` and `Date Input` patterns (pending contracts) would replace the per-field error messaging and extend the location step; see Follow-ups below.
- The decorative inline SVGs with your icon set.

## How to adapt

- Styling lives in `report-issue.css` only and uses semantic tokens; components style themselves. Do not add component tokens or literal values here.
- Keep one `h1` per page and follow it with `h2` sections in order.
- Keep the shared service-content anatomy on the overview: purpose, what happens next, eligibility/requirements, processing time, responsible team, contact/office hours, related services, last-updated, and the three-level page-feedback question.
- Keep the page ending sequence consistent: contact/help → related services → feedback → last-updated → demo notice.
- Keep the photo upload as a native input in a labelled Field with readable selected/none and error messaging.
- Keep the paused state as a danger Alert with the submit button disabled and the reason readable in the alert text and a dedicated section.
- Show journey position with the Stepper on every report page; the current step is `current`, earlier steps `completed`.
- Use the Summary List for check answers with a Change action per row, each with a distinct `aria-label`.

## States

- `ServiceOverview` — the anatomy page: purpose, urgent-problem warning, what happens next, requirements, processing time, responsible team, start action, and the standard page ending.
- `Category` — category chooser as linked rows, demo notice, emergency warning lives on the overview.
- `Location` — address, extra detail and demo ward select in a field set.
- `Details` — description, age of problem, and the photo upload (native file input, selected messaging).
- `DetailsUploadError` — the failed-upload state: danger Alert, Field error validation, no-photo badge, retry action.
- `Contact` — name, email, text-updates and anonymous-reporting checkboxes with spelled-out consequences.
- `Review` — check answers in a grouped Summary List with Change actions; sending is narrative only.
- `Confirmation` — Stepper completed, reference number RP-2026-0387, what happens next, tracking link, print action, standard page ending.
- `Tracking` — reference lookup, current status Badge, history Table named by its caption, standard page ending.
- `Paused` — danger Alert, disabled submit with a readable reason, tracking stays reachable.
