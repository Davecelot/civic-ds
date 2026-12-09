/**
 * Expression-layer foundations (SB-0137, Phase 5): Motion, Illustration and Imagery, plus the
 * site's 404 page. Values are read from the token sources, the illustration registry and the
 * imagery ledger at build time, so the pages follow the build.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout, pagehead } from '../layout.mjs';
import { loadKit } from '../kit-loader.mjs';
import { illustrations } from '../../../generated/illustration/registry.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const json = async (...parts) => JSON.parse(await readFile(path.join(root, ...parts), 'utf8'));
const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const { picture, PHOTOS } = await loadKit('municipal-site/media.ts');
const BRAND = '/brand/';

// ---------------------------------------------------------------------------
// Motion
// ---------------------------------------------------------------------------

const foundationMotion = await json('spec', 'tokens', 'foundation', 'motion.tokens.json');
const semantic = await json('spec', 'tokens', 'semantic', 'base.tokens.json');
const resolve = (group, ref) => {
  const key = String(ref).match(/^\{\w+\.(.+)\}$/)?.[1];
  return key ? foundationMotion[group][key].$value : ref;
};

const DURATION_USE = {
  instant: 'Press and toggle feedback: a button pressed, a switch flipped.',
  fast: 'Control state changes: hover and selected fills, a border, a closing panel.',
  normal: 'Panels that open: accordion, dialog, tabs content.',
  slow: 'The one arrival per page: first paint or a success. Expressive curve only.',
  loop: 'Loading indicators only (Spinner, Skeleton, Progress). Never decoration.',
};
const EASING_USE = {
  standard: 'Default for every control transition.',
  enter: 'Things that appear: a dialog or alert coming in.',
  exit: 'Things that leave: a panel closing.',
  linear: 'Progress and loops, where speed must look constant.',
  expressive: 'Only the single 300ms arrival per page.',
};

const durations = Object.entries(semantic.motion.duration)
  .filter(([k]) => !k.startsWith('$'))
  .map(([name, t]) => ({ name, value: resolve('duration', t.$value), ref: t.$value }))
  .sort((a, b) => parseFloat(a.value) - parseFloat(b.value));
const easings = Object.entries(semantic.motion.easing)
  .filter(([k]) => !k.startsWith('$'))
  .map(([name, t]) => ({ name, value: resolve('easing', t.$value), ref: t.$value }));
const longest = Math.max(...durations.map((d) => parseFloat(d.value)));

// A cubic-bezier drawn as a curve on a 100-unit square, from the token's four numbers.
const curve = ([x1, y1, x2, y2]) =>
  `<svg class="mo-curve" viewBox="-4 -24 108 148" aria-hidden="true" focusable="false"><path class="mo-curve__axis" d="M0 0V100H100"/><path class="mo-curve__line" d="M0 100C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0"/></svg>`;

const playButton = (label) =>
  `<civic-button variant="secondary" size="small" data-motion-play>${label}</civic-button>`;

export const motionPage = layout({
  title: 'Motion',
  description: 'How Civic DS moves: the duration ladder, the easing curves, the motion rules and what happens under reduced motion.',
  active: '/foundations/motion/',
  content: `
${pagehead({
  eyebrow: 'Foundations',
  title: 'Motion',
  lead: 'Motion in Civic DS is reassurance, not decoration. Controls answer in 100 to 150 milliseconds, a page may arrive once, and nothing loops for show.',
})}
<h2 id="mo-rules">Rules</h2>
<ul>
  <li><strong>Controls move in 100–150ms</strong> on the standard curve: <code>--civic-motion-duration-instant</code> or <code>-fast</code> with <code>--civic-motion-easing-standard</code>.</li>
  <li><strong>At most one 300ms arrival per page</strong>, on first paint or on a success: <code>--civic-motion-duration-slow</code> with <code>--civic-motion-easing-expressive</code>.</li>
  <li><strong>Nothing loops</strong>, except a loading indicator while something is loading.</li>
  <li><strong>Animate only <code>transform</code> and <code>opacity</code></strong>, so motion never shifts layout or repaints the page.</li>
  <li><strong>Everything is instant under reduced motion.</strong> State still changes; only the movement goes.</li>
  <li>Prefer in-place feedback to movement: a button that says “Copied”, a field that says “Sending…”, a question that turns into a thank-you.</li>
</ul>

<h2 id="mo-durations">Duration ladder</h2>
<p>Read from <code>spec/tokens/semantic/base.tokens.json</code> when this page was built. Press play to run each step side by side; the bar length is the duration.</p>
<div class="mo-ladder" data-motion-demo>
  <p class="mo-ladder__play">${playButton('Play the ladder')}</p>
  <ul class="mo-rows">
    ${durations
      .map(
        (d) => `<li class="mo-row">
      <span class="mo-row__meta"><strong>${d.name}</strong> <code>--civic-motion-duration-${d.name}</code> <span>${d.value} · <code>${esc(d.ref)}</code></span></span>
      <span class="mo-bar" style="--mo-share: ${(parseFloat(d.value) / longest) * 100}%"></span>
      <span class="mo-track"><span class="mo-run" style="transition-duration: var(--civic-motion-duration-${d.name})"><span class="mo-dot"></span></span></span>
      <span class="mo-row__use">${DURATION_USE[d.name] ?? ''}</span>
    </li>`,
      )
      .join('')}
  </ul>
</div>

<h2 id="mo-curves">Easing curves</h2>
<p>Each curve is drawn from its token's four cubic-bézier numbers. Play runs a dot over the same distance at <code>--civic-motion-duration-normal</code> so the curves can be compared.</p>
<div class="mo-curves" data-motion-demo>
  <p class="mo-ladder__play">${playButton('Play the curves')}</p>
  <ul class="mo-curve-list">
    ${easings
      .map(
        (e) => `<li class="mo-curve-card">
      ${curve(e.value)}
      <span class="mo-curve-card__text"><strong>${e.name}</strong><code>--civic-motion-easing-${e.name}</code><span class="mo-curve-card__value">cubic-bezier(${e.value.join(', ')})</span><span>${EASING_USE[e.name] ?? ''}</span></span>
      <span class="mo-track"><span class="mo-run" style="transition-duration: var(--civic-motion-duration-normal); transition-timing-function: var(--civic-motion-easing-${e.name})"><span class="mo-dot"></span></span></span>
    </li>`,
      )
      .join('')}
  </ul>
</div>

<h2 id="mo-reduced">Reduced motion</h2>
<p>When the operating system asks for less motion (<code>prefers-reduced-motion: reduce</code>), every transition and animation in the components and on this site becomes instant. The arrival on the home page does not play, and the demos above jump straight to their end.</p>
<p class="notice mo-status"><span class="mo-status--reduce">Your system is asking for reduced motion now: the demos on this page are instant.</span><span class="mo-status--full">Your system is not asking for reduced motion now. Turn it on in your accessibility settings to see the demos jump instead of move.</span></p>
<pre><code>@media (prefers-reduced-motion: reduce) {
  .my-arrival { animation: none; }
  .my-control { transition: none; }
}</code></pre>
<p>Components read their durations from component tokens (for example <code>--civic-button-transition-duration</code>), which alias the semantic steps above. A brand can slow or quicken the whole system in <code>brand.config.json</code>; it cannot add new steps.</p>
`,
});

// ---------------------------------------------------------------------------
// Illustration
// ---------------------------------------------------------------------------

const assets = Object.keys(illustrations).sort();
const pictograms = assets.filter((a) => a.startsWith('pictogram/'));
const spots = assets.filter((a) => a.startsWith('spot/'));
const snippet = (asset, size) => `<civic-illustration asset="${asset}"${size ? ` size="${size}"` : ''}></civic-illustration>`;

const galleryItem = (asset, size) => `<li class="il-item il-item--${asset.split('/')[0]}">
  <span class="il-item__art"><civic-illustration asset="${asset}" size="${size}"></civic-illustration></span>
  <span class="il-item__foot"><code title="${asset}">${asset.split('/')[1]}</code><button type="button" class="docs-copy il-copy" data-copy="${esc(snippet(asset))}" aria-label="Copy the ${asset.split('/')[1].replace(/-/g, ' ')} snippet"><span class="docs-copy__idle">Copy</span><span class="docs-copy__done" aria-hidden="true">Copied</span></button></span>
</li>`;

const levels = [
  ['L0', 'Text only', 'n/a', 'Errors inside forms, tables, tiles, frequent states, a server error page.'],
  ['L1', 'Pictogram', '48–96px', 'Service directories, onboarding steps, permission states.'],
  ['L2', 'Spot', '160–240px', 'First use, no results, success or confirmation, a news item without a photo, 404.'],
  ['L3', 'Scene or photo', '16:9', 'Heroes, editorial pages, news headers, the docs home.'],
];
const palette = [
  ['cil-k', 'illustration-ink', 'The one outline colour.'],
  ['cil-s', 'illustration-fill-subtle', 'Granite stones, quiet areas.'],
  ['cil-f', 'illustration-fill-strong', 'One emphasised object (slate).'],
  ['cil-a', 'illustration-accent', 'Heather: success moments only, at most 5% of the area.'],
  ['cil-l', 'illustration-landscape', 'Moss: the horizon and landscape lines only.'],
  ['ground', 'illustration-surface', 'The surface behind the art, set by the container.'],
];

export const illustrationPage = layout({
  title: 'Illustration',
  description: 'The Saint-Oradoux illustration language: expression levels, palette, every pictogram and spot, and how to use them.',
  active: '/foundations/illustration/',
  content: `
${pagehead({
  eyebrow: 'Foundations',
  title: 'Illustration',
  lead: 'Pictograms, spots and scenes drawn from the mark: a moor horizon over dry-stone courses, flat colour, one outline. Art always sits next to words that say the same thing.',
})}
<h2 id="il-levels">Expression levels</h2>
<p>Pick one level per surface, by how serious the moment is. The more serious the moment, the less art.</p>
<div class="table-scroll"><table>
  <caption>Expression levels (SB-0137)</caption>
  <thead><tr><th scope="col">Level</th><th scope="col">What</th><th scope="col">Size</th><th scope="col">Where</th></tr></thead>
  <tbody>${levels.map(([l, what, size, where]) => `<tr><th scope="row">${l}</th><td>${what}</td><td>${size}</td><td>${where}</td></tr>`).join('')}</tbody>
</table></div>

<h2 id="il-pictograms">Pictograms (L1)</h2>
<p>${pictograms.length} pictograms on a 32-unit grid with a 1.5-unit stroke, drawn in <code>currentColor</code>. They are not UI icons: never put one inside a button or link, and never where a 16–24px icon belongs.</p>
<ul class="il-gallery il-gallery--pictograms">${pictograms.map((a) => galleryItem(a, 'small')).join('')}</ul>

<h2 id="il-spots">Spots (L2)</h2>
<p>${spots.length} spots, 240 × 160 units, flat fills from the illustration tokens. Heather appears only in the success spot.</p>
<ul class="il-gallery il-gallery--spots">${spots.map((a) => galleryItem(a, 'small')).join('')}</ul>

<h2 id="il-use">Use</h2>
<p>Pictograms and spots go through <a href="/components/illustration/"><code>civic-illustration</code></a>, which inlines the asset so it follows the tokens in light and dark. Decorative by default; give it a <code>label</code> only when the art says something the text does not.</p>
<pre><code>&lt;civic-empty&gt;
  &lt;civic-empty-header&gt;
    &lt;civic-empty-media&gt;${esc(snippet('spot/no-results', 'small'))}&lt;/civic-empty-media&gt;
    &lt;civic-empty-title&gt;No services match “sheep”&lt;/civic-empty-title&gt;
  &lt;/civic-empty-header&gt;
&lt;/civic-empty&gt;</code></pre>
<p>Scenes (<code>brand/illustration/scenes/</code>: commune-hero, town-hall-square, moorland-path) are used directly as inline SVG, on a container painted with <code>--civic-illustration-surface</code>. The hero on the <a href="/">docs home</a> is the commune-hero scene.</p>

<h2 id="il-language">Language</h2>
<ul>
  <li><strong>Shapes</strong> come from the mark: the horizon curve of the moor and staggered dry-stone courses. Sharp corners, flat fills, no gradients, no soft shadows, no textures.</li>
  <li><strong>One focal object</strong> per spot, in granite with an ink edge. A flat offset tint may stand in for a shadow.</li>
  <li><strong>Nothing that looks clickable</strong>: no drawn buttons, toggles, cursors or fields.</li>
  <li><strong>People</strong> appear only as abstract hands at work. No faces, mascots or characters. No seals, shields or flags.</li>
  <li><strong>Direction:</strong> art that shows direction carries <code>data-flip-rtl</code> and mirrors under <code>dir="rtl"</code>. Nothing in the current set does.</li>
  <li><strong>Budget:</strong> at most 2 KB per pictogram, 8 KB per spot and 24 KB per scene.</li>
</ul>
<h3>Palette</h3>
<p>Artwork never contains a literal colour. A few class names map to the semantic illustration tokens, so one file works in both themes and under any brand.</p>
<ul class="il-palette">${palette
    .map(
      ([cls, token, use]) =>
        `<li><span class="il-swatch" style="background: var(--civic-${token})"></span><span><strong>${cls}</strong> <code>--civic-${token}</code><span>${use}</span></span></li>`,
    )
    .join('')}</ul>
<p>The full specification is <code>brand/illustration/README.md</code>. Artwork is original, under CC BY 4.0.</p>
`,
});

// ---------------------------------------------------------------------------
// Imagery
// ---------------------------------------------------------------------------

// The ledger: one "## n. Title" section per photo with a two-column field table.
const sourcesMd = await readFile(path.join(root, 'evidence', 'brand', 'imagery', 'SOURCES.md'), 'utf8');
const ledger = [...sourcesMd.matchAll(/^## \d+\. (.+)\n([\s\S]*?)(?=\n## |\n---|(?![\s\S]))/gm)].map(([, title, body]) => {
  const fields = Object.fromEntries(
    [...body.matchAll(/^\| ([^|]+?) \| (.+?) \|$/gm)].map(([, k, v]) => [k.trim(), v.trim()]).filter(([k]) => k !== 'Field' && !k.startsWith('-')),
  );
  return { title, ...fields };
});
const md = (v = '') => esc(v).replace(/`([^`]+)`/g, '<code>$1</code>');

const creditOf = (id) => `<p class="im-credit">${PHOTOS[id].credit}</p>`;

export const imageryPage = layout({
  title: 'Imagery',
  description: 'Documentary photography for Civic DS: the granite treatment, the 16:9 and 4:3 crops, the alt text policy and the sources ledger.',
  active: '/foundations/imagery/',
  content: `
${pagehead({
  eyebrow: 'Foundations',
  title: 'Imagery',
  lead: 'Photos show the place: landscape, buildings and hands at work. They are openly licensed, slightly quieted, cropped to two ratios and never carry text.',
})}
<figure class="im-hero">
  ${picture('moorland', { base: BRAND, sizes: '(min-width: 84em) 132ch, 100vw', lazy: false, className: 'im-photo' })}
  <figcaption>The Margeride plateau, the kind of landscape Saint-Oradoux is invented in. ${creditOf('moorland')}</figcaption>
</figure>

<h2 id="im-treatment">Treatment</h2>
<p>One treatment for every photo: about 10% less saturation, so photos sit with the granite palette without looking filtered. It is a token, <code>--civic-imagery-saturation</code>, used inside <code>saturate()</code>. A photo that is already graded can opt out by setting it to 1.</p>
<pre><code>img { filter: saturate(var(--civic-imagery-saturation)); }</code></pre>
<ul>
  <li>No gradients, overlays or duotones, and never text on a photo. Captions and credits sit under it.</li>
  <li>A photo may be cut by the stone-course edge where a colour band meets it, at most once per view.</li>
  <li>Deliver AVIF with a WebP fallback in a <code>&lt;picture&gt;</code>, with explicit <code>width</code> and <code>height</code> and <code>loading="lazy"</code>, except for the hero that is the page's largest content.</li>
</ul>

<h2 id="im-crops">Crops</h2>
<div class="im-crops">
  <figure>
    <div class="im-frame im-frame--wide">${picture('village-street', { base: BRAND, sizes: '(min-width: 64em) 60ch, 100vw', className: 'im-photo' })}</div>
    <figcaption><strong>16:9</strong> for heroes, news headers and wide cards. Shipped at 800 and 1600px. ${creditOf('village-street')}</figcaption>
  </figure>
  <figure>
    <div class="im-frame im-frame--card">${picture('dry-stone-wall', { base: BRAND, sizes: '(min-width: 64em) 40ch, 100vw', className: 'im-photo' })}</div>
    <figcaption><strong>4:3</strong> for cards and editorial pages. Shipped at 800px only: cards never render wider. ${creditOf('dry-stone-wall')}</figcaption>
  </figure>
</div>
<p>In a card, use <a href="/components/card/"><code>civic-card-media</code></a> with <code>ratio="4/3"</code> or <code>"16/9"</code>; when there is no photo, leave it empty and it draws the stone-courses motif instead of a stock placeholder.</p>

<h2 id="im-alt">Alt text</h2>
<ul>
  <li><strong>Describe what the photo shows, in context.</strong> Say what is in the frame and why it is on the page, in one sentence.</li>
  <li><strong>Leave <code>alt=""</code> when the photo is decorative</strong>: a hero backdrop or a card photo next to a headline that already says the same thing.</li>
  <li>Never put the credit, the file name or “image of” in the alt text.</li>
  <li>The credit is visible text under the photo, never a tooltip or a <code>title</code>.</li>
</ul>

<h2 id="im-sources">Sources ledger</h2>
<p>Every photo is openly licensed and recorded in <code>evidence/brand/imagery/SOURCES.md</code>, with its URL, author, licence and suggested alt text. All four are CC0: no credit is legally required, and a courtesy credit is shown anyway.</p>
<div class="table-scroll"><table class="im-ledger">
  <caption>Photos shipped in brand/imagery/</caption>
  <thead><tr><th scope="col">Photo</th><th scope="col">Author</th><th scope="col">Licence</th><th scope="col">Crop</th><th scope="col">Suggested alt text</th></tr></thead>
  <tbody>${ledger
    .map((p) => {
      const source = (p['Source URL'] ?? '').match(/https?:\/\/\S+/)?.[0];
      return `<tr><th scope="row">${source ? `<a href="${esc(source)}">${esc(p.title)}</a>` : esc(p.title)}</th><td>${md(p.Author)}</td><td>${md(p.Licence)}</td><td>${md((p.Crop ?? '').split('.')[0])}</td><td>${md(p['Suggested alt'])}</td></tr>`;
    })
    .join('')}</tbody>
</table></div>
`,
});

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

export const notFoundPage = layout({
  title: 'Page not found',
  description: 'This page of the Civic DS documentation does not exist.',
  active: '',
  feedback: false,
  content: `
<div class="nf">
  <civic-illustration asset="spot/not-found" size="medium"></civic-illustration>
  <div class="nf__text">
    <h1>Page not found</h1>
    <p>If you typed the web address, check it is correct. If you pasted it, check you copied the whole address.</p>
    <p>Pages sometimes move between beta releases. You can search the documentation or start again from the overview.</p>
    <p class="link-row">
      <civic-button href="/">Go to the overview</civic-button>
      <civic-button variant="secondary" data-open-search>Search the docs</civic-button>
    </p>
  </div>
</div>
`,
});

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

export const expressionCss = `
/* Motion page */
.mo-ladder, .mo-curves { margin-block: 0 var(--civic-space-prose-flow); }
.mo-ladder__play { margin: 0 0 var(--civic-space-stack-loose); }
.mo-rows, .mo-curve-list { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; }
.mo-row { display: grid; gap: var(--civic-space-stack-sm); margin: 0; padding-block: var(--civic-space-stack-loose); border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); }
.mo-row__meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--civic-space-stack-sm); }
.mo-row__meta > span { color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.mo-row__use { color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.mo-bar { display: block; inline-size: var(--mo-share); block-size: var(--civic-space-stack-sm); border-radius: var(--civic-radius-small); background: var(--civic-color-primary); }
.mo-track { position: relative; display: block; block-size: var(--civic-size-media-sm); border-radius: var(--civic-radius-pill); background: var(--civic-color-muted); }
/* The runner is the track minus one dot wide, so translating it by 100% of itself ends the dot at the far edge. */
.mo-run { display: block; inline-size: calc(100% - var(--civic-size-media-sm)); block-size: 100%; transition-property: transform; transition-timing-function: var(--civic-motion-easing-standard); }
.mo-dot { display: block; inline-size: var(--civic-size-media-sm); block-size: var(--civic-size-media-sm); border-radius: var(--civic-radius-pill); background: var(--civic-color-primary); }
[data-motion-demo][data-playing] .mo-run { transform: translateX(100%); }
[data-motion-demo][data-playing] .mo-run:dir(rtl) { transform: translateX(-100%); }
.mo-curve-card { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--civic-space-stack-sm) var(--civic-space-stack-loose); align-items: center; margin: 0; padding-block: var(--civic-space-stack-loose); border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); }
.mo-curve-card .mo-track { grid-column: 1 / -1; }
.mo-curve-card__text { display: grid; gap: var(--civic-space-stack-2xs); font-size: var(--civic-font-size-body); }
.mo-curve-card__text code { justify-self: start; }
.mo-curve-card__value { font-family: var(--civic-font-family-code); font-size: var(--civic-font-size-caption); color: var(--civic-color-muted-foreground); }
.mo-curve-card__text > span:last-child { color: var(--civic-color-muted-foreground); }
.mo-curve { inline-size: var(--civic-size-illustration-pictogram-medium); block-size: auto; overflow: visible; }
.mo-curve__axis { fill: none; stroke: var(--civic-color-border); stroke-width: 2; }
.mo-curve__line { fill: none; stroke: var(--civic-color-primary); stroke-width: 4; }
.mo-curve:dir(rtl) { transform: scaleX(-1); }
.mo-status--reduce { display: none; }
@media (prefers-reduced-motion: reduce) {
  .mo-status--reduce { display: inline; }
  .mo-status--full { display: none; }
}

/* Illustration page */
.il-gallery { display: grid; gap: var(--civic-space-stack-md); margin: 0 0 var(--civic-space-prose-flow); padding: 0; list-style: none; }
.il-gallery--pictograms { grid-template-columns: repeat(auto-fill, minmax(min(100%, 22ch), 1fr)); }
.il-gallery--spots { grid-template-columns: repeat(auto-fill, minmax(min(100%, 28ch), 1fr)); }
.il-item { display: grid; margin: 0; overflow: hidden; border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-surface); background: var(--civic-color-card); }
.il-item__art { display: grid; place-items: center; padding: var(--civic-space-inset-md); background: var(--civic-illustration-surface); color: var(--civic-illustration-ink); }
.il-item--spot .il-item__art { padding: var(--civic-space-stack-sm); }
.il-item__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--civic-space-stack-sm); padding: var(--civic-space-stack-sm) var(--civic-space-stack-md); border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); }
.il-item__foot code { padding: 0; background: none; font-size: var(--civic-font-size-caption); overflow-wrap: anywhere; }
.il-copy { position: static; flex: none; }
.il-palette { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 36ch), 1fr)); gap: var(--civic-space-stack-md) var(--civic-space-stack-lg); margin: 0 0 var(--civic-space-stack-loose); padding: 0; list-style: none; }
.il-palette li { display: flex; gap: var(--civic-space-stack-md); align-items: start; margin: 0; font-size: var(--civic-font-size-body); }
.il-palette li > span:last-child { display: grid; gap: var(--civic-space-stack-2xs); }
.il-palette li > span:last-child > span { color: var(--civic-color-muted-foreground); }
.il-palette code { justify-self: start; }
.il-swatch { flex: none; inline-size: var(--civic-size-media-lg); block-size: var(--civic-size-media-lg); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-control); }

/* Imagery page */
.im-photo img { display: block; inline-size: 100%; block-size: auto; filter: saturate(var(--civic-imagery-saturation)); }
.im-hero { margin: 0 0 var(--civic-space-prose-flow); }
.im-hero img { border-radius: var(--civic-radius-surface); }
.im-hero figcaption, .im-crops figcaption { margin-block-start: var(--civic-space-stack-sm); color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.im-credit { margin: var(--civic-space-stack-2xs) 0 0; color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-caption); line-height: var(--civic-font-line-height-caption); }
.im-crops { display: grid; gap: var(--civic-space-stack-loose); align-items: start; margin-block-end: var(--civic-space-stack-loose); }
@media (min-width: 64em) { .im-crops { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); } }
.im-crops figure { margin: 0; }
.im-frame { overflow: hidden; border-radius: var(--civic-radius-surface); background: var(--civic-illustration-surface); }
.im-frame--wide { aspect-ratio: 16 / 9; }
.im-frame--card { aspect-ratio: 4 / 3; }
.im-frame img { block-size: 100%; object-fit: cover; }
.im-ledger td:last-child { min-inline-size: 32ch; }

/* 404 */
.nf { display: flex; flex-wrap: wrap; align-items: center; gap: var(--civic-space-stack-loose) var(--civic-space-prose-heading-3); padding-block: var(--civic-space-prose-heading-3); }
.nf civic-illustration { flex: none; }
.nf__text { flex: 1; min-inline-size: min(100%, 32ch); }
.nf__text h1 { margin-block-end: var(--civic-space-stack-md); }
.nf .link-row { margin-block-end: 0; }

/* Service-pattern previews: the kit's own markup on its band-free canvas. */
.sp-preview { padding: var(--civic-space-inset-surface); }
`;
