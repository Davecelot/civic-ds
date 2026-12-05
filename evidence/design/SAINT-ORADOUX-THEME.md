# Saint-Oradoux theme implementation

Date: 5 December 2026. Implemented with Sketchbook's supported brand workflow in `/Users/die/Desktop/civic-ds`. Direction A "Stone and Moor" per `SAINT-ORADOUX-DIRECTION.md`.

## What was done

1. `npm run sketchbook -- brand add saint-oradoux --from current` → wrote `brands/saint-oradoux.brand.json`.
2. Edited that brand file only (no generated files, no component code) to set the Stone and Moor foundations.
3. `npm run sketchbook -- brand use saint-oradoux --yes`
   - `--yes` was needed because `brand.config.json` had no edits saved in a brand file; it was pristine neutral (git-clean, 0 foundation overrides), so nothing was lost — the neutral core is recoverable from git and from `brands/…` copies.
   - Command rebuilt foundations, links and tokens; all checks passed.
4. `npm run sketchbook -- brand build` → `generated/css/tokens.saint-oradoux.css`, `generated/css/brands.css`. All checks passed.
5. `npm run sketchbook -- generate` → rebuilt `tokens.css`, `fonts.css` (Google Fonts import), component tokens, styles, `src/index.ts`, `spec/tokens/interface.json`.
6. `npm run sketchbook -- check` → **All checks passed** (T1–T7, F1, C1–C5, A1, P1, R1, G1, D1, D3–D4, O1, M1, S1, W1, X1, K1, H1–H3). Only warning: allowed `-3px` literal in `Table.scss:69` (pre-existing, annotated `sketchbook-allow-literal`).
7. Storybook on :6006 imports `fonts.css`, `tokens.css` and `brands.css` via `.storybook/preview.ts`; it serves HTTP 200 and will pick the new theme on reload (brands CSS is scoped under `[data-brand]`).

## Theme palette (Stone and Moor)

- Primary: `#43566B` — slate roofline / wet stone blue. OKLCH ramp 50–950 generated per mode.
- Neutral: cool granite — hue 250, chroma 0.008 (subtle stone cast, not gray-flat).
- Accents: `danger` `#E7000B` (kept distinct and accessible), `heather` `#7C5C8E` (moorland), `moss` `#5C7351`.
- No gradients, glass, or decorative cards; color is delivered only through semantic tokens.
- No Saint-Oradoux terms in component code; the demo identity lives only in the brand file and evidence notes. No `whiteLabel` forbiddenTerms were added (the core never contained demo names, so there was no leakage to prevent).

## Typography

- UI/body: IBM Plex Sans (Google Fonts, open license — OFL), weights 400/500/600/700, loaded via `typography.source.kind: "google"` → `generated/css/fonts.css`.
- Mono: IBM Plex Mono 400/500.
- IBM Plex Serif for long-form and IBM Plex Sans Arabic for future RTL are recorded as the next steps; the config schema exposes one primary family + mono, so the serif pairing needs a supported long-form slot or a follow-up brand file.
- Fallback stack unchanged (system-ui).

## Modes, density, radius, spacing

- Modes: light and dark (unchanged), contrast WCAG21-AA + APCA on, both modes pass engine checks.
- Radius: `sharp`, base 6px — dry-stone masonry instead of the soft 10px default.
- Density: comfortable; spacing base 4px, Tailwind steps (unchanged — service-first legibility).
- Breakpoints: Tailwind preset (unchanged).

## Switching brands

- `npm run sketchbook -- brand list` — shows available brands.
- `npm run sketchbook -- brand use <name>` — switch active brand (add `--yes` if the current config has unsaved edits); switching rebuilds foundations/tokens automatically.
- Neutral core: `git checkout -- brand.config.json && npm run sketchbook -- tokens rebuild` (or re-add a `core` brand from a clean copy) — the neutral Civic DS default is the pre-change `brand.config.json` in git history.
- `npm run sketchbook -- brand build` then `npm run sketchbook -- generate` after any brand file edit.

## What remains

- Long-form serif slot (IBM Plex Serif) and RTL path (IBM Plex Sans Arabic).
- Storybook visual review of light/dark on representative service content; RTL and long-string review.
- Direction B fallback test if the palette proves too atmospheric in dense forms.
- No publication — demo only, unofficial, no government marks.
