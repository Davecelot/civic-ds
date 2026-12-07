# Saint-Oradoux brand expression

Saint-Oradoux is the **fictional demonstration brand** of Civic DS. It is inspired by a small commune on the Plateau de Millevaches and is not an official identity of Saint-Oradoux-près-Crocq or any public body (SB-0133, `evidence/brand/municipality-candidates/MUNICIPALITY-DECISION.md`).

The foundations live in `brand.config.json` ("Stone and Moor": granite neutrals, slate-blue primary, heather and moss accents, IBM Plex, sharp 6px radius). This folder adds what foundations cannot express: a mark, a motif, imagery rules and a voice. To adopt Civic DS for your own community, replace this folder and `brand.config.json`. You never need to fork a component.

## Assets

| File | Use |
| --- | --- |
| `saint-oradoux-mark.svg` | The mark alone: a moor horizon over three courses of dry-stone wall. Favicons, compact headers, the footer. |
| `saint-oradoux-wordmark.svg` | Mark plus name and "Fictional commune, Creuse". Site header on wide screens, print. |
| `stone-courses.svg` | The motif: a repeatable 96 × 48 tile of staggered stone courses. |

Every asset draws in `currentColor`, so it takes the colour of the text around it. Set colour with a semantic token (`--civic-color-band-foreground` on the band, `--civic-color-primary` on the page), never by editing the SVG.

The wordmark sets its name in IBM Plex Sans. Before printing it or using it outside a browser that has the font, convert the text to outlines.

## Mark

- **Idea.** The plateau is wide moorland over granite. The upper shape is the horizon of the moor, and the three staggered rows are the dry-stone walls (*murets*) that divide its fields. The mark says "a place, built by hand", not "an authority".
- **Never** put the mark inside a shield, roundel or seal. Never add a crown, laurel, flag, tricolour or Marianne-like figure. Never pair it with words that imply an official status ("Officiel", "République", "Mairie de…"). The demonstration must not be mistaken for a real government site.
- **Clear space:** at least one stone-course height (⅛ of the mark) on every side.
- **Minimum size:** 16 px for the mark alone, 120 px wide for the wordmark.
- **Colour:** one colour at a time. Use `band-foreground` on the band, and `primary` or `foreground` on page backgrounds. No gradients, outlines or shadows.

## Colour roles beyond the components

These semantic tokens were added for brand expression (SB-0133). Each one has a contrast pair in `spec/tokens/contrast.json`.

| Token | Role |
| --- | --- |
| `color.band` / `band-foreground` / `band-muted-foreground` | The deep slate band behind site headers, heroes and footers. It is the brand's main colour surface. |
| `color.highlight` | Heather. An active or selected marker, the one accent per view. Never body text, never large fills, never decorative rules over headings or coloured side stripes on cards and notices: hierarchy comes from type and spacing. |
| `color.highlight-subtle` / `highlight-subtle-foreground` | A quiet heather tint for a tag, a "new" marker or a pulled fact. |
| `color.landscape` | Moss. Decorative lines in the motif and illustrations only. Never a status colour: success, warning and danger keep their own tokens. |

Proportion for a typical page: about 80% neutral surfaces, 15% slate (band and primary actions), and under 5% heather and moss together.

## Motif

Use the stone courses quietly. They go behind the band in a hero or footer at low contrast (`band-muted-foreground`), or as a single strip above a footer. The motif is always decorative: `aria-hidden`, never behind body text, and never on a form.

## Illustration

Pictograms (L1) and spot illustrations (L2) live in the `illustration/` folder, drawn from the mark's horizon and stone courses and coloured only through the `illustration.*` tokens (SB-0137). Read its README before drawing or placing any artwork.

## Imagery

- Prefer landscape, buildings, paths and hands at work over posed portraits. When you show people, show residents doing ordinary things, with consent recorded.
- Use only photographs you own or that carry a clear CC0 or CC BY licence, and record each image's source in the imagery ledger, `evidence/brand/imagery/SOURCES.md`. The demonstration ships four CC0 photographs from Wikimedia Commons in the `imagery/` folder, as WebP and AVIF. Where no photo fits, use the motif tile and flat colour fields.
- Treat every photo the same way: about 10% desaturated (`imagery.saturation`), never text on top, and cut by the stone-course edge only at a hero (SB-0137).
- Crop with Aspect Ratio (16:9 for heroes, 4:3 for cards). Alt text says what the image shows and why it is on the page. A purely decorative image takes an empty `alt`.

## Voice

A small commune speaks like a helpful neighbour at the town hall counter.

- **Plain and direct.** "Bring your ID and proof of address", not "Applicants are required to furnish…".
- **Task first.** Lead with what the resident can do, then the conditions. Put opening hours, deadlines and costs where people look for them.
- **Honest about limits.** "The office is closed on Wednesdays." "This form takes about ten minutes."
- **Bilingual-ready.** French is the local language. Write English copy that translates cleanly: short sentences, no idioms, dates as "12 January 2027".
- **Never** imply official status in demonstration content. Every page states that it is a fictional demonstration.
