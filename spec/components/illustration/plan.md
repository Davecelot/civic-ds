---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0137
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:36f8302f61496c630a4840cf83318bced7ff96eab59775514531b98e3b3c8438
approved-plan: sha256:51e1c17c0bede7291c51eb1b1c6e11182619c7b2b90e10d2b289cb295bce25cd
carried-by: triage
carried-reason: Editorial aiHints use-case registration only: register two already-shipped kit usages (spot/news-placeholder on photo-less news cards, spot/not-found on 404) and correct the directory use-case size medium->small to match the shipped kit; no props, events, states or status changes.
carried-on: 2026-12-08
carried-diff: sha256:0896c46fbe6b08c5e603a925421636f1ba08277a842438b9fb1e88c256f9199b
confirmed-by: Diego (Civic DS owner, instructed in session)
---

# Plan: Illustration (planning gate)

Status: **draft**, Q1–Q7 answered (accepted by Davecelot, 2026-12-07). Tests and code start only after approval is recorded (planning gate, then test-first). Basis: SB-0137 (accepted) point 1–2; proposed record SB-0138.

## Scope

Build `civic-illustration` as one Lit Web Component per `contract.json`: render one asset from `brand/illustration/` by `asset` (`kind/id`, e.g. `asset="pictogram/permit"`), sized by `size` and the asset's kind, decorative unless `label` is given, mirrored under `dir=rtl` only for assets marked `data-flip-rtl`.

In scope: a build step that turns `brand/illustration/{pictograms,spots}/*.svg` into a generated registry of lazy imports; the component; stories; behavior spec; docs page entry.
Out of scope: L3 scenes and photographs, Empty or Card changes (separate plans), new artwork, motion of any kind, a surface variant (Q4).

## Files (in build order)
| Step | File |
| --- | --- |
| 1 | Token change (separate, before code): foundation sizes 64/96/160/200/240 via `brand.config.json`; semantic `size.illustration.{pictogram,spot}.{small,medium,large}` = 48/64/96 and 160/200/240px (Q2); then add contract tokens `illustration.box.{pictogram,spot}-{small,medium,large}` → `{size.illustration.<kind>.<size>}` (Q6). They are not in `contract.json` yet because references to missing semantic tokens fail the token build (G1). |
| 2 | `harness` or `scripts` generator for `generated/illustration/registry.ts` (one dynamic import per asset, the SVG text as a string module, plus kind and `flipRtl`) |
| 3 | `playwright/tests/illustration/illustration.behavior.spec.ts` (written first, must fail) |
| 4 | `src/components/illustration/Illustration.scss` -> `Illustration.styles.ts` (generated) |
| 5 | `src/components/illustration/Illustration.ts`, `index.ts` |
| 6 | `src/components/illustration/Illustration.stories.ts` |

## Tokens

- Colour: the asset files read the semantic `illustration.ink`, `fill.subtle`, `fill.strong`, `accent`, `landscape`; the ground is `illustration.surface`, painted by the container. Contrast pairs (ui, 3:1) declared in `spec/tokens/contrast.json` for ink, fill.strong, accent and landscape on surface: pass in light and dark (13.9 / 4.36 / 5.11 / 4.79 light; 14.23 / 6.92 / 11.9 / 7.06 dark).
- Component tokens `illustration.art.*` alias the semantic group (Q6). A component token named `illustration.ink` would compile to the same `--civic-illustration-ink` as the semantic token, hence the `art` group.
- Sizes: semantic `size.illustration.{pictogram,spot}.{small,medium,large}` (48/64/96, 160/200/240px), added in step 1 together with the foundation values (foundation `size.*` stops at 56px today); component tokens `illustration.box.*` reference them (Q2, Q6).

## Test plan (test-first)

Behavior spec `playwright/tests/illustration/illustration.behavior.spec.ts`:

1. Rendering: `asset="pictogram/permit"` inlines an `<svg>` in the shadow root with the registry's viewBox; `spot/no-results` likewise; changing `asset` swaps the art.
2. Sizes: small/medium/large give 48/64/96px for pictograms and 160/200/240px width for spots; `fluid` follows the container width and stops at large; height follows the viewBox (no distortion).
3. Theming: a spot's ink stroke resolves to `--civic-illustration-ink` in light and in `[data-theme=dark]`; an override of `--civic-illustration-art-ink` on the host is honoured (Q6; the exact variable the SVG style block reads is settled at implementation).
4. Accessibility: without `label` the host is `aria-hidden="true"` and absent from the accessibility tree; with `label` the host has `role="img"` and the accessible name equals the label; the inner svg is always hidden and never focusable; no tab stop in either case.
5. RTL: under `dir=rtl` an asset with `data-flip-rtl` is mirrored (`scaleX(-1)`), an unmarked asset is not.
6. Unknown asset: empty box at the requested size, exactly one console warning, no exception (Q3).
7. Loading: the box has its final size before the asset resolves (no layout shift).
8. axe clean on decorative, labelled, every size, dark and RTL stories.

## Accessibility deviations from the references

No shadcn/ui counterpart exists. Following GOV.UK and Carbon, art is decorative by default and never replaces text; the only deviation is the optional `label`, which turns the host into `role="img"`.

## Risks

- CSS variables reach the art only when inlined; consumers who copy the SVG into an `<img>` get the `currentColor` fallbacks. Documented in `brand/illustration/README.md`.
- A `<style>` block inside an inlined SVG is global in light DOM; the shadow root contains it, and the shared `cil-` class names are identical across files.
- The generated registry adds a build step; it must run inside `npm run generate` so check G1 covers it.
- The set is hand-authored and may be replaced by a commissioned set: the registry must not depend on file internals beyond the root attributes.

## Resolved questions

All accepted as recommended by Davecelot, 2026-12-07.

- Q1 Loading and theming: a generated registry of lazy imports (one module per asset) from `brand/illustration/**/*.svg`, inlined into the shadow root; no `<img>`, no runtime fetch.
- Q2 Size values: semantic `size.illustration.{pictogram,spot}.{small,medium,large}` (48/64/96 and 160/200/240px) over new foundation sizes, as a separate token change (step 1) before implementation.
- Q3 Unknown asset: an empty box of the requested size and one console warning naming the bad id; never throw, no broken-image glyph.
- Q4 Surface: the container paints `illustration.surface`; the component paints nothing. Revisit a surface variant only if adopters repeat the pattern.
- Q5 Asset format: one `kind/id` attribute (`asset="pictogram/permit"`).
- Q6 Token group: `illustration.art.*` (colour aliases) and `illustration.box.*` (sizes), never `illustration.<colour>` at component level.
- Q7 Prop name: `asset`, not `name` (the shared vocabulary defines `name` as a form submission name); registered as an `illustration.asset` extension in `spec/api.json`.
