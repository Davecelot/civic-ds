import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout, icons, NEW_TAB, NEW_TAB_ATTRS } from '../layout.mjs';
import { loadRegistry, loadPatterns, storybookBase, docsVersion, repoUrl } from '../data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const registry = await loadRegistry();
const patterns = await loadPatterns();
const coursesSvg = await readFile(path.join(root, 'brand', 'stone-courses.svg'), 'utf8');
const wordmarkSvg = await readFile(path.join(root, 'brand', 'saint-oradoux-wordmark.svg'), 'utf8');
// L3 scene, inlined so its classes read the --civic-illustration-* tokens in light and dark.
const heroScene = await readFile(path.join(root, 'brand', 'illustration', 'scenes', 'commune-hero.svg'), 'utf8');

const coursesPath = coursesSvg.match(/<path[^>]*\/>/)?.[0] ?? '';
export const motif = (id, className = 'home-motif') =>
  `<svg class="${className}" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="96" height="48" patternUnits="userSpaceOnUse" fill="none" stroke="currentColor" stroke-width="1">${coursesPath}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;

const swatches = [
  ['band', 'Slate band', 'color.band'],
  ['primary', 'Primary', 'color.primary'],
  ['highlight', 'Heather', 'color.highlight'],
  ['landscape', 'Moss', 'color.landscape'],
  ['muted', 'Granite', 'color.muted'],
];

const principles = [
  ['Task first', 'Navigation and patterns serve what residents come to do, not the organisation chart.'],
  ['Journeys before atoms', 'Components are designed against whole service journeys, including errors, handoffs and recovery.'],
  ['Tokens are the contract', 'A community’s identity lives in its brand layer. Component code never changes for a new place.'],
  ['Accessibility with evidence', 'WCAG 2.2 AA is the target. Every component documents its keyboard behaviour, known limits and tests.'],
  ['Ready for right-to-left', 'Components use logical properties and direction-neutral names, so Arabic and Hebrew pages mirror without forks.'],
  ['Open and licence-clean', 'No government seals, no restricted fonts, no unverified assets. The demonstration brand is invented.'],
];

const sections = [
  ['/getting-started/', 'Getting started', 'Install the tokens and render your first component in plain HTML or any framework.'],
  ['/brand/', 'Brand', 'The Saint-Oradoux mark, motif, colour roles and voice, and how to replace them with yours.'],
  ['/foundations/', 'Foundations', 'Colour, type, spacing, radius and elevation, rendered live from the tokens.'],
  ['/components/', 'Components', 'Every component, with a live example, its props, keyboard behaviour and limits.'],
  ['/patterns/', 'Patterns', `${patterns.length} composed patterns: a whole municipal site, a permit journey, and the other civic journeys.`],
  ['/patterns/service-patterns/', 'Service patterns', 'The archetypes behind the patterns, and what each one covers.'],
  ['/accessibility/', 'Accessibility', 'The WCAG 2.2 AA target, keyboard behaviour and testing evidence.'],
  [repoUrl, 'GitHub repository', 'The public source of the design system. Not published to npm yet: use it from source.'],
];

const index = layout({
  title: 'Overview',
  description:
    'Civic DS is an open-source, jurisdiction-neutral design system for government and municipal websites, built from web components and semantic design tokens.',
  active: '/',
  flush: true,
  content: `
<section class="home-hero civic-stone-edge" aria-labelledby="home-title">
  <div class="home-hero__inner">
    <div class="home-hero__copy">
      <p class="home-hero__eyebrow">Open-source municipal design system</p>
      <h1 id="home-title">Public websites a small commune can run</h1>
      <p class="home-hero__lead">Civic DS is ${registry.length} web components, design tokens and service patterns for government and municipal sites. A brand layer themes them, so a village and a national portal share the same parts.</p>
      <p class="home-hero__actions">
        <civic-button variant="secondary" size="large" href="/getting-started/">Get started</civic-button>
        <a class="home-hero__link" href="/showcase/"${NEW_TAB_ATTRS}>Visit the showcase site${NEW_TAB}</a>
      </p>
    </div>
    <div class="home-hero__art">${heroScene.replace('<svg ', '<svg class="home-scene" ')}</div>
  </div>
</section>

<div class="home-body">
  <section class="home-split" aria-labelledby="home-brand-title">
    <div>
      <h2 id="home-brand-title">Built for one commune, ready for yours</h2>
      <p>Everything on this site wears <strong>Saint-Oradoux</strong>, an invented commune on a granite plateau: slate for trust, heather for the one accent, moss for the landscape, and stone courses for the motif.</p>
      <p>Replace <code>brand.config.json</code> and the <code>brand/</code> folder and every component restyles from the tokens. The demonstration site's copy and names are content you replace too. No component is forked.</p>
      <p class="link-row"><civic-button variant="primary" href="/brand/">See the brand</civic-button><civic-button variant="tertiary" href="/theming/">How theming works</civic-button></p>
    </div>
    <div class="home-specimen" aria-label="Brand specimen">
      <div class="home-specimen__mark">${wordmarkSvg.replace('<svg ', '<svg class="home-specimen__wordmark" ').replaceAll('"t"', '"home-wordmark-title"')}</div>
      <ul class="home-specimen__swatches">
        ${swatches
          .map(([v, name, token]) => `<li><span class="home-swatch home-swatch--${v}"></span><span><strong>${name}</strong><code>${token}</code></span></li>`)
          .join('')}
      </ul>
      <p class="home-specimen__type"><span class="home-specimen__aa" aria-hidden="true">Aa</span><span><strong>IBM Plex Sans</strong> for text, <strong>IBM Plex Mono</strong> for code.</span></p>
    </div>
  </section>

  <section aria-labelledby="home-live-title">
    <h2 id="home-live-title">The components on this page are live</h2>
    <p>They load from the same component bundle the site itself is built on. Tab through the form, flip the switch, open the dialog, or switch the theme in the top bar.</p>
    <div class="home-sampler">
      <civic-card class="home-sampler__card">
        <civic-card-header>
          <civic-card-title>Apply for a building permit</civic-card-title>
          <civic-card-description>Step 2 of 4 · about 10 minutes</civic-card-description>
        </civic-card-header>
        <civic-card-content class="home-sampler__form">
          <civic-stepper label="Application steps" size="small">
            <civic-stepper-step state="completed">Eligibility</civic-stepper-step>
            <civic-stepper-step state="current">Details</civic-stepper-step>
            <civic-stepper-step>Check</civic-stepper-step>
            <civic-stepper-step>Pay</civic-stepper-step>
          </civic-stepper>
          <civic-input label="Plot number" description="On your property tax notice." value="AB 0142"></civic-input>
          <civic-native-select label="Type of project">
            <option>Garden shed</option><option>Extension</option><option>Fence</option>
          </civic-native-select>
        </civic-card-content>
        <civic-card-footer class="home-sampler__actions"><civic-button>Continue</civic-button><civic-button variant="ghost">Save and finish later</civic-button></civic-card-footer>
      </civic-card>
      <div class="home-sampler__side">
        <civic-alert>
          <civic-alert-title>Winter hours</civic-alert-title>
          <civic-alert-description>The counter is closed on Wednesdays until March. Online services stay open.</civic-alert-description>
        </civic-alert>
        <civic-item-group>
          <civic-item variant="tertiary" href="/components/item/">
            <civic-item-content><civic-item-title>Bin and recycling days</civic-item-title><civic-item-description>Collection calendar for each hamlet</civic-item-description></civic-item-content>
            <civic-item-actions><civic-badge variant="tertiary">New</civic-badge></civic-item-actions>
          </civic-item>
        </civic-item-group>
        <p class="meta-row"><civic-badge>Open</civic-badge><civic-badge variant="secondary">Online</civic-badge><civic-badge variant="ghost">No fee</civic-badge></p>
        <div class="home-sampler__try">
          <civic-switch name="sms" label="Text me the day before collection"></civic-switch>
          <civic-dialog>
            <civic-dialog-trigger><civic-button variant="tertiary">Withdraw application</civic-button></civic-dialog-trigger>
            <civic-dialog-content>
              <civic-dialog-header>
                <civic-dialog-title>Withdraw this application?</civic-dialog-title>
                <civic-dialog-description>Your answers will be deleted. You can start a new application at any time.</civic-dialog-description>
              </civic-dialog-header>
              <civic-dialog-footer>
                <civic-dialog-close><civic-button variant="tertiary">Keep application</civic-button></civic-dialog-close>
                <civic-dialog-close><civic-button variant="destructive">Withdraw</civic-button></civic-dialog-close>
              </civic-dialog-footer>
            </civic-dialog-content>
          </civic-dialog>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="home-principles-title">
    <h2 id="home-principles-title">What Civic DS holds to</h2>
    <dl class="home-principles">
      ${principles.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}
    </dl>
  </section>

  <section aria-labelledby="home-explore-title">
    <h2 id="home-explore-title">Where to go next</h2>
    <ul class="home-next">
      ${sections.map(([href, title, text]) => `<li><a href="${href}">${title} ${icons.arrow}</a><span>${text}</span></li>`).join('')}
    </ul>
    <p class="notice"><strong>Unstable source snapshot (<code>${docsVersion}</code>).</strong> This is the first public source release; APIs and token names may change before 1.0 and npm publication is deferred. The library, <a href="${storybookBase}">Storybook</a> and this site are the current outputs.</p>
  </section>
</div>
`,
});

export const homeCss = `
.home-hero {
  position: relative;
  padding: var(--civic-space-inset-spacious) var(--civic-space-inset-surface);
  background: var(--civic-color-band);
  color: var(--civic-color-band-foreground);
}
.home-motif { position: absolute; inset: auto 0 0; inline-size: 100%; block-size: var(--civic-space-inset-spacious); color: var(--civic-color-band-motif); pointer-events: none; }
/* L3 scene on its illustration ground; the stone-course edge closes the band below it (SB-0137). */
.home-hero__art {
  overflow: hidden;
  border-radius: var(--civic-radius-surface);
  background: var(--civic-illustration-surface);
  color: var(--civic-illustration-ink);
  /* The page's one arrival: 300ms, expressive curve, transform and opacity only, on first paint. */
  animation: home-arrive var(--civic-motion-duration-slow) var(--civic-motion-easing-expressive) both;
}
.home-scene { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 16 / 9; }
@keyframes home-arrive {
  from { opacity: 0; transform: translateY(var(--civic-space-stack-md)); }
}
.home-hero__inner {
  position: relative;
  display: grid;
  gap: var(--civic-space-inset-spacious);
  align-items: center;
  /* The welcome page's own frame (--docs-frame-home), minus the hero's inset; its body and footer share it. */
  max-inline-size: calc(var(--docs-frame-home) - 2 * var(--civic-space-inset-surface));
  margin-inline: auto;
}
.home-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--civic-space-stack-sm);
  margin: 0 0 var(--civic-space-stack-loose);
  color: var(--civic-color-band-muted-foreground);
  font-size: var(--civic-font-size-caption);
  letter-spacing: var(--civic-font-letter-spacing-key);
  text-transform: uppercase;
  font-weight: var(--civic-font-weight-label);
}
.home-hero__eyebrow::before {
  content: "";
  inline-size: var(--civic-space-stack-sm);
  block-size: var(--civic-border-width-thick);
  background: var(--civic-color-highlight);
  border-radius: var(--civic-radius-pill);
}
.home-hero h1 { max-inline-size: 16ch; margin: 0; font-size: clamp(var(--civic-font-size-heading-2), 5vw, 3.5rem); line-height: var(--civic-font-line-height-heading-1); }
.home-hero__lead { max-inline-size: 52ch; margin: var(--civic-space-stack-lg) 0 0; color: var(--civic-color-band-muted-foreground); font-size: var(--civic-font-size-lead); line-height: var(--civic-font-line-height-lead); }
.home-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--civic-space-stack-lg); margin: var(--civic-space-prose-heading-3) 0 0; }
.home-hero__link { display: inline-flex; align-items: center; gap: var(--civic-space-stack-sm); color: var(--civic-color-band-foreground); font-weight: var(--civic-font-weight-label); }
.home-hero__link svg { inline-size: var(--civic-size-icon-default); block-size: var(--civic-size-icon-default); }
.home-hero a:focus-visible { outline-color: currentColor; }
@media (min-width: 64em) {
  .home-hero__inner { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
}

.home-body { max-inline-size: var(--docs-frame-home); margin-inline: auto; padding: 0 var(--civic-space-inset-surface) var(--civic-space-inset-spacious); }
.home-body > section { margin-block-start: var(--civic-space-inset-spacious); }
.home-body h2 { margin-block-start: 0; padding-block-start: 0; border: 0; }
.home-split { display: grid; gap: var(--civic-space-prose-heading-3); align-items: center; }
@media (min-width: 64em) { .home-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
.home-specimen { display: grid; gap: var(--civic-space-inset-surface); padding: var(--civic-space-prose-heading-3); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-surface); background: var(--civic-color-card); }
.home-specimen__mark { color: var(--civic-color-primary); }
.home-specimen__wordmark { inline-size: min(100%, 18rem); block-size: auto;
  /* The wordmark is a logo: it never mirrors. Its SVG <text> would otherwise inherit the document's
     direction and bidi-reorder the Latin name under forced RTL (evidence log 2026-12-07). */
  direction: ltr; unicode-bidi: isolate; }
.home-specimen__swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 22ch), 1fr)); gap: var(--civic-space-stack-md); margin: 0; padding: 0; list-style: none; }
.home-specimen__swatches li { display: flex; align-items: center; gap: var(--civic-space-stack-md); margin: 0; font-size: var(--civic-font-size-body); }
.home-specimen__swatches strong, .home-specimen__swatches code { display: block; }
.home-specimen__swatches code { padding: 0; background: none; color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-caption); }
.home-swatch { flex: none; inline-size: var(--civic-size-media-lg); block-size: var(--civic-size-media-lg); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-control); }
.home-swatch--band { background: var(--civic-color-band); }
.home-swatch--primary { background: var(--civic-color-primary); }
.home-swatch--highlight { background: var(--civic-color-highlight); }
.home-swatch--landscape { background: var(--civic-color-landscape); }
.home-swatch--muted { background: var(--civic-color-muted); }
.home-specimen__type { display: flex; align-items: center; gap: var(--civic-space-stack-loose); margin: 0; padding-block-start: var(--civic-space-stack-loose); border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.home-specimen__type strong { color: var(--civic-color-foreground); }
.home-specimen__aa { color: var(--civic-color-foreground); font-size: var(--civic-font-size-heading-1); font-weight: var(--civic-font-weight-heading); line-height: 1; }
.home-sampler {
  display: grid;
  gap: var(--civic-space-inset-surface);
  padding: var(--civic-space-prose-heading-3);
  border: var(--civic-border-width-default) solid var(--civic-color-border);
  border-radius: var(--civic-radius-surface);
  background: var(--civic-color-background);
}
@media (min-width: 64em) { .home-sampler { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); align-items: start; } }
.home-sampler__form { display: grid; gap: var(--civic-space-stack-lg); }
.home-sampler__actions { display: flex; flex-wrap: wrap; gap: var(--civic-space-stack-sm); }
.home-sampler__side { display: grid; gap: var(--civic-space-stack-loose); }
.home-sampler__side .meta-row { margin: 0; }
.home-sampler__try { display: grid; gap: var(--civic-space-stack-loose); justify-items: start; padding-block-start: var(--civic-space-stack-loose); border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); }
.home-principles { display: grid; margin: 0; border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); }
.home-principles > div { display: grid; gap: var(--civic-space-stack-xs) var(--civic-space-prose-heading-3); padding-block: var(--civic-space-stack-loose); border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); }
@media (min-width: 48em) { .home-principles > div { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); } }
.home-principles dt { font-size: var(--civic-font-size-large); font-weight: var(--civic-font-weight-heading); }
.home-principles dd { max-inline-size: 64ch; margin: 0; }
.home-next { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 32ch), 1fr)); gap: var(--civic-space-stack-lg) var(--civic-space-prose-heading-3); margin: 0 0 var(--civic-space-prose-flow); padding: 0; list-style: none; }
.home-next li { display: grid; gap: var(--civic-space-stack-tight); align-content: start; margin: 0; }
.home-next a { display: inline-flex; align-items: center; gap: var(--civic-space-stack-tight); font-size: var(--civic-font-size-large); font-weight: var(--civic-font-weight-label); text-underline-offset: var(--civic-space-text-underline-offset); }
.home-next a svg { inline-size: var(--civic-size-icon-default); block-size: var(--civic-size-icon-default); }
.home-next span { color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
`;

export default index;
