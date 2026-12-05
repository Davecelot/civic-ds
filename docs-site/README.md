# Civic DS docs site

Static documentation site for Civic DS. Separate from Storybook; links to it.

## Stack

- **Zero dependencies** — plain Node.js (ES modules). No install step, no framework, no trackers, no third-party fonts or CDN assets. Chosen over Astro to keep the toolchain minimal; pages are HTML strings rendered from a shared layout module.
- Pages are generated at build time from `src/pages/*.mjs`; the component index and one page per registered component are generated from `spec/registry.json` and each `spec/components/<name>/contract.json`, and the pattern list from `src/patterns/permit-journey/pattern.json`.

## Commands

Run from the repository root or from this folder:

- `npm run docs:build` (root) / `npm run build` (here) — build into `dist/`
- `npm run docs:dev` / `npm run dev` — build and serve at `http://localhost:4173/`
- `npm run docs:preview` / `npm run preview` — serve an existing build

Environment: `PORT` (default 4173), `STORYBOOK_URL` (default `http://localhost:6006/`).

## Layout

- `build.mjs` / `serve.mjs` — build and dev server scripts (no dependencies)
- `src/layout.mjs` — shared HTML shell: skip link, landmarks, system-font stylesheet with logical properties (RTL-ready), dark mode, reduced-motion support
- `src/data.mjs` — loads `spec/registry.json` and the Permit Journey `pattern.json`
- `src/component-page.mjs` — per-component page generator; builds `/components/<slug>/` pages from each `spec/components/<name>/contract.json`
- `src/pages/` — homepage, generated components/patterns pages, and content pages
- `dist/` — generated output (gitignored)

## Status

Pre-release documentation for the coded outputs (library, Storybook, and this site). Content describes what exists today; nothing here is a published stable API. Figma realization is deferred (SB-0129).
