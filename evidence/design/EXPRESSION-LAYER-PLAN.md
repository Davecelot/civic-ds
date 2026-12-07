# Plan: give Civic DS a vivid, restrained personality
(illustration · imagery · motion and micro-interactions · docs site · Storybook)

## Context

Civic DS (Saint-Oradoux, Direction A "Stone and Moor") is accurate and accessible, but it looks bare:
- **No illustrations.** The only artwork is the mark, the wordmark and the `stone-courses.svg` motif.
- **No photographs.** The brand rules allow only CC0 or CC BY images, and none have been sourced.
- **Little motion.** There are only 3 `@keyframes` (spinner, skeleton, progress) and no entrance or exit motion.

The foundations to build on already exist:
- `brand/README.md` sets imagery rules (landscape, buildings, hands at work; 16:9 hero crops, 4:3 card crops; no gradients; heather is the one accent per view).
- `evidence/design/DESIGN-DIRECTION.md` sets two principles: "motion as reassurance" and "no attention-seeking animation".
- `evidence/brand/licensing/LICENSE-DECISION.md` covers illustrations and images (CC BY 4.0).
- Motion tokens exist in `spec/tokens/foundation/motion.tokens.json` and in `semantic/base.tokens.json` (`motion.duration.fast|normal|slow|loop`, `motion.easing.standard|enter|exit|linear`).
- The `brand.config.json` schema accepts a `motion` object.
- `civic-empty-media` (primary variant = illustration) and `civic-aspect-ratio` are ready to hold media.

No decision governs illustration, imagery or motion (the highest is SB-0136). The goal is an **expression layer** that adds warmth and clarity without breaking the civic restraint the brand already promises. It should cover:
- researched taste
- a motion system with productive and expressive families
- an illustration language derived from the mark
- an imagery pipeline
- illustrated patterns
- a docs site and Storybook that show all of this off

## Guardrails (from AGENTS.md and the existing decisions)

- **Contract-first.** Every component change goes through contract → `plan.md` → **human** `sketchbook approve` → red/green tests → `sketchbook evidence`.
- **Decisions.**
  - New decisions are SB-0137 onward and stay `proposed` until a human accepts them.
  - Settled entries are never edited.
  - SB-0133 (brand expression layer over unchanged foundations) is the parent decision. The new work extends it, so foundations change only through `brand.config.json` and `sketchbook tokens`.
- **Evidence.** Every product commit gets a matching evidence commit (civic-evidence skill): a log in `evidence/logs/`, plus screenshots in light/dark, desktop/320px and RTL/long strings.
- **Figma stays deferred (SB-0129).** Figma AI tools may be used only to *explore* illustration sketches, never as a sync target.
- **Generated files** are rebuilt with `npm run generate` and never hand-edited.
- **Fudo-specific skills** (fogo-taste, fogo-ds) are out of scope. This is the white-label Saint-Oradoux brand.

---

## Phase 0: Taste research (extract-taste + Chefcito)

1. **Install ibelick/skills (MIT) for this project only.**
   - Run `npx skills add ibelick/skills` into `.agents/skills/`. Keep `extract-taste`, `create-canvas` (a dependency of extract-taste), `improve-ui`, `baseline-ui` and `fixing-motion-performance`.
   - Record them in `THIRD_PARTY_NOTICES.md`.
   - Check the always-on context budget, since H1 warns at 90% of 16,000 bytes: run `docs/research/value-benchmark/scripts/fixed-context.mjs` before and after.
2. **Run extract-taste on the reference systems.** Use each system's docs site plus one of its real product surfaces:
   - IBM Carbon: carbondesignsystem.com, focusing on motion and pictograms
   - Helsinki HDS: hds.hel.fi, focusing on the koros wave motifs and illustration (the Helsinki pages could not be fetched as text, so Chrome measurement is needed)
   - GOV.UK Design System: restraint and imagery rules
   - USWDS
   - NL Design System
   - Canada.ca
   - Contrast references for craft: Atlassian, plus one expressive public-sector site (e.g. Helsinki's hel.fi or Gov.br)
   - **Also our own docs site** (`npm run docs:preview`), as the baseline.
   - Outputs go to `evidence/research/taste/<slug>/index.html`. The skill's "Source" piece stays git-ignored, per the skill's rule.
3. **Benchmark with Chefcito** (`ux-agent:design-system-consultant`). Use its database of about 190 design systems plus Mobbin for:
   - empty states, news and article cards, 404/500 pages, success panels
   - onboarding, the hero area of service sites
   - micro-interactions on form controls
4. **Audit the current state.** Run `improve-ui` on the docs site home, the component pages and `/showcase/` (it caps at 3 verified findings per surface). Run `baseline-ui` on `docs-site/src/pages/*.mjs`.
5. **Synthesize** into `evidence/research/personality-benchmark.md`. Cover:
   - what each system does for illustration, imagery, motion and empty states, with concrete values. Carbon productive motion: 70/110/150/240/400/700ms, standard `cubic-bezier(.2,0,.38,.9)`; expressive `(.4,.14,.3,1)`. Atlassian: hover 50–150ms, exit shorter than entry. GOV.UK: illustrate only to simplify, photos only for lifelike things.
   - "what to borrow / what to avoid for Saint-Oradoux"
   - a **"Saint-Oradoux taste" canvas**, made with extract-taste's piece format, showing the *target* direction
6. **Decision SB-0137 (proposed): "Expression layer: motion families, illustration language, imagery sourcing".** It cites the benchmark. A human accepts it before Phases 1–3 merge.

**Evidence:** a research log, the taste canvases, and the improve-ui findings saved as the "before" baseline.

## Phase 1: Motion and micro-interaction system

**Tokens.** Configure through `brand.config.json → motion` (custom roles), then use `sketchbook tokens add` for new semantic roles. Keep the existing names stable:
- `motion.duration.instant` ≈ 70ms (press, toggle)
- `fast` 150, `normal` 200 (existing)
- `moderate` ≈ 240 (alerts, system messages)
- `slow` 300, then `expressive` ≈ 400–500 (hero, illustration reveal)
- Easings: keep `standard|enter|exit` as the **productive** family, and add `easing.expressive.standard|enter`.
- Review the changes with `sketchbook tokens impact` and `rebuild --dry-run --yes`.

**Rules,** added to `docs-site` foundations and to the `design-refiner` references:
- Animate transform and opacity only.
- Exit is 50–100ms shorter than entry.
- Focus rings are instant.
- One focal motion per view.
- No looping decoration.
- Expressive motion appears only on docs and marketing surfaces and on success moments, never in form flows.

**Reduced motion:** motion becomes instant, or an opacity cross-fade of 150ms or less.

**Micro-interaction inventory.** Each item is a small contract plus test change, one component per PR:
- **Button:** pressed `scale(.98)` at the instant duration. The loading state cross-fades its label and spinner.
- **Checkbox:** the check draws in (stroke-dashoffset). **Radio:** the dot scales in. **Switch:** the thumb glides with an expressive-enter ease.
- **Accordion and collapsible:** the chevron rotates in sync with the height animation that already exists.
- **Tabs:** an indicator slides between tabs (transform on one shared element).
- **Dialog:** the backdrop fades. The panel enters with opacity plus `translateY(8px)` and exits faster. Use `@starting-style` and `transition-behavior: allow-discrete`.
- **Alert and error summary:** a one-time enter when the element is inserted, never on page load. The error summary moves focus without animating.
- **File upload:** a dropzone highlight on drag-over, and a "progress → done" check per file.
- **Stepper:** the completed-step check draws in.
- **Bug fix:** Spinner under reduced motion currently only slows down. Change it to stop and show a static indicator (`src/components/spinner/Spinner.styles.ts:19`).

**Storybook:**
- Add a `reducedMotion` toolbar global in `.storybook/preview.ts`.
- Extend `src/stories/foundations/Motion.stories.ts` with a curve and duration playground.

**Tests:** extend `playwright/tests/foundations/motion.behavior.spec.ts`. Add per-component checks using `page.emulateMedia({ reducedMotion: 'reduce' })` that assert computed `transition-duration`/`animation-name` equals none or instant.

**Review:** use `fixing-motion-performance` (no layout thrash, no animated blur) and `ux-agent:motion`.

## Phase 2: Illustration system ("Stone and Moor" language)

**Language spec** in `brand/illustration/README.md`, derived from the mark:
- **Shapes:** a horizon line, dry-stone courses, sharp corners (radius 6 matching `radius.style: sharp`), flat fills, no gradients or shadows.
- **Strokes:** a 2px stroke at 24px (in step with the Lucide icons), scaling to 3px at 96px or larger.
- **Palette:** granite neutrals plus slate primary, with heather as the single accent and moss for landscape only.
- **People:** shown sparingly and abstractly ("hands at work", diverse, not faces), following GOV.UK.
- **RTL:** directional scenes have a `flip-rtl` flag.

**Three tiers:**
1. **Pictograms.** A 32-unit grid, shown at 48–96px, monoline in `currentColor`. About 24 to start: permit, waste, housing, library, parks, transport, payment, appointment, document, contact, accessibility, news, and so on.
2. **Spot illustrations,** 160–240px. About 12 to start: no results, nothing here yet, all done or success, error, offline, 404, maintenance, upload, search, inbox empty, news placeholder, and a welcome or onboarding scene.
3. **Scene illustrations,** 16:9, for the docs and showcase heroes, news headers and editorial use. About 3–4 to start.

**Theming tokens.** Add a new semantic group, `illustration.ink|surface|fill.subtle|fill.strong|accent`, through `sketchbook tokens add --pair` with **3:1 non-text contrast pairs** in light and dark. The SVGs reference `var(--civic-illustration-*)`, so one asset works in both modes and under any brand.

**Delivery.** Add a new component, **`civic-illustration`** (tier 2, `sketchbook add Illustration`, contract-first, decision SB-0138):
- Attributes: `name`, `size` (`sm|md|lg|fluid`), optional `label` (with a label it gets `role="img"`; without one it is `aria-hidden`, decorative by default, as Carbon does).
- Assets are kept per file and imported only when used, so a page loads only the illustrations it shows.
- Assets live in `brand/illustration/{pictograms,spots,scenes}/*.svg` and are optimized with SVGO.
- **Budget:** 2KB or less per pictogram and 8KB or less per spot.

**Production.**
- Hand-author the SVGs as code against the spec (deterministic, CC BY 4.0).
- Optionally explore compositions with Figma `generate_vector_illustration`, as exploration only, re-drawn to the spec (SB-0129 stays intact).
- `ux-agent:personality` and `studio delight` review the set for consistency.

## Phase 3: Imagery (photography with a human feel)

- **Sources.** Openly licensed images only (CC0/CC BY from Openverse or Wikimedia), per the brand rules. Each is recorded in `evidence/brand/imagery/SOURCES.md` (URL, author, license, date, alt text). Images are self-hosted under `brand/imagery/`. *Unsplash's licence is not CC0/CC BY, so it is excluded unless a new decision allows it.*
- **"Granite treatment"** for consistency: one CSS image treatment.
  - Light desaturation and slight warmth, as a filter token.
  - The 16:9 and 4:3 crops already exist through `civic-aspect-ratio`.
  - Caption and credit styling.
  - Files are AVIF/WebP with explicit width and height and `loading="lazy"`.
- **Alt policy:** describe the content in context, and leave alt empty for decorative images.
- **Component change (SB-0139):** add a `civic-card-media` part to Card (contract amendment plus tests), for news and service cards. Optionally add a `civic-figure` with a caption and credit slot.

## Phase 4: Illustrated patterns and showcase kit

- **Empty contract:** document the composition with `civic-illustration` and add stories for no results, first use, error and permission states. Copy follows the existing voice rules.
- **New service patterns** in `docs-site` and the `municipal-site` kit (SB-0132):
  - news list and article (image card, date, tag)
  - confirmation or success panel (spot "done" with a one-time expressive enter)
  - 404 and 500 pages
  - "no results" search
  - service directory with pictograms
  - a hero with a scene illustration and the stone-course motif
- **Kit:** extend the `/showcase/` Saint-Oradoux site with these, so the demo city feels inhabited.

## Phase 5: Docs site and Storybook personality

**Docs site** (`docs-site/src/pages/*.mjs`, `layout.mjs`, `client/site.js`):
- **Home hero** (`index.mjs` `.home-hero`):
  - a scene illustration over the motif
  - a staggered entrance played once, 400–500ms expressive, skipped under reduced motion
  - live mini-specimens (a toggle that toggles, a dialog that opens)
- **New foundation pages:**
  - **Motion:** curve visualizer, duration ladder, do/don't videos, reduced-motion toggle
  - **Illustration:** gallery, search, copy-to-use snippet, the language spec
  - **Imagery:** treatment, crops, alt policy, sources ledger
- **Component pages:** illustrated empty and placeholder states. Add a "copied ✓" micro-feedback on code blocks and pictogram section markers in the navigation.
- **Site-wide:**
  - a 404 page with a spot illustration
  - section dividers using the motif
  - existing view transitions kept (already skipped under reduced motion)
  - self-hosted IBM Plex (the follow-up already recorded in SB-0131)

**Storybook:**
- a branded manager theme (`.storybook/manager.ts`, with the mark and brand colours)
- an "Illustration" gallery story
- the reduced-motion toolbar
- an intro page with the hero art

## Phase 6: Quality gates and release

- **Automated:**
  - `npm run check`, `typecheck`, `lint`, `test:component`
  - new Playwright specs: reduced-motion, illustration a11y (decorative by default, labelled → `role=img`), an asset size budget, a RTL flip check
  - the `sketchbook audit-page` docs check and the W1 white-label check
- **Reviews:** these use bounded, independent reviewers, not self-claims:
  - `a11y-checker` and the accessibility-auditor agent
  - `review-rangers`
  - `ux-agent:studio critique` (two isolated reviewers, Nielsen score out of 40) on the home page, a component page and the showcase
  - a re-run of `improve-ui` against the Phase 0 baseline
- **Visual evidence:** before/after screenshots in light/dark, desktop/320px and RTL/long strings in `evidence/assets/screenshots/<date>-expression-layer/`, plus taste canvases comparing the target and the result.
- **Release:** register the minor bump (0.3.0) through the existing release flow, and update `CHANGELOG.md`. Human approvals and audit sign-offs stay with the team.

## Suggested sequencing (one PR per row, each with its evidence commit)

| # | Deliverable | Gate |
|---|---|---|
| 1 | Skills install + taste canvases + benchmark + SB-0137 proposed | human accepts SB-0137 |
| 2 | Motion tokens + rules + Storybook reduced-motion toolbar + Spinner fix | tests |
| 3 | Micro-interactions: Button, Checkbox/Radio/Switch, Accordion/Tabs, Dialog/Alert (≈4 PRs) | per-component approve |
| 4 | Illustration tokens + language spec + pictograms/spots + `civic-illustration` (SB-0138) | approve |
| 5 | Imagery ledger + treatment + Card media (SB-0139) | approve |
| 6 | Patterns + showcase kit | review |
| 7 | Docs site and Storybook personality pages | studio critique |
| 8 | Audit, evidence and 0.3.0 pre-release | human sign-off |

## Open decisions (defaults assumed unless you say otherwise)

1. **Illustration production:** hand-authored SVG code to a strict spec (default), versus commissioning an illustrator later. The spec is written so a commissioned set could replace the first one.
2. **Photography source:** CC0/CC BY only (default, matching the brand rules), versus allowing the Unsplash licence or AI-generated photos. Either alternative needs a new decision.
3. **People in illustrations:** abstract hands and silhouettes only (default).

## Verification

- `npm run generate && npm run check && npm run typecheck && npm run test:component` all pass. `npx sketchbook doctor` and `status` are clean.
- In Storybook (`npm run storybook`), turn on the reduced-motion toolbar. Every animated story becomes static or a short cross-fade.
- In the docs site (`npm run build && npm run docs:build && npm run docs:preview`), the home, Motion, Illustration, Imagery, 404 and showcase pages render in light, dark and RTL at 320px. Lighthouse a11y is at least 95, and the SVG budget holds.
- The taste canvas for our own site, re-run after the work, reads close to the target canvas. The improve-ui findings from Phase 0 are resolved.
- Evidence logs and screenshots exist for every product commit, and SB-0137 to SB-0139 are recorded as `proposed`, awaiting a human.

---

## Phase 0 outcome (2026-12-07)

Research done; see [`../research/personality-benchmark.md`](../research/personality-benchmark.md). Refinements adopted into SB-0137 (proposed):

- **PR 0 (new, first):** fix the four verified improve-ui defects (320px top bar, footer list offset, Stepper small labels, dark sampler badges) and the heather-fill violation on Foundations — [`../audits/2026-12-07-improve-ui-baseline.md`](../audits/2026-12-07-improve-ui-baseline.md).
- **Phase 1 motion shrinks:** keep 150/200/300; add only `instant` 100ms and one `expressive` easing for a single 300ms arrival per page. No 400–700ms steps. Add a dedicated focus token (focus is the loudest state).
- **Phase 2:** pictograms on a 32-unit grid with a 1.5-unit stroke; the stone-course **edge** (fixed courses, only where colour changes, max one per view) replaces the decorative strip; expression levels L0–L3 govern where art appears.
- **Phase 3:** photos cut by the stone edge, ≈10% desaturation, motif tile when a news item has no image.
- Micro-interactions favour in-place feedback (Copied, Sending…, per-file status, page feedback) over motion.

## Focus ring proposal (SB-0137 point 6) — needs a cross-component plan and approval

Finding (2026-12-07): `color.ring` is neutral-500 (light) / neutral-400 (dark) — the same value as `color.input` and `color.muted-foreground`. The ring is drawn by `src/styles/_a11y.scss` `focus-ring($color, $width)` as a flush `box-shadow: 0 0 0 $width $color`; the semantic `ring.offset` token exists but is `{border.width.0}` and no component reads it. A slate ring would therefore merge into slate primary buttons and selected toggles — the reason the grey was chosen.

Proposal (recommended):
1. Mixin draws a gap then the ring: `box-shadow: 0 0 0 var(--civic-ring-offset) var(--civic-color-background), 0 0 0 calc(var(--civic-ring-offset) + $width) $color` (forced-colors branch unchanged). Set `ring.offset` to `{border.width.2}`.
2. `color.ring` → brand ramp (light `brand-600`, dark `brand-300`), contrast pair vs background kept at 3:1 (ui); the gap guarantees separation from any fill.
3. Rollout: one plan covering every component that includes the mixin (25 contracts reference `color.ring` through their focus tokens); re-record test evidence where focus specs assert values (breadcrumb, item); screenshots light/dark for button, input, checkbox, tabs.

Alternative: keep the neutral ring and only add the gap (lower risk, less personality).
