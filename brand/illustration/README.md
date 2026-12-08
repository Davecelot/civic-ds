# Saint-Oradoux illustration language

Pictograms, spot illustrations, scenes and a stone-course edge for the fictional Saint-Oradoux demonstration brand (SB-0137, extending SB-0133). The set is hand-authored to this spec and may be replaced by a commissioned set that follows the same rules.

## Levels

Pick one level per surface, by how serious the moment is.

| Level | What | Size | Drawing |
| --- | --- | --- | --- |
| L0 | Text only | n/a | Default for errors inside forms and for high-frequency states. |
| L1 | Pictogram | shown at 48–96px | 32-unit grid, 2-unit padding (28-unit live area), 1.5-unit monoline stroke, square caps and miter joins to match the sharp brand. One colour: `currentColor`. Optionally one solid block per pictogram, in the same colour. |
| L2 | Spot | 160–240px wide | `viewBox="0 0 240 160"`, 2.5-unit outline (the weight of a 96px pictogram, scaled). Flat fills from the palette below. One concept per spot. |
| L3 | Scene or photo | 16:9 | Scene: `viewBox="0 0 960 540"`, same classes, at most 24 KB, no faces. For heroes, editorial and news headers. Photos follow the imagery rules in `../README.md`. |

Pictograms are not UI icons: never put them inside buttons or links, and never use them where a 16–24px icon belongs.

## Palette

Artwork never contains a literal colour. Pictograms draw in `currentColor`. Spots map a few class names to the semantic `illustration.*` tokens in one `<style>` block:

| Class | Token (CSS variable) | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| ground | `--civic-illustration-surface` | brand-100 | brand-900 | The surface behind the art, set by the container. |
| `cil-k` | `--civic-illustration-ink` | brand-800 | brand-200 | The one outline colour. |
| `cil-s` | `--civic-illustration-fill-subtle` | neutral-200 | brand-700 | Granite stones, quiet areas. |
| `cil-f` | `--civic-illustration-fill-strong` | brand-500 | brand-400 | One emphasised object (slate). |
| `cil-a` | `--civic-illustration-accent` | heather-500 | heather-300 | Heather. Success moments only, at most 5% of the area. |
| `cil-l` | `--civic-illustration-landscape` | moss-500 | moss-400 | Moss. The horizon and other landscape lines only (and the moss joints of perspective walls). |
| `cil-g` | `--civic-illustration-landscape` at `fill-opacity:.6` | moss-500 | moss-400 | Landscape fill: the moor hill and fields as solid shapes. The 60% keeps the ground mid-value in both themes. Fallback `currentColor`. |
| `cil-i` | `--civic-illustration-ink` | brand-800 | brand-200 | Ink fill for small solid details (letterbox slot, windows, trowel blade). |
| `cil-t` | `--civic-illustration-fill-subtle` | neutral-200 | brand-700 | Offset tint: the flat shadow stand-in, offset +4/+4 behind a focal object. Same colour as `cil-s`; fallback `none`. |

Ink, strong fill, accent and landscape each have a 3:1 non-text contrast pair against the surface in light and dark (`spec/tokens/contrast.json`). Fallbacks degrade to `currentColor` line art when the tokens are absent. CSS variables reach the art only when the SVG is inlined; an `<img>` shows the fallbacks.

## Shapes

- Build from the mark (`../saint-oradoux-mark.svg`): the **horizon curve** of the moor and the **staggered dry-stone courses**. Spots are the mark in colour: a moss hill whose top follows the mark's horizon, over two or three courses of **solid** stones with open joints (stone height 15, joint 4 in a 240 x 160 spot). Stone is slate (`cil-f`) everywhere, so walls stay lighter than the ground in dark. Ink edges only on the focal object and loose stones. Pictograms borrow courses where they fit (the waste bin, the library shelf).
- One focal object per spot, drawn in granite with an ink edge, plus a `cil-t` offset tint when it sits on the sky. No tint over moss: a light tint on moss reads as a hole, not a shadow.
- Flat colour only. No gradients, no soft shadows, no textures. A flat offset tint in `fill-subtle` may stand in for a shadow.
- Nothing that looks clickable: no drawn buttons, toggles, cursors, fields or links.
- People appear only as abstract hands at work. No faces, mascots, characters or figures (the accessibility pictogram shows a ramp to a doorway, not the ISA figure).
- No seals, shields, crowns, flags or anything that implies official status (SB-0133).

## Files

- `pictograms/` (L1): permit, waste, housing, library (books on a shelf in an arched window), association (a meeting table and four chairs in plan, one seat taken), park, forest (two conifers and a horizon), transport (H stop sign and shelter), payment (till receipt and coin), appointment, contact (town hall counter with a service bell), accessibility (ramp with handrail to a level doorway), church (the parish chapel with its cross and arched door), news (village notice board), document (two clipped sheets).
- `spots/` (L2): no-results, first-use (a wall just begun, loose stones beside it), success (the last stone placed, in heather), error-offline (two gateposts with a broken line between them), not-found, maintenance, upload, inbox-empty, news-placeholder, welcome.
- `scenes/` (L3): commune-hero, town-hall-square, moorland-path.
- `edge/`: `stone-course-edge.svg` (128 x 16 tile that repeats every 128 units: one course of stones with fixed stepped depths 9-12 and 3-unit joints) and `edge/edge.css` (`.civic-stone-edge::after`, a 16px mask in `--civic-color-band`). Mask images are fetched with CORS: serve the SVG from the same origin or inline it as a data URI. The edge is decorative and may be subtle on the dark band.

Scenes and the edge are used directly (inline SVG or CSS) by the docs site and showcase. `civic-illustration` covers pictograms and spots only (SB-0138).

Authoring rules: `viewBox` only (no `width`/`height`), no `id` attributes, no inline `style` attributes, `aria-hidden="true" focusable="false"` on the root. Spot and scene classes use the `cil-` prefix and the same `<style>` block in every file, so inlining several on one page cannot conflict.

## Direction (RTL)

Art that shows direction (an arrow, a path, reading order) carries `data-flip-rtl` on the root `<svg>`, and is mirrored under `dir="rtl"`. Nothing in the current set is directional, so nothing is flagged.

## Accessibility

Decorative by default: `aria-hidden="true"`, next to text that already says what the art shows. When the art carries meaning that the text does not, give it a name (`role="img"` and `aria-label`) at the point of use. Art never replaces a heading, a status message or an error text.

## Size budget

Check with `wc -c`: at most 2 KB per pictogram, 8 KB per spot. Pictograms 354–569 bytes, spots about 1.2–1.5 KB, scenes about 1.8–3 KB; scenes at most 24 KB.

## Licence

Original artwork under CC BY 4.0, per `evidence/brand/licensing/LICENSE-DECISION.md`. Attribution: Civic DS contributors.
