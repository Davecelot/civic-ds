# Benchmark: personality patterns for the expression layer

**Decision this informs:** how far, and where, Saint-Oradoux / Civic DS adds pictograms, spot and scene illustrations, photography treatment and micro-interactions without breaking its "motion as reassurance" and "calm public service" principles.
**Scope:** web first (one iOS proxy for Monzo) · 75 Mobbin results reviewed (64 screens, 16 website sections, 0 flows) · 6 design-system docs read (GOV.UK, Carbon x3, Atlassian, NSW, Helsinki) · local Civic DS tokens (`brand.config.json`, `spec/tokens/semantic/base.tokens.json`).
**Date:** 2026-12-07 · **Method:** UX Agent / Chefcito visual-benchmark playbook (Mobbin sweep, design-system docs, verified web sources).
**Status:** research input for the expression-layer plan. Not an accepted decision.

Conventions used below:

- **[V]** means I checked it in the cited official documentation during this session.
- **[M]** means I saw it in a Mobbin screenshot. Pixel figures from Mobbin are **estimates** taken from roughly 768px-wide previews. Read them as ratios to the text block, not exact pixels.
- **[U]** means unverified: from memory or a secondary source, not checked in this session. Confirm before you cite it in a decision.
- No logos, marks or artwork were copied. Illustrations are described in words only.

---

## TL;DR

1. Public-sector systems keep error and 404 pages plain. GOV.UK explicitly bans "oops", humour, "404" jargon and red warning text [V]. Commercial products put their personality there. Saint-Oradoux should do neither extreme. Use a **small, monochrome pictogram (64–96px)** on error and 404 pages, a **plain-language heading**, and **one recovery route**. Save colour spots and scenes for first-use, success and editorial moments.
2. The pieces that work best for calm-but-characterful products are **monochrome line art with one accent fill** (Laravel Cloud, Etsy, Slite [M]), **expectation-setting success copy** (Monzo's "should arrive in 7 hours, but could take up to 3 working days" [M]), and **a reference number with a copy button** (Aboard [M]). Each one carries the personality while the copy does the reassuring.
3. Motion: Civic DS already has `motion.duration.fast/normal/slow = 150/200/300ms`. Carbon's productive/expressive split [V] maps well onto it: **productive (150–200ms) for every control, expressive (300ms, at most once per page) only for confirmation and success**. No looping, bouncing, confetti or attention-seeking animation.

**Confidence:** Medium-high on the direction. It rests on multiple converging sources and fits the stated brand principles. Low on exact sizes, because the Mobbin figures are estimates and Gov.br and Canada.ca specifics were not verified.

---

## 0. Baseline

Civic DS has no illustrations, photos or micro-interactions today. Relevant tokens that already exist:

- `motion.duration.fast` 150ms, `.normal` 200ms, `.slow` 300ms, `.loop` 1000ms
- easing `standard`, `enter`, `exit` and `linear` (in `spec/tokens/semantic/base.tokens.json`)
- brand: slate-blue `#43566B` primary, heather `#7C5C8E` accent, moss `#5C7351`, granite neutrals (OKLCH hue 250), 6px "sharp" radius, no gradients (`brand.config.json`)

The expression layer should consume these. It should not add a parallel palette or motion scale.

---

## 1. Empty states with illustration (no results, first use, error, permission)

### References

| Example | Source | What makes it work (concrete) |
|---|---|---|
| **Carbon: empty-states pattern** | [carbondesignsystem.com/patterns/empty-states-pattern](https://carbondesignsystem.com/patterns/empty-states-pattern/) [V] | Defines three families: **no data / first use**, **user action** (no results) and **error management** (permissions, system, configuration). The image is optional, decorative (`alt=""`) and sized by the available space. Show text only when space is tight or many empty states appear at once, such as dashboard tiles. Left-align the block, and centre the image only in small tiles. Use a tertiary CTA when several empty states can co-exist. Never leave a dead end, and never joke in errors. |
| **Atlassian: spot illustrations** | [atlassian.design/foundations/illustrations](https://atlassian.design/foundations/illustrations) [V] | Spot = **one concept per illustration**. Neutral spots are for everyday empty states. Colourful spots are only for "big wins". Illustrations **support copy, never replace it**. Avoid collage and decoration-only art in product, because overuse adds cognitive load. Sizes and palette counts are not public on that page. |
| **Laravel Cloud: first use** ("No applications yet") | [Mobbin](https://mobbin.com/screens/5a0b71b3-f06f-4b14-af43-b862c1550a8f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Isometric **monochrome line drawing of stacked blocks**, about 1px hairline, grey on white, no fill colour. It is roughly 0.5× the width of the text line beneath it. Copy is 3 words plus 7 words, with one dark primary button. The closest existing analogue to a "dry-stone courses" motif: stacked units in a single ink. |
| **Turo: no results** ("No cars found") | [Mobbin](https://mobbin.com/screens/842ceacc-915c-447d-a8be-cdb372fce6f9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Landscape spot (road, desert, sun) in **3 brand tints plus a dot texture**. About 0.7× the body-line width, centred. Heading 3 words, body 1 line naming the 3 things to change, one CTA "Reset filters". It shows the setting of the search, not a mascot. |
| **Asana: permission** ("To work in this project, you need to request access") | [Mobbin](https://mobbin.com/screens/92f8660a-4efb-48aa-a61f-35d3d45e3997?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Lock-and-key spot in **1 accent plus line**, then an inline **request form** (optional message, primary "Request access") and "You're currently signed in as ...". The empty state is the recovery path, not just an explanation. Todoist ([Mobbin](https://mobbin.com/screens/f4cf854e-0fce-4633-82c1-6169deadeb98?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)) and Mixpanel ([Mobbin](https://mobbin.com/screens/8bc4ab67-6d62-4d1e-944c-05bc5bff956b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)) repeat the "signed in as" line. |

Counter-examples worth noting:

- Slack's no results ([Mobbin](https://mobbin.com/screens/9721bc9e-ccfc-483b-9335-c1ad1aa095c7?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)) and OpenSea's ([Mobbin](https://mobbin.com/screens/45a834a8-d95b-43fe-8420-7f0660bb528b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), a 40px icon tile only) show that a high-frequency "no results" state can drop the illustration entirely.
- Sentry ([Mobbin](https://mobbin.com/screens/90011886-5504-453c-9383-2a20335a4707?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)) uses a multi-colour character and still delivers well because a bulleted tips list follows. The art is optional and the tips do the work.

### Sample counts (16 screens in the empty-state queries)

- 12 of 16 use an image. 4 use text or an icon only.
- Of the 12 with an image, 5 are monochrome or single-accent line art and 7 are multi-colour.
- 13 of 16 have exactly one CTA.

### Recommendation for Saint-Oradoux

- **Four variants**, aligned with Carbon's taxonomy: `first-use`, `no-results`, `error` and `no-permission`.
- **Image size by context:**
  - In-page or panel: **pictogram, 64px**.
  - Full region (first-use only): **spot, 160px**.
  - Table, card or tile: **no image**. This follows Carbon's rule for repeated or limited space.
- **Ink:**
  - Pictograms and spots are drawn in **`neutral-700` line with at most one fill**.
  - That fill is **`neutral-100`/`200`** (a granite wash).
  - Heather may be used **only** on first-use spots.
  - Error and permission art is never coloured red, and red is never the only signal.
- **Copy:**
  - Heading ≤ 6 words, stating the situation ("No matching services").
  - Body ≤ 25 words, naming what to change.
  - One action. The permission variant adds "Signed in as ..." and a "Request access" or "Contact [service]" route.
- **Motif:** first-use spots may use the dry-stone courses (stacked, offset rectangles at 6px radius) as their base plane. This gives a brand signature without a mascot.
- **Accessibility:** `alt=""` and `aria-hidden` on art. The heading is a real heading at the right level. Focus goes to the heading when results become empty after a filter change. Announce it via the existing live-region pattern.

---

## 2. News and article cards and listings with imagery

### References

| Example | Source | What makes it work |
|---|---|---|
| **Beside: blog and news** | [Mobbin section](https://mobbin.com/sites/sections/05aaed53-7701-4c04-b0a7-df9929cab889?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | **Documentary photos of hands at work** (woodwork, clipboard, workshop), cropped to about **16:9** inside 3-up cards. Card order: mono uppercase category eyebrow, then a 2-line clamped title, a 2-line excerpt, and finally `date · 7 min read`. Below the cards, a **text-only news list** (date, title, "Read article →") handles low-importance items without imagery. This matches the Saint-Oradoux imagery brief almost exactly. |
| **Duna: news** (card and list) | [cards](https://mobbin.com/sites/sections/c0e293b2-a7a6-4931-ba16-f5621b30cf8c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) · [list](https://mobbin.com/sites/sections/33709e60-a59e-4f6f-97ef-9395e466f005?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | The same content appears in two densities. Cards use **1:1 images**, title, then `Category — 19 min watch`. The list uses a **~40px square thumbnail**, title, `Category · date`, with hairline dividers. This shows one data model feeding a card and a list variant. |
| **Wise: latest news** | [Mobbin section](https://mobbin.com/sites/sections/20319bd6-eb91-4692-ab64-90faf474d0c2?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | **Topic tabs** (All, News, Public Policy) plus **search** above a 3-up grid. Photos are warm, candid and people-centred, about 16:9. The meta line combines a clock icon, date and a coloured category tag, followed by the title and a 3-line excerpt. The editorial craft comes from the photo choice. The card chrome stays flat. |
| **Aurora: news** | [Mobbin section](https://mobbin.com/sites/sections/ef74feb9-61a1-486d-9166-c24ae2395eb1?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | What to avoid: half the cards are **logo-on-colour placeholders** rather than photos. Shows the need for a designed **no-image fallback**. A neutral patterned tile is better than a repeated logo. |

### Sample counts (8 sections)

- 8 of 8 put date metadata adjacent to the title.
- 6 of 8 use a category or tag.
- 5 of 8 crop images at about 16:9 or 3:2. 2 use 1:1.
- 3 of 8 include a text-only or list fallback.

### Recommendation for Saint-Oradoux

- **Card:**
  - **16:9 image**, 6px radius top corners only, so the image is flush to the card edge.
  - Then a **category eyebrow** (Plex Sans 12/600, letter-spaced, `neutral-600`), title (max 3 lines), optional excerpt (max 2 lines), and `<time>` with reading time.
  - The whole card is one link via the heading, with no nested links.
- **List variant:** a 64px square thumbnail (or none), title, then `category · date`.
- **No-image fallback:** a **granite tile carrying the dry-stone courses motif** in `neutral-200` lines. Never a logo.
- **Photography treatment** (applies to every card, hero and article image):
  - natural colour, mild desaturation (≈ −10% saturation)
  - no duotone in heather (it would read as a filter)
  - no gradient overlays (brand rule)
  - text never over photos in cards
  - subjects: landscape, buildings, hands at work; avoid staged smiling-at-camera stock
  - every image carries a credit line or `figcaption` slot for CC BY attribution, which is a licensing requirement
- **Alt text:** the card image is decorative (`alt=""`) when the title says it all. Article hero images need real alt text. Expose `image-alt` as a required prop on the article template.

---

## 3. 404 and 500 pages

### References

| Example | Source | What makes it work |
|---|---|---|
| **GOV.UK: page not found** | [design-system.service.gov.uk/patterns/page-not-found-pages](https://design-system.service.gov.uk/patterns/page-not-found-pages/) [V] | The H1 is literally "Page not found". There are 2–3 short paragraphs: check the address, then service-specific contact details. Explicitly **avoid breadcrumbs, technical jargon ("404"), informal or humorous wording ("oops") and red text**. No guidance on illustration. GOV.UK simply uses none. |
| **Coinbase Developer Platform: 404** | [Mobbin](https://mobbin.com/screens/7484e648-c0ba-4ffa-888c-30c36d53ab32?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | **Line and one-accent** gear spot, about 1.2× the heading width, stays inside the app shell so the navigation remains available. Heading "Page not found", 1 line of apology, one secondary button back to the product. This is the calm-commercial middle ground. |
| **Contractbook: 500** | [Mobbin](https://mobbin.com/screens/e556dced-1023-41a8-a567-7a4d24570b72?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | The strong idea here is functional: an **error ID with a copy button** at the bottom, so support can trace the incident. Its jokey copy ("frantic tapping of their keyboards") and character illustration are what **not** to copy for civic use. |
| **Remote: load failure** | [Mobbin](https://mobbin.com/screens/33a0fa06-a623-4e22-b705-4175ce2216a9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | "Sorry, something went wrong **on our end**" takes ownership. Then "Please retry or contact your ... representative" and one "Retry" button. Small spot, about 0.4× the heading width. |

Expressive contrasts:

- Headspace ("We all get lost sometimes", character spot, [Mobbin](https://mobbin.com/screens/f8e16f35-df5d-4f58-bdd2-cb93ce432ada?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp))
- Rive (large character, about 50% of the viewport, [Mobbin](https://mobbin.com/screens/7c9797be-c1fc-432b-a251-d74b0e0f3728?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp))

Both are charming in consumer products and inappropriate for a page a stressed resident hits while applying for something.

### Recommendation for Saint-Oradoux

- **404:**
  - GOV.UK copy model: H1 "Page not found", check the address, then a service contact. Keep the header and footer, without breadcrumbs.
  - Optional **pictogram, 96px, `neutral-600` line only**, for example a stone with a missing course or a signpost.
  - No accent colour, no character, no humour, and the code "404" appears only in `<title>` if needed.
- **500 / service unavailable:**
  - "Sorry, there is a problem with the service" ([U]: GOV.UK wording, check the current pattern), plus when to try again, plus that the user's data is safe (if true).
  - An **incident reference with a copy button** (Contractbook idea).
  - No illustration. A pictogram at most.
- **Motion:** none on these pages.

---

## 4. Success and confirmation panels

### References

| Example | Source | What makes it work |
|---|---|---|
| **GOV.UK: confirmation pages** | [design-system.service.gov.uk/patterns/confirmation-pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) [V] | A **green panel** with title plus reference number. Below it, the required content: what happens next and when, contact details, likely next links, a feedback link, and a way to save a record (for example a PDF). Users bookmark this page as a receipt. Interactive elements inside the panel need a fixed focus style and 3:1 contrast. No illustration or animation guidance. |
| **Monzo: payment sent** (iOS proxy) | [Mobbin](https://mobbin.com/screens/874f2423-d24a-4385-ab24-7a114790cc15?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | A small cluster of **3 flat coin shapes** (about 90pt, around 25% of the width), then a big headline with the amount and recipient, then the **expectation-setting line** "It should arrive in 7 hours, but could take up to 3 working days". The craft is in that honest range, not in the art. One "Done" button. |
| **Airwallex: conversion created** | [Mobbin](https://mobbin.com/screens/37ff5a3b-5651-4c5c-9189-022e89005760?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | A **hands spot** (high-five, 2 skin tones plus 1 brand colour, inside a circle) and a short reference ID. A **4-step status tracker** (Created ✓, Funded, Processed, Converted) visualises "what happens next". Saint-Oradoux could adapt this for application status. Skip the rating-survey card. |
| **Aboard: case submitted** | [Mobbin](https://mobbin.com/screens/e17d4bf8-ccac-431a-9b69-91ed4135303d?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | No art. A bold explanation of **why to keep the access code**, then the code in a tinted box with a **"Copy code" button**. Pure utility, very civic. |

Expressive contrasts:

- **Wise** ([Mobbin](https://mobbin.com/screens/434a6da9-a2d7-44d9-8cf7-313a71a87f97?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)): large 3D gradient tick, "ALL SET". Gradients are banned in Saint-Oradoux, but "in seconds" as timing copy is worth keeping.
- **Duolingo** ([Mobbin](https://mobbin.com/screens/875b9e7e-75bb-4ae9-8e45-91171f92f8fd?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)): two characters, radial confetti bursts, coloured uppercase headline, XP and accuracy tiles. This is gamification, the opposite pole from Saint-Oradoux. It is useful only as a calibration of what "too much" looks like.

### Recommendation for Saint-Oradoux

- **Confirmation panel:**
  - Solid **success-tone panel** (no gradient) containing H1 "Application sent" and the reference number in Plex Mono with a **copy button**.
  - Optional **spot, 160px** to the side on ≥ md breakpoints, using **hands-at-work** or **stone-placed-on-wall** imagery: one completed course with the new stone in heather. This is the one sanctioned use of heather in illustration.
- **Below the panel:**
  - a "What happens next" heading
  - a **status timeline** (Airwallex idea, built from existing step or list components)
  - an honest time range (Monzo copy model)
  - contact, "Save a copy (PDF)" and feedback links
- **Motion:**
  - The panel fades or rises in once at `motion.duration.slow` (300ms) with `easing.enter` and a 4–8px translate.
  - The check mark may draw on in the same 300ms.
  - No confetti and no loop. With `prefers-reduced-motion`, show the final state instantly.
  - Move focus to the H1.

---

## 5. Onboarding and hero of service sites

### References

| Example | Source | What makes it work |
|---|---|---|
| **Helsinki HDS: koros wave motifs** | [hds.hel.fi/components/koros](https://hds.hel.fi/components/koros) · [wave motifs](https://hds.hel.fi/foundation/visual-assets/wave-motifs) (via search summary, page body not fully retrieved) [V-partial] | A civic brand motif (waves from the city crest) used **sparingly, filled only, as background**: as a hero edge, footer edge or section divider. Never built into new shapes. Animation is allowed but not shipped. This is the closest precedent for the Saint-Oradoux **dry-stone courses** edge. |
| **OpenTable: support home** | [Mobbin section](https://mobbin.com/sites/sections/2f154904-25e9-449c-b2f2-d73597e22192?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | A **full-bleed documentary photo of a person at work** with a dark overlay, short headline "We're always here to help" and a **single search field**. A small illustrated promo strip and "Browse popular topics" follow. This is structurally a service-site hero: task first, photo as atmosphere. The overlay approach should be adapted, because Saint-Oradoux forbids gradients (use a solid scrim or no text over the photo). |
| **NSW Design System: homepage templates** | [designsystem.nsw.gov.au](https://designsystem.nsw.gov.au/) [U: template specifics from the existing landscape benchmark, not re-checked] | Template-first homepage with top tasks and search. NSW pictograms are **48px canvas, 1px stroke, 3px padding, 42px live area**, exported as flattened SVG with CSS-editable stroke and colour [V, [pictograms](https://designsystem.nsw.gov.au/core/pictograms/)]. |
| **Maxima Therapy** (expressive contrast) | [Mobbin section](https://mobbin.com/sites/sections/7a334805-40b7-46d4-bd86-993bf6a3a572?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Full-viewport flat geometric scene with **6+ saturated colours** and smiling shapes. Warm for a children's therapy brand, far too loud for a municipality. Useful only as the upper bound. |

Not verified this session:

- **Gov.br** (Padrão Digital de Governo 4.0): the search found the DS ([gov.br/ds](https://www.gov.br/ds), [gitlab.com/govbr-ds](https://gitlab.com/govbr-ds)) but no illustration guideline page. Gov.br is commonly cited for flat people illustrations in its service pages. That claim is **[U]**.
- **Canada.ca**: the existing taste capture is in `evidence/research/taste/canada/`. Canada.ca is generally photo-led on campaign and topic pages, with no illustration in transactional flows. **[U]**

### Recommendation for Saint-Oradoux

- **Service-site hero:**
  - H1 plus a one-sentence purpose, then **a search field or 3–6 top tasks**.
  - Imagery sits **beside** the text, never under it: a 16:9 **scene illustration** or landscape/building photo, with the text column ≥ 50% at desktop.
  - On mobile the image goes **after** the tasks or is hidden.
  - The hero's bottom edge may use a **dry-stone courses edge** (1 to 3 offset rows of rectangles, `neutral-100`/`200`, filled, decorative). Follow Helsinki's koros discipline: use it once per page and never as a container.
- **Scene illustrations (16:9):**
  - Max **4 inks**: `neutral-800` line, two neutral fills, plus heather *or* moss (not both).
  - Line weight is fixed relative to the 32-grid. See §7.
- **Onboarding:**
  - A **3-step "how this service works"** strip with 64px pictograms, numbered steps and ≤ 12 words each.
  - Not a carousel, not modal tours.

---

## 6. Micro-interactions on form controls and feedback (copy, submit, upload)

### References

| Example | Source | What makes it work |
|---|---|---|
| **Carbon: motion tokens** | [carbondesignsystem.com/elements/motion/overview](https://carbondesignsystem.com/elements/motion/overview/) [V] | Durations: fast-01 **70ms** (buttons, toggles), fast-02 110ms (fades), moderate-01 150ms, moderate-02 **240ms** (toasts, system communication), slow-01 400ms (important notifications), slow-02 700ms (dimming). **Productive** standard `cubic-bezier(0.2,0,0.38,0.9)` for task UI. **Expressive** `cubic-bezier(0.4,0.14,0.3,1)` reserved for "occasional, important moments" such as primary actions and system alerts. |
| **Typeform: inline "Copied!"** | [Mobbin](https://mobbin.com/screens/6ce65787-bbd6-4db9-9a7d-3ec7b2d24a5a?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Confirmation is **inline text next to the step** ("Copied!" in green, right-aligned), plus the code block shown selected. No toast. The feedback appears where the eye already is. |
| **Jasper and Clay: toast** | [Jasper](https://mobbin.com/screens/1bf10d24-9567-41d2-93c8-39b7fab5703e?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) · [Clay](https://mobbin.com/screens/3d147988-8136-4191-9c6e-2ec77b3e4e24?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | A bottom toast "Copied to clipboard" with a check icon and close. It works, but the confirmation sits far from the control. Worse for screen magnifier users. |
| **AWS S3 and Salesforce: upload status** | [AWS](https://mobbin.com/screens/d0b2a1fa-99a9-4c29-ba83-f77a3f850d40?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) · [Salesforce](https://mobbin.com/screens/dedd4c88-1a17-420f-9aa4-5a0bc9c45377?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | Each file row has a **per-file status in words and icon** (Succeeded / In progress 58% / Pending) plus a summary ("1 of 1 file uploaded"). A determinate progress bar shows the size and time remaining. Status is never conveyed by colour alone. |
| **Lindy: dropzone** | [Mobbin](https://mobbin.com/screens/7dcd57a7-d2e9-4742-bb0f-9e7b364c139b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) [M] | "**Click to upload** or drag and drop · We support documents and audio files · 20MB maximum": limits are stated **before** the error. |

Static screenshots cannot show timing. Every duration above except Carbon's is unknown.

### Recommendation for Saint-Oradoux

These map onto the existing tokens.

| Interaction | Behaviour | Tokens |
|---|---|---|
| Button press / toggle / checkbox tick | Colour and border change, with the tick drawn by stroke-dashoffset. No scale bounce. | `fast` 150ms, `easing.standard` |
| Focus ring | Appears instantly (0ms). Never animated, for accessibility. | none |
| Copy button | The icon swaps to a check and the label changes "Copy" → "Copied" **in place** for 2s, then reverts. Announce through a polite live region. No toast. | `fast` 150ms crossfade |
| Submit | The button keeps its width, shows a determinate or indeterminate inline spinner and "Sending…", and is `aria-disabled` (not `disabled`, so focus stays). After about 10s, add reassurance copy ("Still sending, don't close this page"). | `normal` 200ms |
| Upload | Per-file row: name, size, **determinate bar**, then the status word (Uploading 40% / Uploaded / Failed: reason). Remove and retry per row, plus a summary line. Limits are stated in the hint text. | Bar `linear`; row enter `normal` 200ms |
| Inline validation / error summary | No shake. The error message appears without animation, or with a 150ms fade at most. Focus moves to the error summary on submit. | `fast` |
| Success / confirmation panel | One expressive entrance per page: fade plus 8px rise and a check draw-on. | `slow` 300ms, `easing.enter` |
| Skeleton/loading | Static placeholder shapes. If shimmer is used, `loop` 1000ms at low contrast, and stopped under reduced motion. | `loop` |

Global rule: under `prefers-reduced-motion: reduce`, show every state change instantly, with no translate and no draw-on, while all text feedback remains. The "copied" and "sending" words are the real feedback. Motion is only reassurance.

---

## 7. Pictogram, spot and scene specification implied by the benchmark

| Asset | Benchmark anchor | Proposed Saint-Oradoux spec |
|---|---|---|
| **Pictogram** | NSW: 48px canvas, 1px stroke, 3px padding [V]. Carbon: min 48px, "not a replacement for UI icons", sized in fixed increments [V]. | Drawn on a **32-unit grid** with **2px padding**, a 28-unit live area and **1.5-unit stroke**. Rendered at **48 / 64 / 96px**, so the stroke becomes 2.25 / 3 / 4.5px. Flat, `currentColor` line and one optional fill. Flattened SVG with no masks (NSW rule). Never used inside buttons. |
| **Spot** | Atlassian: one concept per spot, neutral vs colourful [V]. Mobbin calm cases are about 0.5–0.7× the text-column width [M, estimate]. | **160 / 240px**, same line weight as a 96px pictogram scaled. At most 3 inks (line, granite fill, one accent). Width ≤ 0.6× the adjacent text column. |
| **Scene** | Helsinki koros discipline [V-partial]. Maxima is the upper bound [M]. | **16:9**, max 4 inks, no characters' faces needed (hands, landscape, buildings). One per page, always decorative unless it carries information. |

---

## 8. Convergence, divergence and what not to copy

**Table stakes in the sample:**

- one action per empty state
- a date next to the title on news cards
- a reference number on confirmation
- per-file status words on upload
- a plain "Page not found" heading on 404s, in public-sector and calm products alike

**Real decisions (where products differ):**

- whether error and 404 pages carry any art (public sector: none; commercial: yes)
- colour count in spots (1 vs 4+)
- toast vs inline copy confirmation
- photo vs illustration in heroes

**Do not copy:**

- Duolingo/Wise-style celebration (confetti, 3D gradient ticks): it breaks "no attention-seeking animation" and the no-gradient rule.
- Character mascots on errors (Rive, Headspace, Contractbook): humour at a failure point reads as dismissive in public services, and GOV.UK bans it explicitly.
- Logo placeholders as card imagery (Aurora).
- Gradient blob backgrounds in heroes (Fresha): they break brand rules.
- Rating surveys on confirmation (Airwallex): use the separate feedback link instead (GOV.UK).

---

## 9. Recommendation

**Do:**

- Build a **graded expression scale**, tied to the stakes of the moment:
  - **Level 0, text only**: tables, tiles, repeated states.
  - **Level 1, monochrome pictogram**: errors, 404, permission, onboarding steps.
  - **Level 2, granite spot with optional heather**: first use, success.
  - **Level 3, scene or photo**: hero and editorial only.
- Pair every level with the motion budget above: productive 150–200ms everywhere, one 300ms expressive moment, reduced-motion safe.

**Alternative:** photography-led expression (Canada.ca / Wise news style) with almost no illustration. This wins if the white-label adopters cannot commission or maintain an illustration set. Photos from their own territory are cheaper and more local, and pictograms stay as the only drawn asset.

**Confidence:** Medium-high on the principles. Medium on the specific sizes, which should be validated in a canvas with real copy at 320px and 1440px.

## 10. Next steps

1. Draw 3 pictograms, 1 spot and 1 scene to the §7 spec, and test them against the 4 empty-state variants and the confirmation panel at mobile and desktop.
2. Spec `civic-empty-state` and the confirmation-panel extensions (copy button, status timeline) as contracts in `spec/components/`.
3. Decide (human) whether heather appears in illustration at all, or only in UI.
4. Verify the [U] items (Gov.br illustration rules, Canada.ca imagery, current GOV.UK 500 wording) before citing them in a decision record.

---

## Sources

**Design-system docs (verified this session)**

- GOV.UK: [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) · [Page not found pages](https://design-system.service.gov.uk/patterns/page-not-found-pages/)
- Carbon: [Empty states pattern](https://carbondesignsystem.com/patterns/empty-states-pattern/) · [Pictograms usage](https://carbondesignsystem.com/elements/pictograms/usage/) · [Motion overview](https://carbondesignsystem.com/elements/motion/overview/)
- Atlassian: [Illustrations](https://atlassian.design/foundations/illustrations)
- NSW: [Pictograms](https://designsystem.nsw.gov.au/core/pictograms/)
- Helsinki: [Koros component](https://hds.hel.fi/components/koros) · [Wave motifs](https://hds.hel.fi/foundation/visual-assets/wave-motifs) (rules taken from the search summary; the page body was not fully retrieved)
- Gov.br: [gov.br/ds](https://www.gov.br/ds) · [govbr-ds GitLab](https://gitlab.com/govbr-ds) (illustration guidance not found)
- Empty-state implementations index (for further reading): [Atlassian](https://atlassian.design/components/empty-state/examples) · [Blueprint non-ideal state](https://blueprintjs.com/docs/#core/components/non-ideal-state) · [Elastic EUI empty prompt](https://elastic.github.io/eui/#/display/empty-prompt) · [Vercel Geist](https://vercel.com/geist/empty-state) · [NS (Dutch Railways)](https://design.ns.nl/4a05a30ad/p/477879-empty-state)
- Polaris empty state: the documentation URL now redirects to [shopify.dev/docs/api/polaris](https://shopify.dev/docs/api/polaris). Not re-read; any Polaris claims are [U].

**Mobbin (all links are canonical Mobbin pages)**

- Empty / no results:
  - [Sentry](https://mobbin.com/screens/90011886-5504-453c-9383-2a20335a4707?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Turo](https://mobbin.com/screens/842ceacc-915c-447d-a8be-cdb372fce6f9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Slack](https://mobbin.com/screens/9721bc9e-ccfc-483b-9335-c1ad1aa095c7?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [OpenSea](https://mobbin.com/screens/45a834a8-d95b-43fe-8420-7f0660bb528b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Asana](https://mobbin.com/screens/fcf75b11-837d-4315-b682-7214a1eb3c85?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Slite](https://mobbin.com/screens/e9c4dea2-420e-4b4d-b2f3-f4b8344668bb?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- First use:
  - [Laravel Cloud](https://mobbin.com/screens/5a0b71b3-f06f-4b14-af43-b862c1550a8f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Etsy](https://mobbin.com/screens/07c83d90-3ef5-47c3-85f7-a086ae7fe9fe?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Grammarly](https://mobbin.com/screens/64e65ffd-be67-44d6-8b72-e9eb8fc6e1c0?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Square](https://mobbin.com/screens/2d794a56-0894-4d56-b284-af103a44bbe5?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- Permission:
  - [Asana](https://mobbin.com/screens/92f8660a-4efb-48aa-a61f-35d3d45e3997?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Todoist](https://mobbin.com/screens/f4cf854e-0fce-4633-82c1-6169deadeb98?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Mixpanel](https://mobbin.com/screens/8bc4ab67-6d62-4d1e-944c-05bc5bff956b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Whop](https://mobbin.com/screens/0c058329-261f-4b41-b8a9-90048a268f69?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- 404 / 500:
  - [Coinbase](https://mobbin.com/screens/7484e648-c0ba-4ffa-888c-30c36d53ab32?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Contractbook](https://mobbin.com/screens/e556dced-1023-41a8-a567-7a4d24570b72?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Remote](https://mobbin.com/screens/33a0fa06-a623-4e22-b705-4175ce2216a9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Headspace](https://mobbin.com/screens/f8e16f35-df5d-4f58-bdd2-cb93ce432ada?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Rive](https://mobbin.com/screens/7c9797be-c1fc-432b-a251-d74b0e0f3728?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Aboard](https://mobbin.com/screens/3f5f6e3a-a213-4290-b700-4d6ee8988e92?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- Success:
  - [Monzo](https://mobbin.com/screens/874f2423-d24a-4385-ab24-7a114790cc15?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Airwallex](https://mobbin.com/screens/37ff5a3b-5651-4c5c-9189-022e89005760?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Aboard case](https://mobbin.com/screens/e17d4bf8-ccac-431a-9b69-91ed4135303d?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Selfridges](https://mobbin.com/screens/b70dfdd0-1d4c-4e30-9927-aa64a18730da?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Wise](https://mobbin.com/screens/434a6da9-a2d7-44d9-8cf7-313a71a87f97?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Duolingo](https://mobbin.com/screens/875b9e7e-75bb-4ae9-8e45-91171f92f8fd?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- News sections:
  - [Beside](https://mobbin.com/sites/sections/05aaed53-7701-4c04-b0a7-df9929cab889?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Duna cards](https://mobbin.com/sites/sections/c0e293b2-a7a6-4931-ba16-f5621b30cf8c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Duna list](https://mobbin.com/sites/sections/33709e60-a59e-4f6f-97ef-9395e466f005?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Wise](https://mobbin.com/sites/sections/20319bd6-eb91-4692-ab64-90faf474d0c2?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Aurora](https://mobbin.com/sites/sections/ef74feb9-61a1-486d-9166-c24ae2395eb1?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Hims](https://mobbin.com/sites/sections/95308873-d6d2-4f0f-94f2-4ce9756fe584?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- Hero:
  - [OpenTable](https://mobbin.com/sites/sections/2f154904-25e9-449c-b2f2-d73597e22192?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Maxima Therapy](https://mobbin.com/sites/sections/7a334805-40b7-46d4-bd86-993bf6a3a572?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Ada](https://mobbin.com/sites/sections/7ab58ecd-a823-4995-8ef4-f7e9bc06a48f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Fresha](https://mobbin.com/sites/sections/f365cff8-e8ea-4525-af1d-d87ee93f0bb3?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
- Copy / upload:
  - [Typeform](https://mobbin.com/screens/6ce65787-bbd6-4db9-9a7d-3ec7b2d24a5a?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Jasper](https://mobbin.com/screens/1bf10d24-9567-41d2-93c8-39b7fab5703e?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Clay](https://mobbin.com/screens/3d147988-8136-4191-9c6e-2ec77b3e4e24?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [AWS](https://mobbin.com/screens/d0b2a1fa-99a9-4c29-ba83-f77a3f850d40?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Salesforce](https://mobbin.com/screens/dedd4c88-1a17-420f-9aa4-5a0bc9c45377?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [Lindy](https://mobbin.com/screens/7dcd57a7-d2e9-4742-bb0f-9e7b364c139b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
  - [AirOps](https://mobbin.com/screens/3c80b45c-6d21-4bd7-9e60-41ab67ef25e5?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)

No Mobbin `ai_usage_notice` was returned in this session. No Mobbin images were downloaded or embedded.

## Limits of this benchmark

- Mobbin is skewed toward commercial SaaS. Public-sector evidence comes from design-system docs, not live service screenshots.
- Pixel sizes are estimates from scaled previews.
- Static images prove nothing about timing, keyboard or screen-reader behaviour. The motion recommendations rest on Carbon's documented tokens and the existing Civic DS tokens, not on observed timings.
- Gov.br, Canada.ca and Polaris specifics are unverified.
- Counts describe this sample, not the market.
