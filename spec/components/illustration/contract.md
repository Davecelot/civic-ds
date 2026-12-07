---
component: Illustration
status: draft
version: 0.1.0
platforms: [web, design]
dependsOn: []
last_updated: 2026-12-07
source: brand/illustration/README.md (SB-0137 illustration language), harness process (contract-first standard); no shadcn/ui counterpart
---

# Illustration

> PROPOSAL. Draft under the planning gate; nothing is built. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Show one brand pictogram (L1) or spot illustration (L2) by name, so pages never paste SVG by hand and every asset follows the `illustration.*` tokens in light and dark. Not for UI icons (16–24px, inside controls) and not for photographs or L3 scenes.

## 2. Anatomy
PROPOSAL: `civic-illustration` is an inline-block box (`root` part) holding the inlined SVG (`art` part). No slots.

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `name` | text, required | none | PROPOSAL: `<kind>/<id>`, for example `pictogram/permit`, `spot/no-results`. Ids come from a registry generated from `brand/illustration/` (Q1, Q5, Q7). |
| `size` | small, medium, large, fluid | medium | PROPOSAL: pictogram 48 / 64 / 96px; spot 160 / 200 / 240px wide; fluid fills the container up to large (Q2). |
| `label` | text | none | PROPOSAL: accessible name. Absent: decorative. Present: `role="img"` and `aria-label`. |

## 4. Variant matrix
`size` × kind (pictogram, spot). No colour variants: colour comes only from tokens.

## 5. Roles and color
The art reads `--civic-illustration-*` (ink, fill-subtle, fill-strong, accent, landscape). Component tokens `illustration.art.*` alias them for the contrast pairs and for consumer overrides (Q6). Heather appears only in success art; moss only in landscape. The component paints no ground behind the art (Q4).

## 6. States
PROPOSAL: `loading` while the asset module is imported: the box keeps its final size and stays empty. No hover, focus or motion.

## 7. Dimensions and layout
PROPOSAL: width from `size` and kind, height from the asset viewBox (pictograms 1:1, spots 3:2). `fluid` is `width: 100%` capped at the large size. No padding or margin of its own.

## 8. Typography
None.

## 9. Accessibility
- Decorative by default: `aria-hidden="true"` on the host, no focus stop (WCAG 1.1.1).
- With `label`: `role="img"` and `aria-label` on the host; the inner SVG stays `aria-hidden`.
- Ink and strong fill keep 3:1 against the illustration surface in light and dark (WCAG 1.4.11).
- Never interactive and never drawn to look clickable (SB-0137).
- Under `dir="rtl"`, assets marked `data-flip-rtl` are mirrored; others are not.

## 10. Usage
### Behavior
Static. The asset is lazy-imported by name and inlined into the shadow root.
### Composition
Inside `civic-empty-media` for first-use, no-results and offline states; beside the heading on a confirmation page (spot/success); in a service directory card (pictogram). One illustration level per surface.
### Choosing the props
Pictograms for errors, permissions, directories and steps; spots for first use, success and editorial moments; no art for frequent, routine states.
### Do / Don't
- Do pair art with text that says the same thing. Don't let the art carry the message alone.
- Don't use the success spot outside a success moment. Don't put an illustration in a button or link.

## Realizations
### Figma
Deferred (SB-0129).
### Web
Not started.
### Coverage
None yet.
### Known drift
None.

## Open questions
Q1 asset loading and theming; Q2 size tokens; Q3 unknown names; Q4 surface painting; Q5 one `kind/id` attribute; Q6 component token group; Q7 renaming `name` to `asset`. Recommendations are in [contract.json](./contract.json) and [plan.md](./plan.md).

## Spec for agents
Build from contract.json only after approval. CSS uses only `--civic-illustration-*` variables (check T4). Tests first (rule test-first).
