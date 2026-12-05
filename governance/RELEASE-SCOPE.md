# Release scope

Initial public release: **0.1.0**.  
Goal: prove all three requested outputs—component library, templates, and end-to-end journey—without overcommitting breadth.

## Must ship in 0.1.0

### Foundations

- Neutral semantic token layer.
- Light/dark modes, Shape and Density axes.
- Original Saint-Oradoux demonstration brand.
- Open-licensed typography.
- Logical-direction foundations for RTL.
- Figma library generated from the spec.

### P0 components

Expected families, not final contracts:

- Actions: button, link.
- Forms: field, input, textarea, select, checkbox, radio, date entry, error summary, review summary.
- Navigation: skip link, header, footer, breadcrumbs, language selector, search entry, pagination, step navigation.
- Content: service listing/detail primitives, summary list, table, status label.
- Feedback: alert, banner, dialog, empty/error states.
- Handoff: authentication handoff, payment handoff, confirmation.

Exact API inventory comes from the Sketchbook contract process, not this list.

### P0 patterns/templates

- Global site shell.
- Homepage with top tasks.
- Topic/service discovery.
- Service detail.
- Eligibility checker.
- Multi-step form with validation and error recovery.
- Check answers and confirmation.
- Search results and no-results.
- Alerts and service alerts.
- 404, unavailable, interrupted, and generic error pages.
- Cookies, privacy, accessibility statement, feedback.
- Authentication and payment handoff flows.

### Vertical slice

Fictional municipal permit journey:

**Home → service discovery → service detail → eligibility → authentication handoff → application → review → payment handoff → confirmation**

Uses synthetic data only. No real third-party identity, payment, SMS, email, or analytics calls.

## Deferred to P1

- Account/application status.
- Localized field blocks.
- Filters and maps.
- News/events.
- Contact/complaints.
- FAQ/contextual help.
- Open data.
- Application timeline.

## Deferred to P2

- Participation and consultations.
- Appointments.
- Public dashboards.
- Easy Read variants.
- Native app tier.
- AI/MCP consumption.

## Explicitly out of 0.1.0

- Official framework wrappers.
- Monorepo packaging.
- Real integration adapters.
- Country/legal-specific compliance content.
- Multiple demonstration municipalities beyond the one proof theme.

## Release readiness criteria

- All 0.1.0 components satisfy Sketchbook contract/approval/test/evidence workflow.
- Every P0 template documented with content, accessibility, RTL, and recovery guidance.
- Public docs site includes Getting started, Foundations, Components, Patterns, Templates, Accessibility, Localization, Theming, Releases, and Governance.
- Storybook and docs site publicly available.
- Figma library published or clearly linked.
- npm package available.
- License and third-party asset register clean.
- Accessibility statement published with known limitations.
- Release evidence archived.
