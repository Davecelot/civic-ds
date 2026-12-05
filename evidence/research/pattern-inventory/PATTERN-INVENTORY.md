# Civic pattern and template priorities

Research date: 5 December 2026.  
Evidence base: GOV.UK, Helsinki, UAE, NSW, DESY, USWDS, and related civic systems. This is a planning inventory, not a final component specification.

## Priority definitions

- **P0:** required for the first public milestone and for proving the end-to-end vertical slice.
- **P1:** expected in the next major expansion.
- **P2:** optional, exploratory, or dependent on later infrastructure.

## P0

| Area | Required capabilities |
|---|---|
| Global site shell | Header, navigation, search entry, language selector, footer, skip link, breadcrumbs. |
| Navigation models | Task-first IA; search-first fallback; external-service labeling; RTL support. |
| Home | Top-task template with service entry, news surface, and search. |
| Topic/service discovery | Topic listings, service directory, service detail content model. |
| Service detail | Purpose, eligibility, steps, requirements, fees, timing, channels, help, alerts. |
| Eligibility | Question-per-page eligibility checker with result and recovery paths. |
| Forms | Question pages, structured fields, validation, error summary, review/check-answers, confirmation. |
| Dates | Structured, locale-aware date entry; no date-picker-only solution. |
| Authentication | Authentication handoff; no real third-party identity integration in demos. |
| Payments | Payment handoff pattern; no card capture or live PSP calls in demos. |
| Feedback and status | Alerts, banners, status labels, success/confirmation, in-progress communication. |
| Failure states | 404, unavailable, interrupted session, generic error, and recovery guidance. |
| Compliance pages | Cookies, privacy, accessibility statement, accessible feedback route. |
| Content design | Plain language, structured headings, external-service labels, multilingual readiness. |

## P1

| Area | Required capabilities |
|---|---|
| Account | Sign-in, citizen account, application list, application status. |
| Localized fields | Address, name, national/local ID, phone, currency, and memorable date patterns. |
| Search | Search results, filters, empty/no-results states, result pagination. |
| Location | Service locations, maps, locality-based discovery. |
| News and events | Landing page, article, event list. |
| Contact | Contact, complaints, persistent feedback entry. |
| Help | FAQ, contextual assistance, support journeys. |
| Open data | Decisions/open-data listings and publication patterns. |
| Language tiers | Partial-language landing tier with clear availability messaging. |
| Application progress | Step/task list and application timeline patterns. |

## P2

| Area | Required capabilities |
|---|---|
| Participation | Consultations, participatory processes, decision feedback. |
| Appointments | Booking/rescheduling journey and location integration. |
| Dashboards | Public statistics and transparent reporting patterns. |
| Easy Read | Simplified-content variants for key services. |
| Native tier | Mobile/native component guidance or wrapper tier. |
| AI assistance | Assistant integration guidance; AI mediation disclosure; no hidden automation. |
| Safety | Exit-quickly patterns for sensitive situations. |
| Multi-brand adoption | Additional demonstration themes to prove token neutrality. |

## Journey principles

- Organize navigation by **life tasks**, not org charts.
- Design service journeys around content, decisions, and recovery, not only screens.
- Make external handoffs explicit and recoverable.
- Treat errors, timeouts, no-results, unavailable, and interrupted journeys as first-class states.
- Avoid decorative heroes that delay the top task.
- Never hide AI or automated mediation without disclosure.
- Keep actual payment or identity integrations outside the design system; design the handoff and return flows.
- Every pattern must survive RTL, long translations, zoom, keyboard use, and low-bandwidth contexts.

## Anti-patterns to avoid

- Copying one jurisdiction’s legal wording into the neutral core.
- Presenting a copy-paste block as the only correct solution.
- Date pickers as the sole date entry mechanism.
- Real card data capture inside the design system.
- Accessible-looking components without keyboard or assistive-technology evidence.
- Language switchers that silently drop users on an untranslated homepage.
- Generic cards and empty visual decoration instead of purposeful service design.
- Claims that using the design system automatically makes an adopter compliant.

## First vertical slice

A fictional municipal permit journey:

**Home → service discovery → service detail → eligibility → authentication handoff → application form → check answers → payment handoff → confirmation**

This slice must exercise the P0 shell, forms, navigation, alerts, handoff, confirmation, and failure states using synthetic data only.
