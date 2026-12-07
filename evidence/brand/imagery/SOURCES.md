# Imagery sources

Date retrieved for every file: 2026-12-07.
Source for every file: Wikimedia Commons. The licence was checked in the Commons API `extmetadata` for each file (`LicenseShortName`, `LicenseUrl`, `AttributionRequired`). Openverse returned 504 errors on most queries, so it was not used for the final picks.

All four photos are **CC0 1.0** (`AttributionRequired: false`). No credit line is legally required. A courtesy credit is still recommended, for example in a colophon: "Photo: Author, CC0, via Wikimedia Commons".

Downloads: Commons 1920px thumbnails (`iiurlwidth=1920`; a request for 2000 snapped to 3840, so that download was deleted). Originals are kept in `raw/full/`.
Encoding: WebP made with `cwebp -q 80 -metadata none`. AVIF made with `ffmpeg` and libsvtav1 at CRF 32, 8-bit 4:2:0. Neither format keeps EXIF.

Shipped in `brand/imagery/`: the two 16:9 photos at 1600 and 800px, and the two 4:3 card photos at 800px only (cards never render wider than about 400 CSS px, and the 1600px dry-stone-wall WebP was 930 KB). The 1600px 4:3 files below are not shipped.

Alt text: the suggested alt text is for images that carry content. When an image is only decorative (a hero backdrop or card texture next to text that already says the same thing), use `alt=""`.

---

## 1. Dry-stone wall (granite)

| Field | Value |
|---|---|
| Output files | `dry-stone-wall-4x3-1600.webp`, `dry-stone-wall-4x3-800.webp`, `dry-stone-wall-4x3-1600.avif`, `dry-stone-wall-4x3-800.avif` |
| Title | File:Railleu - mur en granite.jpg |
| Author | Alan Mattingly |
| Licence | CC0 1.0 (Public Domain Dedication) |
| Source URL | https://commons.wikimedia.org/wiki/File:Railleu_-_mur_en_granite.jpg |
| Licence URL | https://creativecommons.org/publicdomain/zero/1.0/ |
| Description (metadata) | Wall constructed with blocks of local granite, near Railleu village, Pyrénées-Orientales, France. Taken 2025-06-07. |
| Date retrieved | 2026-12-07 |
| Crop | 4:3. Source 1920x1299. Left-aligned crop (x=0, y=0, 1732x1299) instead of a centre crop, so the wall sits nearer the middle and the empty grass on the right is trimmed. |
| Suggested alt | A low dry-stone wall of rough grey granite blocks along a grassy path, half covered by shrubs. |
| Credit (optional) | Photo: Alan Mattingly, CC0, via Wikimedia Commons |
| Notes | No people, signs or text. The fine grass detail makes the files heavy: about 930 KB for the 1600px WebP. A lower quality setting would help if that is too large. |

## 2. Village street (stone hamlet lane)

| Field | Value |
|---|---|
| Output files | `village-street-16x9-1600.webp`, `village-street-16x9-800.webp`, `village-street-16x9-1600.avif`, `village-street-16x9-800.avif` |
| Title | File:Saint-Suliac - Ruelle A.jpg |
| Author | Renhour48 |
| Licence | CC0 1.0 (Public Domain Dedication) |
| Source URL | https://commons.wikimedia.org/wiki/File:Saint-Suliac_-_Ruelle_A.jpg |
| Licence URL | https://creativecommons.org/publicdomain/zero/1.0/ |
| Description (metadata) | "Saint-Suliac" (Ille-et-Vilaine, Brittany), taken 2023-06-24. |
| Date retrieved | 2026-12-07 |
| Crop | 16:9 hero. Source 1920x1280. Centre crop (x=0, y=100, 1920x1080). |
| Suggested alt | A narrow lane between old rubble-stone houses with slate roofs and red shutters, seen through an open iron gate in a low stone wall. |
| Credit (optional) | Photo: Renhour48, CC0, via Wikimedia Commons |
| Notes | No people, no legible text, no town name in the frame. The masonry is mixed Breton rubble stone (granite and schist) rather than dressed granite. |

## 3. Moorland / plateau

| Field | Value |
|---|---|
| Output files | `moorland-16x9-1600.webp`, `moorland-16x9-800.webp`, `moorland-16x9-1600.avif`, `moorland-16x9-800.avif` |
| Title | File:Margeride-paysage.jpg |
| Author | L'Agent 007 |
| Licence | CC0 1.0 (Public Domain Dedication) |
| Source URL | https://commons.wikimedia.org/wiki/File:Margeride-paysage.jpg |
| Licence URL | https://creativecommons.org/publicdomain/zero/1.0/ |
| Description (metadata) | Paysage de pâturages en Margeride (pasture landscape in the Margeride, a granite plateau). Taken 2024-08-08. |
| Date retrieved | 2026-12-07 |
| Crop | 16:9 hero. Source 1920x1436. Centre crop (x=0, y=178, 1920x1080). |
| Suggested alt | Open upland pasture under a wide blue sky, with heather in the foreground and a low line of trees on the horizon. |
| Credit (optional) | Photo: L'Agent 007, CC0, via Wikimedia Commons |
| Notes | No people or text. A single fence post and a faint power line sit on the horizon. |

## 4. Hands at work

| Field | Value |
|---|---|
| Output files | `hands-mason-4x3-1600.webp`, `hands-mason-4x3-800.webp`, `hands-mason-4x3-1600.avif`, `hands-mason-4x3-800.avif` |
| Title | File:Stonemason shaping a stone block at Guédelon, 31 October 2026.jpg |
| Author | IanVG |
| Licence | CC0 1.0 (Public Domain Dedication) |
| Source URL | https://commons.wikimedia.org/wiki/File:Stonemason_shaping_a_stone_block_at_Gu%C3%A9delon,_31_October_2026.jpg |
| Licence URL | https://creativecommons.org/publicdomain/zero/1.0/ |
| Description (metadata) | A stonemason shaping a stone block with a hammer and chisel at the Guédelon castle construction project in Treigny, France. Brushes and additional tools lie on the wooden workbench. Taken 2026-10-31. |
| Date retrieved | 2026-12-07 |
| Crop | 4:3 card. Source 1920x1275. Centre crop (x=110, y=0, 1700x1275). |
| Suggested alt | A stonemason's hands holding a hammer and chisel against a pale stone block on a wooden workbench, with brushes beside it. |
| Credit (optional) | Photo: IanVG, CC0, via Wikimedia Commons |
| Notes | The frame shows only the torso and hands: no face, no logos, no text. The stone is a pale limestone, not granite, and the mason wears period work clothes from the Guédelon site. Uploaded recently (October 2026), so the licence and file are worth re-checking before release. |

---

## Candidates considered and rejected

- Millevaches - La place.jpg (CC0): a war memorial sits at the centre of the frame.
- Peyrelevade - Hameau de Vinzan.jpg (CC0): a legible village-name sign.
- Détail d'un muret de pierres sèches.jpg (CC BY 3.0): limestone, not granite.
- Swedish granite walls by W.carter (PD / CC0): heavy moss and Scandinavian woodland, so they do not read as France.
- HandsInSoil.jpg (PD, a gardener's hands): kept as a fallback for photo 4.
