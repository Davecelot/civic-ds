---
stage: plan
next: A person answers Q1–Q7 and approves the plan (sketchbook approve illustration --by <name>).
blocker: Human approval; Q2 needs foundation size values before implementation.
---

# Plan: Illustration (planning gate)

Status: **draft**. Tests and code start only after approval (planning gate, then test-first). Basis: SB-0137 (accepted) point 1–2; proposed record SB-0138.

## Scope

Build `civic-illustration` as one Lit Web Component per `contract.json`: render one asset from `brand/illustration/` by `name`, sized by `size` and the asset's kind, decorative unless `label` is given, mirrored under `dir=rtl` only for assets marked `data-flip-rtl`.

In scope: a build step that turns `brand/illustration/{pictograms,spots}/*.svg` into a generated registry of lazy imports; the component; stories; behavior spec; docs page entry.
Out of scope: L3 scenes and photographs, Empty or Card changes (separate plans), new artwork, motion of any kind, a surface variant (Q4).

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | Token change (separate, before code): foundation sizes 64/96/160/200/240 via `brand.config.json`, semantic `size.illustration.*` (Q2), contract tokens `illustration.box.*` |
| 2 | `harness` or `scripts` generator for `generated/illustration/registry.ts` (one dynamic import per asset, the SVG text as a string module, plus kind and `flipRtl`) |
| 3 | `playwright/tests/illustration/illustration.behavior.spec.ts` (written first, must fail) |
| 4 | `src/components/illustration/Illustration.scss` -> `Illustration.styles.ts` (generated) |
| 5 | `src/components/illustration/Illustration.ts`, `index.ts` |
| 6 | `src/components/illustration/Illustration.stories.ts` |

## Tokens

- Colour: the asset files read the semantic `illustration.ink`, `fill.subtle`, `fill.strong`, `accent`, `landscape`; the ground is `illustration.surface`, painted by the container. Contrast pairs (ui, 3:1) declared in `spec/tokens/contrast.json` for ink, fill.strong, accent and landscape on surface: pass in light and dark (13.9 / 4.36 / 5.11 / 4.79 light; 14.23 / 6.92 / 11.9 / 7.06 dark).
- Component tokens `illustration.art.*` alias the semantic group (Q6). A component token named `illustration.ink` would compile to the same `--civic-illustration-ink` as the semantic token, hence the `art` group.
- Sizes: no tokens yet; foundation `size.*` stops at 56px (Q2).

## Test plan (test-first)

Behavior spec `playwright/tests/illustration/illustration.behavior.spec.ts`:

1. Rendering: `name="pictogram/permit"` inlines an `<svg>` in the shadow root with the registry's viewBox; `spot/no-results` likewise; changing `name` swaps the art.
2. Sizes: small/medium/large give 48/64/96px for pictograms and 160/200/240px width for spots; `fluid` follows the container width and stops at large; height follows the viewBox (no distortion).
3. Theming: a spot's ink stroke resolves to `--civic-illustration-ink` in light and in `[data-theme=dark]`; an override of `--civic-illustration-art-ink` on the host is honoured if Q6 is answered that way.
4. Accessibility: without `label` the host is `aria-hidden="true"` and absent from the accessibility tree; with `label` the host has `role="img"` and the accessible name equals the label; the inner svg is always hidden and never focusable; no tab stop in either case.
5. RTL: under `dir=rtl` an asset with `data-flip-rtl` is mirrored (`scaleX(-1)`), an unmarked asset is not.
6. Unknown name: empty box at the requested size, exactly one console warning, no exception (Q3).
7. Loading: the box has its final size before the asset resolves (no layout shift).
8. axe clean on decorative, labelled, every size, dark and RTL stories.

## Accessibility deviations from the references

No shadcn/ui counterpart exists. Following GOV.UK and Carbon, art is decorative by default and never replaces text; the only deviation is the optional `label`, which turns the host into `role="img"`.

## Risks

- CSS variables reach the art only when inlined; consumers who copy the SVG into an `<img>` get the `currentColor` fallbacks. Documented in `brand/illustration/README.md`.
- A `<style>` block inside an inlined SVG is global in light DOM; the shadow root contains it, and the shared `cil-` class names are identical across files.
- The generated registry adds a build step; it must run inside `npm run generate` so check G1 covers it.
- The set is hand-authored and may be replaced by a commissioned set: the registry must not depend on file internals beyond the root attributes.

## Open questions (recommendation first)

- Q1 Loading and theming. **Recommend** a generated registry of lazy imports, inlined into the shadow root; no `<img>`, no runtime fetch.
- Q2 Size values. **Recommend** semantic `size.illustration.{pictogram,spot}.{small,medium,large}` over new foundation sizes, as a separate token change before implementation.
- Q3 Unknown name. **Recommend** an empty sized box and one console warning; never throw.
- Q4 Surface. **Recommend** the container paints `illustration.surface`; the component paints nothing.
- Q5 Name format. **Recommend** one `kind/id` attribute.
- Q6 Token group. **Recommend** `illustration.art.*` (colour aliases) and `illustration.box.*` (sizes), never `illustration.<colour>` at component level.
- Q7 Prop name. **Recommend** renaming `name` to `asset` (registered extension in `spec/api.json`), since the shared vocabulary defines `name` as a form submission name.
