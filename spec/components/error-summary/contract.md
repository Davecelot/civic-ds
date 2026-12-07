---
component: ErrorSummary
status: draft
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: GOV.UK Design System error summary pattern (behavior only, not implementation), WAI-ARIA APG (alert, link), contract-first standard
---

# Error Summary

> A focusable block at the top of a form that announces validation errors and lists a link to each invalid field. Typed spec: [contract.json](./contract.json).

## 1. Purpose
After a failed submit on a multi-field form, one place that says there is a problem, names every invalid field with a link, and takes focus so the errors are announced before the user hunts for them. It is form-adjacent: it holds no value and never blocks or submits a form itself.

## 2. Anatomy
`root` (the host: bordered block, `role=alert`, `tabindex=-1`) holds `heading` (drawn text), `description` (optional, hidden while empty) and `items` — a shadow list (`role=list`) whose `<li>` items come from the default slot.

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `heading` | text | "There is a problem" | visible heading and accessible name |
| `description` | text | — | optional line under the heading ("3 fields need fixing") |

Content: one or more `<li>`, each holding one link to an invalid field (native `<a>`, or `civic-button variant="link"`). No events, no other props.

## 4. Variant matrix
No visual variants. The component is permanently in the error look (danger border, card surface); a `focus-visible` ring shows when the app focuses the host.

## 5. States
- **focus-visible** — programmatic focus after a failed submit; 3px ring in `ring` (same as Input, SB-0005).
- **error** — always: destructive border on the card surface.
- **empty** — no `<li>` items yet: still rendered (the role must exist before content changes), with a dev warning.

## 6. Keyboard behavior
| Key | Behavior |
| --- | --- |
| Tab | skips the host; the slotted links are the only tab stops and keep native link behavior |
| `focus()` | the app calls it after a failed submit; the alert is announced, then Tab reaches the first item link |

## 7. Focus forwarding (no shadow-ID wiring)
The component never builds links and never resolves IDs across shadow roots (SB-0009). Recipes:
- Native controls in the light DOM: the item link is `<a href="#field-id">`; the browser moves focus. Best with `civic-field`, which wires real ids.
- DS controls (`civic-input` and friends): their inner controls live in shadow roots, so a fragment cannot reach them. The app listens for clicks on the summary's links (or on `#` hash change) and calls `focus()` on the control host — form-associated components are their own focus proxies. This is app wiring, by design (Q3).

## 8. Usage guidance
- Use for multi-field forms, one link per invalid field. Do not duplicate: two links to the same field (or per-error-message links) double the tab stops and read as separate problems.
- Keep the inline errors (`civic-field-error` / the control's `errorMessage`); the summary points to fields, it does not replace their messages.
- Place it directly under the page `h1`; render it empty before submit and fill it on failure so the alert announcement is reliable.
- Don't use for success, progress or informational messages (`civic-alert`), or as a general "there is a problem" banner on pages without a form.

## 9. Accessibility (WCAG 2.2 AA)
- `role=alert` on the host, set before first render; authored role wins. Assertive announcement when the items appear or change (4.1.3).
- Accessible name (deviation logged during build): `role=alert` is named from the author, not from its contents, so the heading text alone would leave the host unnamed. The host takes `ElementInternals.ariaLabel` — `<heading>, <description>` when description is set — and an authored `aria-label` always wins.
- `tabindex=-1`: focusable programmatically, out of the Tab order; slotted links stay focusable with visible, 3:1 focus indication (2.4.7, 1.4.11).
- Shadow list `role=list`, light-DOM `<li>` items: the structure spans the boundary without IDs (SB-0009, SB-0007).
- Links name their destination out of context (2.4.4) — usage guidance: "Day of birth is required", not "Error".
- Heading level through ElementInternals is a proposal (Q1). Contrast: heading and item text 4.5:1 on the card surface; border 3:1.

## Realizations
### Design (Figma)
Deferred (SB-0129). Not a current deliverable; contract tokens stay compatible for later.

### Web
Not started. Planned files in `plan.md`; spec `playwright/tests/error-summary/error-summary.behavior.spec.ts`.

## Open questions
- **Q1** heading level (recommendation: level 2 via ElementInternals) — open.
- **Q2** slotted vs built links (recommendation: slotted only) — open.
- **Q3** built-in focus forwarding (recommendation: none; documented recipe) — open.
- **Q4** heading slot (recommendation: none for now) — open.

## Spec for agents
Build from contract.json only. CSS uses only `--civic-error-summary-*` variables (check T4). Tests first. No form association, no animations, no network or validation logic.
