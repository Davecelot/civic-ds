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

> Draft under the planning gate; Q1–Q7 answered (accepted by Davecelot, 2026-12-07), approval pending; nothing is built. Basis SB-0137; SB-0138 is proposed. Typed spec: [contract.json](./contract.json).

## 1. Purpose
Show one brand pictogram (L1) or spot illustration (L2) by asset id, so pages never paste SVG by hand and every asset follows the `illustration.*` tokens in light and dark. Not for UI icons (16–24px, inside controls) and not for photographs or L3 scenes.

## 2. Anatomy
`civic-illustration` is an inline-block box (`root` part) holding the inlined SVG (`art` part). No slots.

## 3. Props / API
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `asset` | text, required | none | `<kind>/<id>`, for example `asset="pictogram/permit"`, `asset="spot/no-results"`. Ids come from a registry generated from `brand/illustration/` (Q1, Q5). Called `asset`, not `name`, because the shared vocabulary reserves `name` for form submission; registered as an extension in `spec/api.json` (Q7). An unknown id renders an empty box of the requested size and logs one console warning (Q3). |
| `size` | small, medium, large, fluid | medium | pictogram 48 / 64 / 96px; spot 160 / 200 / 240px wide, from semantic `size.illustration.{pictogram,spot}.{small,medium,large}` through component tokens `illustration.box.*` (added in plan step 1, Q2); fluid fills the container up to large. |
| `label` | text | none | Accessible name. Absent: decorative. Present: `role="img"` and `aria-label`. |

## 4. Variant matrix
`size` × kind (pictogram, spot). No colour variants: colour comes only from tokens.

## 5. Roles and color
The art reads `--civic-illustration-*` (ink, fill-subtle, fill-strong, accent, landscape). Component tokens `illustration.art.*` alias them for the contrast pairs and for consumer overrides; sizes live under `illustration.box.*`, never `illustration.<colour>` at component level (Q6). Heather appears only in success art; moss only in landscape. The component paints no ground behind the art (Q4).

## 6. States
`loading` while the asset module is imported: the box keeps its final size and stays empty. No hover, focus or motion.

## 7. Dimensions and layout
Width from `size` and kind (`illustration.box.*`), height from the asset viewBox (pictograms 1:1, spots 3:2). `fluid` is `width: 100%` capped at the large size. No padding or margin of its own.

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
Static. The asset is lazy-imported from the generated registry by its id and inlined into the shadow root (no `<img>`, no runtime fetch).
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
None open. Q1–Q7 were answered with their recommendations (accepted by Davecelot, 2026-12-07): generated lazy registry inlined in the shadow root (Q1); semantic `size.illustration.*` size tokens, added before implementation (Q2); empty sized box and one warning for unknown ids (Q3); no surface painted (Q4); one `kind/id` attribute (Q5); `illustration.art.*` and `illustration.box.*` component groups (Q6); prop `asset` (Q7). Answers are recorded in [contract.json](./contract.json) and [plan.md](./plan.md).

## Spec for agents
Build from contract.json only after approval. CSS uses only `--civic-illustration-*` variables (check T4). Tests first (rule test-first).
