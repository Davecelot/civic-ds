# Civic DS docs site

Static documentation site for Civic DS. Hosted next to Storybook, which lives under `/storybook/` on the same deployment.

## Stack

- **Dogfoods the library (SB-0131, proposed)** — the build copies `generated/css/tokens.css`, `generated/css/fonts.css` and the library bundle `dist/sketchbook.js` into `dist/assets/`, so the site uses the real Saint-Oradoux tokens, IBM Plex and `civic-*` components (Sidebar shell, Command-in-Dialog search, Toggle theme switch, live component previews). Run the root `npm run build` first; the docs build stops with a message if the bundle is missing.
- Still no framework and no npm dependencies of its own: plain Node.js (ES modules), pages are HTML strings rendered from a shared layout module. Content is server-rendered and readable without JavaScript; components enhance it.
- Fonts currently load from Google Fonts through `fonts.css`. Self-hosting IBM Plex (`typography.source.kind: local`) is the recorded follow-up.
- Pages are generated at build time from `src/pages/*.mjs`. The component index and one page per component come from `spec/registry.json` and each `spec/components/<name>/contract.json`. Patterns come from `harness/kits/index.json`. The Saint-Oradoux showcase (`/showcase/`) is rendered from the same module as the `Patterns/Municipal Site` Storybook stories (SB-0132).

## Commands

Run from the repository root or from this folder:

- `npm run docs:build` (root) / `npm run build` (here) — build into `dist/`
- `npm run docs:dev` / `npm run dev` — build and serve at `http://localhost:4173/`
- `npm run docs:preview` / `npm run preview` — serve an existing build

Environment: `PORT` (default 4173), `STORYBOOK_URL` (default `/storybook/`, the hosted location; set `STORYBOOK_URL=http://localhost:6006/` for local development).

## Layout

- `build.mjs` / `serve.mjs` — build and dev server scripts
- `src/layout.mjs` — shared HTML shell: skip link, landmarks, sidebar navigation, search dialog, theme toggle; styles use semantic tokens with logical properties (RTL-ready) and reduced-motion support
- `src/client/site.js` — the only client script: theme persistence, ⌘K / Ctrl+K / `/` search shortcut, select navigation
- `src/kit-loader.mjs` — Node hooks so the build can import pattern kits that use `.css` and `?raw` imports
- `src/examples.mjs` — live preview markup for every component page
- `src/data.mjs` — loads `spec/registry.json` and pattern kits from `harness/kits/index.json`
- `src/component-page.mjs` — per-component page generator; builds `/components/<slug>/` pages from each contract
- `src/pages/` — homepage, brand, showcase, generated components/patterns pages, and content pages
- `dist/` — generated output (gitignored)

## Status

Unstable-source-snapshot documentation (`0.4.0-unstable.0`, the first public source release) for the coded outputs (library, Storybook, and this site). Content describes what exists today; APIs, tokens and components may change before 1.0, and npm publication is deferred. Figma realization is deferred (SB-0129).
