---
component: Stepper
status: beta
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-05
source: WAI-ARIA APG step guidance (aria-current="step"), GOV.UK step-by-step pattern as prior art for the journey need, SB-0007 architecture
---

# Stepper

> A persistent list of the steps of a civic service journey, marking each step completed, current or upcoming. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Show where a person stands in a multi-stage journey (an application, a booking, an appeal). The stepper is a progress *indicator*, not a control: it does not navigate by itself and it is not a progress bar. `civic-progress` stays a single bar for an amount of work; neither component grows the other's features.

## 2. Anatomy
`civic-stepper` (host, role=list, named by `label`) holds `civic-stepper-step` elements. Each step is a `listitem` with an `indicator` part (circle: step number, or a check when completed), a `label` part (wraps for long labels), an optional `description` slot and a decorative `connector` part (hidden from assistive technology, absent on the last step).

## 3. Props / API
Host:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | variant | horizontal | horizontal \| vertical |
| `size` | variant | medium | tiny \| small \| medium \| large (tiny/small are the compact variants) |
| `label` | text | "" | accessible name only; or aria-label / aria-labelledby on the host |

`civic-stepper-step`:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `state` | variant | upcoming | completed \| current \| upcoming; current adds `aria-current="step"` |

Content: default slot = step label (required, one); `slot=description` = optional second line.

## 4. Variant matrix
orientation × size (2 × 4), no excluded combinations.

## 5. Roles and color
Completed indicator uses `color.success` with `success-foreground`; current uses `color.primary` / `primary-foreground`; upcoming is an outlined circle in `color.muted-foreground` on `color.background`; connectors are `color.border`. State is never color alone: completed shows a check icon, current shows its filled number, upcoming shows an empty indicator.

## 6. States
None: the list is not interactive, so no hover, focus or press states. A state change on `civic-stepper-step` only restyles the indicator and label and toggles `aria-current`.

## 7. Dimensions and layout
Horizontal: indicators in a row with connectors between them; labels sit under (horizontal) or beside (vertical) the indicator. Long labels wrap; vertical stacks without a maximum. Compact sizes shrink the indicator and font.

## 8. Typography
Body family; labels body weight (label weight on the current step); captions in the compact sizes. All from tokens.

## 9. Accessibility
- Host role=list; each step role=listitem. No widget role, no tab stop: keyboard behavior is that of a non-interactive list. Interactive content a consumer places in a step keeps its native semantics.
- The current step carries `aria-current="step"` (WAI-ARIA APG guidance).
- When the current step changes, a visually hidden polite live region in the current step announces "Step N of M: label"; the stepper root keeps `role=list` ownership.
- RTL follows the writing direction (`:dir(rtl)`); long labels wrap; no hard-coded colors (all colors come through component tokens).
- Contrast pairs are listed in contract.json (`accessibility.contrast`).

## 10. Usage
### Behavior
Update the steps' `state` as the journey moves; the announcement fires on the change.
### Composition
One step per journey stage; keep labels to two or three words and put detail in the description slot.
### Do / Don't
- Do keep it non-interactive unless a journey truly needs step links (Q2). Do not use it to show a fraction of work — that is `civic-progress`.

## Realizations
### Web
## Realizations
### Web
Complete. Files: `src/components/stepper/Stepper.ts`, `StepperStep.ts`, `Stepper.scss`, `Stepper.styles.ts` (generated), `Stepper.stories.ts`, `index.ts`. Parts: `root`, `indicator`, `label`, `connector`. Slots: default, `description`. Spec: `playwright/tests/stepper/stepper.behavior.spec.ts`. The polite live region lives in the current step's shadow root, recorded as web drift.
### Figma
Historical partial realization: 8 variants (Orientation × Size) were drawn and read back. Design-file realization is out of scope (SB-0143); this record is not a current output claim.

## Open questions
Q1 announcement (resolved), Q2 interactive steps, Q3 indicator content (resolved: number when current, check when completed, empty when upcoming), Q4 relation to civic-progress — see contract.json.
