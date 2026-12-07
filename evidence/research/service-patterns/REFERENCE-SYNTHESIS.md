# Municipal service patterns — reference synthesis

Research date: 7 December 2026.  
Evidence base: live read-only observation of Helsinki, UAE, Buenos Aires/Obelisco, plus the existing benchmark work in `evidence/research/landscape/BENCHMARK.md` and pattern priorities in `evidence/research/pattern-inventory/PATTERN-INVENTORY.md`. This is process evidence; it is not the public pattern documentation. The public guidance lives with each pattern in `src/patterns/` and the Docs site once implemented.

## License and reuse posture

- Use these references for **flow anatomy, content structure, and accessibility behavior**, not their visual identity, code, fonts, or government marks.
- Helsinki HDS: design inspiration and architecture; Helsinki Grotesk is restricted.
- Obelisco V2: inspiration only until its licensing is confirmed; do not copy code.
- UAE AEGov DS: strongest bilingual/RTL prior art; the package declares MIT but the root license was not confirmed during earlier research, so do not copy code without clearance.
- Civic DS stays license-clean and jurisdiction-neutral: no legal wording, seals, or locale-specific numbers in the neutral core.

## What each reference contributes

| Reference | Strongest contribution |
|---|---|
| Helsinki (hel.fi) | Service channels as content blocks; long-page navigation; graded task-success feedback; external-link suffix; layered language support; filtered news and search. |
| UAE (u.ae) | Responsible-entity attribution on every external action; application-status routing; audience facets; language parity with mirrored paths; last-updated and related-content endings; clear emergency/help footer model. |
| Buenos Aires / Obelisco | Canonical service-page anatomy (modality, requirements, steps, costs, office/hours), filtered service catalogue, access links, appointment flow, form validation and file upload, account status buckets, page feedback widget. |

## Directly observed patterns to support

### Service discovery and navigation

- Task-first home with search, popular tasks, and a service catalogue entry point.
- Service directories with audience facets (residents, visitors, businesses, public organisations) in addition to topics.
- Search results with count, removable filter chips, clear empty state, related destinations, and accessible pagination ("Go to page 3").
- Deep service pages have breadcrumbs, a labelled in-page table of contents where useful, and a sibling-topic sidebar where the taxonomy supports it.
- External services and satellite search destinations are labelled in text, not icons alone.

### Service details

- Canonical structure: breadcrumb, `h1`, one-sentence intro, eligibility, requirements, numbered steps, costs, downloads, responsible entity, office/hours, related services.
- Modality tags (online, in person, phone) and channel-specific blocks, each with its own process and action.
- Source attribution and "last updated" date.
- Explicit external handoff with responsible entity, return path, and phone/offline fallback where relevant.
- Related e-service/action list uses "Service name — Responsible entity".

### Forms and transactions

- Question-first forms, structured date entry, error summary linking to each field, required/optional messaging, inline help, file upload with clear states.
- Save/resume, review/check answers, payment handoff, confirmation with reference and next steps.
- Sign-in/auth handoff preserves the current service and journey position.
- No real credentials, card capture, or hidden provider calls in the design system; integrations are adopter-owned.

### Appointments

- Book/modify/cancel/receipt entry points.
- Service, location, date/slot, details, confirmation, and management paths.
- Calendar or slot selection can be a composition; no date-picker-only requirement.
- Booking rules (window, cancellation reminder, channels) are content on the service page.

### Reporting, status, and account

- Report-and-track flows with category, location, details/photo, contact, review, reference, and status.
- Application and service status buckets: drafts, submitted, tasks pending, payment pending, completed.
- Account journeys preserve journey position and expose messages, notifications, and preferences.
- A content page may act as a router to an authoritative external tracker rather than faking local tracking.

### Local information

- Address-based or locality-based lookup (waste days, transport, service status).
- Office search with hours, accessibility, and physical location details.
- Service-status banners and emergency/help information as configurable content regions.

### Feedback and participation

- Per-page task-success feedback (three levels: yes / partly / no) with an optional detailed feedback route.
- Separate service-experience feedback and complaint/consultation journeys.
- News/events with filtering, tags, and subscriptions where available.

## Pattern archetype map

| Archetype | Examples it covers | Priority |
|---|---|---|
| Find and understand | Home, service directory, search, service detail, locations, alerts | P0 |
| Apply, register, renew | Permits, enrolments, licences, registrations | P0 |
| Report and track | Potholes, broken lights, missed collections, complaints | P1 |
| Book and manage | Appointments, venue bookings, facility reservations | P1 |
| Pay a bill | Taxes, fees, school canteen payments | P1 |
| Account and applications | Sign-in, drafts, submitted applications, messages, preferences | P1 |
| Local information | Waste days, transport status, office search, hours | P1 |
| Feedback and participation | Contact, complaints, consultations, subscriptions, news/events | P1 |

## Accessibility and localization floor

Every pattern and component addition must meet the existing standard:

- one `h1` and `main` per page; logical headings and landmarks;
- visible skip link and keyboard-complete journeys;
- labels, help, and error text tied to fields; error summary links forward to each invalid field;
- external handoffs and privacy-relevant notices readable by assistive technology;
- reflow at 320px, zoom, long strings, light/dark, RTL, and `lang`/`dir` parity;
- no client-only content that leaves a blank or delayed page without a meaningful fallback;
- real integrations stay outside the system; handoffs are explicit and recoverable.

## Observed anti-patterns to avoid

- Do not copy national branding, legal wording, or restricted fonts.
- Do not create a near-duplicate page for every service instead of composing from archetypes.
- Do not rely on a date picker as the only date entry.
- Do not hide or fake transactional ownership: external portals must be named.
- Do not introduce an AI assistant or automated mediation without explicit disclosure.
- Do not silently drop users on language change or show blank/untranslated strings.
- Do not gate content behind a heavy client renderer with no meaningful fallback.

## First implementation slice

Build the first new vertical slice, **Report a problem**, and the shared form gaps it needs:

1. Error Summary, Date Input, and File Upload contracts drafted and approved through the planning gate.
2. Service detail/content enrichment using the canonical anatomy.
3. A complete report-and-track journey with category, location, details/photo, contact, review, confirmation, and tracking states, using existing components and accessible native form controls where a new primitive is not yet implemented.
4. Storybook, Docs, pattern.json, README, behavior/axe/screen-reader tests, and evidence records.
