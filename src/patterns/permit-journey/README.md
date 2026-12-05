# Permit journey

A fictional municipal permit journey composed from existing Civic DS components: a home page with top tasks, a searchable/filterable list of services (with a no-results state), a service detail page with structured content, fees and actions, and then the application pages — eligibility checker, sign-in handoff, application form, check answers, payment handoff and confirmation — each showing journey position in a Stepper.

## When to use

The public-facing front of a service catalogue plus its thin application narrative: discovery pages for finding and understanding a service, and application pages for eligibility, sign-in, applying, checking answers, paying and confirming. All steps are synthetic stubs; the pattern shows structure, not integrations.

## What to replace

- Everything in `data.ts`: listings, categories, eligibility options and copy. The demo data is fully synthetic; keep it that way or swap in your own source.
- `#apply`, `#discover`, `#service-*`, `#results-*`, `#form`, `#review`, `#pay`, `#auth` and the other `#anchor` hrefs with real routes. Navigation in the stories is visual only — there is no routing.
- `bindDiscoveryFilter` and `bindEligibilityCheck` in `PermitJourney.stories.ts` with routing or service calls; the markup does not change.
- The sign-in and payment Dialogs with your real handoff flows — in the pattern they are fictional stubs that close without sending anything.
- The deferred file-upload stub (a disabled native input in a labelled Field) with your real upload component when one exists.
- The decorative inline SVGs with your icon set.

## How to adapt

- Styling lives in `permit-journey.css` only and uses semantic tokens; components style themselves. Do not add component tokens or literal values here.
- Keep one `h1` per page and follow it with `h2` sections in order.
- Keep labels on every field, and keep the paused-service notice as a danger Alert with the apply button disabled — the reason for the disabled state must be readable.
- Show journey position with the Stepper on every application page; the current step is `current`, earlier steps `completed`.
- Use the Summary List for check answers with a Change action per row, each with a distinct `aria-label`.
- Keep handoff steps (sign-in, payment) as explicitly fictional Dialogs: no provider calls, no stored credentials or card data.

## States

- `Home` — notice, search, top tasks, category cards.
- `Discovery` — search, category filter, results, pagination (the demo filter is live).
- `DiscoveryNoResults` — the Empty state replaces the result list; clear the search to bring results back.
- `ServiceDetail` — breadcrumbs, badges, danger notice, Tabs (overview, requirements, fees), fee Table, disabled apply.
- `ServiceDetailAvailable` — the same detail page for an available permit.
- `Eligibility` — three synthetic radio questions; answer all three for the demo outcome Alert.
- `AuthHandoff` — a fictional sign-in handoff in a Dialog.
- `ApplicationForm` — synthetic fields in field sets, declarations as checkboxes, and the deferred file-upload stub.
- `Review` — check answers in a grouped Summary List with Change actions; confirming is narrative only.
- `PaymentHandoff` — the fee summary and a fictional payment Dialog.
- `Confirmation` — the Stepper completed, a reference number, next steps, decorative print/download actions.
