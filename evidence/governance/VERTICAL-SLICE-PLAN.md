# Vertical-slice implementation plan

Date: 5 December 2026.  
Goal: prove a complete synthetic municipal permit journey using Civic DS.

## Journey

**Home → service discovery → service detail → eligibility → authentication handoff → application form → review/check answers → payment handoff → confirmation**

All content is synthetic. No real identity, payment, SMS, email, analytics, or government service calls.

## First component batch

1. `civic-stepper` — persistent journey position indicator.
2. `civic-summary-list` / `civic-summary-row` — review/check-answers structure with question, answer, and change actions.

These unlock four of the nine journey pages and establish the first two civic-specific contracts.

## Reuse-first mapping

| Journey page | Reusable components | Notes |
|---|---|---|
| Home | Typography, Item family, Button | Top tasks first; no decorative hero. |
| Discovery | Input, Native Select, Item family, Empty, Pagination, Button | Search/filter plus no-results state. |
| Service detail | Breadcrumb, Card, Tabs, Table, Badge, Button | Structured service detail, fees, status. |
| Eligibility | Stepper, FieldSet, Radio Group, Checkbox, Alert, Button Group | Question-per-page approach. |
| Auth handoff | Stepper, Dialog, Alert, Button | No real identity provider; explain why sign-in is required. |
| Application form | Stepper, FieldGroup, FieldSet, Input, Textarea, Select, Checkbox, Button | File upload is a deferred stub in this slice. |
| Review | Stepper, Summary List, Alert, Button Group | Question, answer, and change actions. |
| Payment handoff | Stepper, Card, Alert, Button | Leave-service messaging and fee summary; no PSP integration. |
| Confirmation | Card, Badge, Button Group | Synthetic reference number and next actions. |

## Implementation order

1. Create and approve `civic-stepper` contract.
2. Create and approve `civic-summary-list` contract.
3. Implement contracts test-first through the Sketchbook red/green/stub/ready workflow.
4. Build journey pages 01–03 (home, discovery, service detail) to establish pattern conventions.
5. Build pages 04–09 once Stepper and Summary List are ready.
6. Add one journey smoke Playwright spec and component-specific behavior specs.
7. Run Sketchbook checks, component tests, typecheck, lint, and accessibility review.

## Guardrails

- No backend and no live integrations.
- No real personal data; use clearly synthetic identities, addresses, references, and fees.
- Every component must keep keyboard, focus, contrast, RTL, zoom, reduced-motion, and long-string requirements.
- No government marks, real municipal endorsement, restricted fonts, or unlicensed assets.
- Public docs and Figma parity follow after the slice proves the component contracts.
- Pattern/kit files are source, not generated outputs.
