---
component: Spinner
status: code-only
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: shadcn/ui Spinner (UI and API), harness process (contract-first standard)
---

# Spinner

> A small rotating mark that says work is in progress and its end is unknown. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Show that something is in progress when its duration is unknown. For known progress use Progress; for placeholder layout use Skeleton.

## 2. Anatomy
Two parts: `label` (visually hidden text inside the status, so the live region has content) and `icon`, an inline SVG (Lucide `loader`, ISC license, see THIRD_PARTY_NOTICES.md) stroked in `currentColor`.

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | text | "Loading" | accessible name |
| `decorative` | boolean | false | hidden from assistive technology |

## 4. Variant matrix
None. Size follows `--civic-spinner-size` (16px by default).

## 5. Roles and color
Inherits `color` from its container (`currentColor`), so it matches the text it sits next to.

## 6. States
Spinning. SB-0137 amendment, 2026-12-07 (Q2): under `prefers-reduced-motion: reduce` it stops and the arc stays still as a static indicator; the label (or the host control's `aria-busy`) carries the state. This replaces the double-duration rule of Q1.

## 7. Dimensions and layout
16 × 16px (`size.icon.default`), inline-flex, does not shrink.

## 8. Typography
None.

## 9. Accessibility
- `role="status"` and `aria-label` from `label` are set on the host before the first render; the label is also visually hidden text inside it. Inserted spinners are announced politely (WCAG 4.1.3).
- `decorative` sets `aria-hidden="true"` on the host and drops the role, the label and the label text, for containers that already announce busy (Button sets `aria-busy`).
- Reduced motion: no rotation; a static arc, with the state carried by the label or `aria-busy` (SB-0137 amendment, Q2; WCAG 2.2.2, 2.3.3).

## 10. Usage
### Behavior
Starts spinning when rendered; remove it when loading ends.
### Composition
Inside Button while `loading` (decorative). Next to text in a status line ("Saving…").
### Choosing the props
Set `label` to what is loading ("Loading results"). Use `decorative` only when something else announces the busy state.
### Do / Don't
- Do show one spinner per region. Don't stack several on one screen.

## Realizations
### Figma
Deferred (SB-0129). The active coded-output scope does not claim a Figma realization. Historical design work remains available in the evidence workspace but is not a current deliverable.
### Web
Complete. Files: `src/components/spinner/Spinner.ts`, `Spinner.scss`, `Spinner.styles.ts` (generated), `Spinner.stories.ts`, `index.ts`. Parts: `label`, `icon`. Slots: none. Spec: `playwright/tests/spinner/spinner.behavior.spec.ts`.
### Coverage
- role status + default name
- label changes the name
- decorative hides it
- 16px + `--civic-spinner-size` override
- animation + reduced motion
- inherits color
- axe clean
### Known drift
- Size: `spinner.size` token (16px); consumers resize with `--civic-spinner-size`. shadcn resizes with `size-*` utility classes.

## Open questions
- Q1 (answered): keep spinning under `prefers-reduced-motion`? Yes, at double duration.
- Q2 (answered, accepted by Davecelot 2026-12-07): stop under reduced motion and show the arc still (recommendation: yes, per SB-0137 point 5; supersedes Q1 once approved).

## Spec for agents
Build from contract.json only. CSS uses only `--civic-spinner-*` variables (check T4). Tests first.
