# Accessibility review: expression layer, phase 0 (uncommitted work)

Reviewer: independent a11y agent (ux-agent:a11y-checker, POUR order, WCAG 2.2 AA). Read-only; no repo files changed.
Date: 2026-12-07. Worktree: expression-layer-phase0.

## How this was verified
- Source read: CardMedia.ts, Card.ts, Card.scss diff, Illustration.ts/.scss, Empty.stories.ts diff, site.js diff, layout.mjs diff, expression.mjs, media.ts, MunicipalSite.stories.ts diff.
- Static scan: `audit-a11y.py` on CardMedia.ts, Illustration.ts, site.js, expression.mjs, media.ts. Score 94. Its two hits (site.js:102, "clickable span") are false positives: the spans sit inside a native `<button>`. Keyboard activation was confirmed in the browser.
- Rendered: docs-site/dist (built 19:08, after every source change), served by `PORT=4391 node docs-site/serve.mjs`, driven with Playwright Chromium. Scripts and screenshots are in /Users/die/.claude/jobs/57095677/tmp/a11y-review/ (run.mjs, run2.mjs, run3.mjs).
  - Contrast: computed text colour against the effective background for every text node in `main`. Pages: /foundations/motion, /illustration, /imagery, the 404, /components/card, /patterns/municipal-site and /showcase/news. Themes: light and `data-theme="dark"`.
  - Targets: bounding boxes of every interactive element at a 320px viewport, plus a scrollWidth check for reflow.
  - Keyboard and AT: focus, Enter/Space, `document.activeElement`, the announcer's text, and Playwright `ariaSnapshot()` for accessible names and roles.
  - Reduced motion: `reducedMotion: 'reduce'` against no-preference.
  - RTL: `dir="rtl"`, with dot and track geometry measured after Play.
- Not verified: real screen-reader speech (VoiceOver or NVDA) and Storybook rendering. The card media was checked through the docs showcase (/showcase/news), which renders civic-card-media.

## Passes (verified)
- **Live region.** `#docs-announcer` is `aria-live="polite"`, sits outside `main` and survives soft navigation. After Copy it reads "Copied to the clipboard". Clearing it and refilling after a tick re-announces a repeated copy.
- **Copy: focus.** After Enter, focus stays on the button when the Clipboard API works. The accessible name switches from "Copy" to "Copied", because `visibility:hidden` removes the idle span from the name. On the gallery, the buttons are named "Copy the {asset} snippet", which keeps the visible label in the name (2.5.3).
- **Feedback widget.** It is a region with an h2. Answering by keyboard moves focus to the thank-you `<p tabindex="-1">` with a 3px focus-visible outline. Answering by mouse moves focus there with no outline. The stored answer restores the thank-you after a reload and after a soft navigation.
- **Illustration semantics.** By default the host has `aria-hidden="true"` and no role. Setting `label` gives `img "…"` in the tree. Setting it back to "" restores aria-hidden. The inner svg is `aria-hidden`/`focusable=false`.
- **Motif fallback.** It renders only when no element is slotted, and it carries `aria-hidden="true" focusable="false"`. When a photo is slotted it is absent from the DOM. The credit row is `hidden` when no credit is slotted.
- **Alt text.** The imagery page's photos have descriptive alt text inside `<figure>`, and the figcaption names the figure. Card and hero photos use `alt=""` next to a headline that says the same thing. Credits are visible text, never `title`.
- **404 page.** It has `main` and an h1 "Page not found" (title "Page not found — Civic DS"). The illustration is decorative. "Search the docs" opens the dialog by keyboard and focus lands in the command input.
- **Reduced motion.** Under reduce, `.mo-run` has `transition: none / 0s`, overriding the inline duration, and the status text switches to the reduced-motion sentence. Without reduce: 0.1s transform.
- **Dark-mode contrast.** No text in `main` falls below 4.5:1 (or 3:1 for large text) in either theme on the pages listed above.
  - Card credit: light #707478 on #fff ≈ 4.7:1; dark #9da1a6 on #14171b ≈ 7:1.
- **320px.** No horizontal overflow on any new page. Copy, feedback, Play and the 404 buttons are all ≥ 24×24. The only sub-24px targets are inline links in text, which the inline exception covers, and the existing sidebar and footer list links, which this change does not touch.
- **RTL.**
  - Motion demo: in RTL the dot ends at the inline end (left edge of the track).
  - Card credit: uses `padding-inline`.
  - Illustration: flips only with `data-flip-rtl`, through `:dir(rtl)`.
  - Search label: on small screens it is visually hidden but kept in the accessible name (the previous `display:none` broke 2.5.3).

## Findings

[SC 2.4.3 / 2.1.1] Copy fallback drops keyboard focus to <body> — MEDIUM
Location: docs-site/src/client/site.js:112-122 (copyText fallback, `area.select()` at line 117)
Issue: When the Clipboard API rejects (non-secure context, permission denied, some embedded webviews), the fallback calls `select()` on a temporary textarea, which moves focus into it, and then removes it. Focus falls to `<body>`, so a keyboard or screen-reader user loses their place and must tab from the top of the page.
Verified by: run3.mjs. I stubbed `navigator.clipboard.writeText` to reject, then focused the Copy button and pressed Enter. Afterwards `document.activeElement` was `BODY`. The success path (run.mjs) keeps focus on the button.
Fix: Capture the trigger before copying and restore focus after removing the textarea. For example, pass `button` into `copyText`, then `area.remove(); button.focus({ preventScroll: true });`. Alternatively, record `const prev = document.activeElement` at the top of the catch block and call `prev?.focus?.()` after `area.remove()`.

[SC 4.1.3 / best practice] Stale announcer text persists in the page — LOW
Location: docs-site/src/client/site.js:86-94; docs-site/src/layout.mjs:195
Issue: "Copied to the clipboard" stays in `#docs-announcer` forever, including after a soft navigation to another page. A screen-reader user reading to the end of the document in browse mode meets an out-of-context "Copied to the clipboard".
Verified by: run3.mjs. After a copy on /foundations/motion and a sidebar soft-nav to /foundations/imagery, the announcer still held the text. In run.mjs it also held the text after the feedback answer.
Fix: Clear the message after a few seconds, for example `setTimeout(() => (announcer.textContent = ''), 3000)` inside `announce` with the timer reset on each call. Also clear it in `applyPage`.

[SC 4.1.2 / 4.1.3] Copy result is announced twice (name change plus live region) — LOW
Location: docs-site/src/client/site.js:102, 137-138
Issue: When the copy succeeds, the focused button's accessible name changes to "Copied" while the live region says "Copied to the clipboard". Some screen readers (VoiceOver with Chrome, JAWS) speak a focused control's name change, so the user may hear the result twice.
Verified by: the ariaSnapshot showed `button "Copied"` while focused, and the announcer showed its text. The actual double speech was not tested with a real screen reader.
Fix: Keep a single source. Either mark `.docs-copy__done` `aria-hidden="true"` so the name stays "Copy" and the live region speaks the result, or drop the announcer call on success and rely on the name change. The first is more robust.

[SC 2.4.6 (2.4.9 AAA)] Code-block Copy buttons all share the name "Copy" — LOW
Location: docs-site/src/client/site.js:96-104 (copyButton)
Issue: On pages with several code blocks, a buttons list from the screen reader's rotor shows identical "Copy" entries with no context. The gallery buttons already avoid this with aria-label.
Verified by: the ariaSnapshot of `.docs-code` shows `button "Copy"`. The illustration gallery shows the contextual names.
Fix: Give each button a visually hidden suffix that keeps "Copy" first so 2.5.3 still holds, for example `Copy<span class="visually-hidden"> code</span>`. Better still, use the nearest heading: "Copy code: Reduced motion".

[SC 1.3.2 / best practice] Card photo credit is read before the headline — LOW
Location: src/components/card/CardMedia.ts:40-41; src/patterns/municipal-site/MunicipalSite.stories.ts:370
Issue: In a news card the credit is the first content. The tree reads "Photo: Renhour48, CC0, via Wikimedia Commons", then the date, then the heading link. The photo itself is `alt=""` (decorative), so screen-reader users hear a credit for an image they cannot perceive, before the content that matters.
Verified by: the ariaSnapshot of the first card on /showcase/news (run2.mjs).
Fix: Recommended (not required by WCAG): place the credit slot at the end of the card in DOM order, for example a `credit` slot rendered by civic-card or in the footer, while keeping it visually under the photo if the design needs that. Alternatively, document that the credit should go in the card footer when the photo is decorative.

[SC 4.1.2] Motion "Play" buttons toggle state with no exposed state — LOW
Location: docs-site/src/client/site.js:147-151; docs-site/src/pages/expression.mjs:60-61, 86, 104
Issue: Pressing "Play the ladder" or "Play the curves" a second time sends the dots back, but the button's name and state never change, so the toggle is not communicated. The demo is visual only (the dots have no text equivalent). That is acceptable because the adjacent text and table carry the same information.
Verified by: ariaSnapshot shows `button "Play the ladder"` before and after activation. The `data-playing` toggle in source.
Fix: Either make the button run the demo one way and reset it, so it is always "Play", or expose the state with `aria-pressed` on the inner control and a label such as "Reset the ladder" after playing.

[Advisory, APCA] 12px credit text is below the APCA body-text level in light mode — LOW
Location: src/components/card/Card.scss (`[part='credit']`, `--civic-card-media-credit-font-size` → `--civic-font-size-caption`, 12px); docs-site/src/pages/expression.mjs:376 (`.im-credit`)
Issue: #707478 on #fff passes WCAG at about 4.7:1, but it is around Lc 68 in APCA, short of the roughly Lc 75–90 that APCA asks for at 12px regular. Dark mode (about 7:1) is comfortable. This is not a WCAG 2.2 failure.
Verified by: computed colours from run2.mjs and a hand WCAG calculation. The APCA figure is an estimate, not tool output.
Fix: Optional. Use the foreground colour, or raise the caption size to the body size, for credit text.

## Not findings, noted
- The illustration motif in dark mode is very low contrast (#1b2735 on #0e1822). It is decorative and aria-hidden, so 1.4.11 does not apply.
- `.mo-curve:dir(rtl)` mirrors the easing graphs. That is defensible either way; it is not an accessibility issue.
- Offline story (Empty.stories.ts): the Alert carries the message and the spot is decorative. This was correct by source reading; it was not rendered in Storybook.
