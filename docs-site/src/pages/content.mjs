import { layout, NEW_TAB, NEW_TAB_ATTRS } from '../layout.mjs';
import { storybookBase, docsVersion, repoUrl } from '../data.mjs';

const page = (title, description, active, content) => layout({ title, description, active, content });

const head = (eyebrow, title, lead) => `
<div class="docs-pagehead">
  ${eyebrow ? `<p class="docs-eyebrow">${eyebrow}</p>` : ''}
  <h1>${title}</h1>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</div>`;

const colorRoles = [
  ['background', 'foreground'], ['card', 'card-foreground'], ['muted', 'muted-foreground'], ['primary', 'primary-foreground'],
  ['secondary', 'secondary-foreground'], ['destructive', 'destructive-foreground'], ['band', 'band-foreground'], ['highlight-subtle', 'highlight-subtle-foreground'],
];
const accents = ['highlight', 'landscape', 'ring', 'border', 'input'];
const typeScale = [
  ['heading-1', 'Heading 1', 'Book the village hall'], ['heading-2', 'Heading 2', 'Council meetings'], ['heading-3', 'Heading 3', 'Opening hours'],
  ['heading-4', 'Heading 4', 'What to bring'], ['lead', 'Lead', 'Meetings are public and anyone may attend.'], ['prose', 'Prose', 'The council meets about six times a year.'],
  ['body', 'Body', 'Controls, tables and supporting text.'], ['caption', 'Caption', 'Last updated 5 December 2026'],
];
const spaces = ['stack-tight', 'stack-sm', 'stack-md', 'stack-loose', 'stack-lg', 'prose-heading-3', 'prose-heading-2', 'inset-spacious'];
const radii = ['square', 'small', 'control', 'surface', 'large', 'pill'];
const elevations = ['xs', 'sm', 'md', 'lg'];

const gallery = `
<h2 id="live-tokens">Live tokens</h2>
<p>Everything below is drawn from <code>tokens.css</code> on this page, so it always matches the build. Switch to dark mode with the moon button in the top bar to see the dark set.</p>
<h3>Colour roles</h3>
<ul class="fd-roles">
${colorRoles.map(([bg, fg]) => `<li class="fd-role" style="background:var(--civic-color-${bg});color:var(--civic-color-${fg})"><span class="fd-role__name">${bg}</span><code>--civic-color-${bg}</code><span class="fd-role__sample">Aa · on ${fg}</span></li>`).join('')}
</ul>
<ul class="fd-chips">
${accents.map((name) => `<li><span class="fd-chip" style="background:var(--civic-color-${name})"></span><code>--civic-color-${name}</code></li>`).join('')}
</ul>
<h3>Type scale</h3>
<div class="fd-type">
${typeScale.map(([token, label, sample]) => `<div class="fd-type__row"><span class="fd-type__meta"><strong>${label}</strong><code>--civic-font-size-${token}</code></span><span class="fd-type__sample" style="font-size:var(--civic-font-size-${token});line-height:var(--civic-font-line-height-${token === 'prose' ? 'body' : token === 'body' ? 'control' : token});font-weight:${token.startsWith('heading') ? 'var(--civic-font-weight-heading)' : 'inherit'}">${sample}</span></div>`).join('')}
</div>
<h3>Spacing</h3>
<div class="fd-space">
${spaces.map((t) => `<div class="fd-space__row"><code>--civic-space-${t}</code><span class="fd-space__bar" style="inline-size:var(--civic-space-${t})"></span></div>`).join('')}
</div>
<h3>Radius and elevation</h3>
<ul class="fd-boxes">
${radii.map((t) => `<li><span class="fd-box" style="border-radius:var(--civic-radius-${t})"></span><code>radius-${t}</code></li>`).join('')}
${elevations.map((t) => `<li><span class="fd-box fd-box--raised" style="box-shadow:var(--civic-elevation-${t})"></span><code>elevation-${t}</code></li>`).join('')}
</ul>
`;

export const foundationsCss = `
.fd-roles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 26ch), 1fr)); gap: var(--civic-space-stack-md); margin: 0 0 var(--civic-space-stack-loose); padding: 0; list-style: none; }
.fd-role { display: grid; gap: var(--civic-space-stack-tight); margin: 0; padding: var(--civic-space-inset-md); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-surface); }
.fd-role__name { font-weight: var(--civic-font-weight-heading); }
.fd-role code { padding: 0; background: none; color: inherit; font-size: var(--civic-font-size-caption); }
.fd-role__sample { font-size: var(--civic-font-size-body); }
.fd-chips { display: flex; flex-wrap: wrap; gap: var(--civic-space-stack-md) var(--civic-space-stack-lg); padding: 0; list-style: none; }
.fd-chips li { display: flex; align-items: center; gap: var(--civic-space-stack-sm); margin: 0; }
.fd-chip { inline-size: var(--civic-size-media-default); block-size: var(--civic-size-media-default); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-control); }
.fd-type { display: grid; margin-block-end: var(--civic-space-stack-loose); }
.fd-type__row { display: grid; gap: var(--civic-space-stack-sm); align-items: baseline; padding-block: var(--civic-space-stack-md); border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); }
@media (min-width: 48em) { .fd-type__row { grid-template-columns: 22ch minmax(0, 1fr); } }
.fd-type__meta { display: grid; font-size: var(--civic-font-size-body); }
.fd-type__meta code { padding: 0; background: none; color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-caption); }
.fd-space { display: grid; gap: var(--civic-space-stack-sm); margin-block-end: var(--civic-space-stack-loose); }
.fd-space__row { display: grid; grid-template-columns: 28ch minmax(0, 1fr); align-items: center; gap: var(--civic-space-stack-md); }
.fd-space__bar { block-size: var(--civic-space-stack-md); border-radius: var(--civic-radius-small); background: var(--civic-color-primary); }
.fd-boxes { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16ch), 1fr)); gap: var(--civic-space-stack-lg); padding: 0; list-style: none; }
.fd-boxes li { display: grid; gap: var(--civic-space-stack-sm); justify-items: start; margin: 0; }
.fd-box { inline-size: 5rem; block-size: 4rem; border: var(--civic-border-width-thick) solid var(--civic-color-primary); background: var(--civic-color-muted); }
.fd-box--raised { border: 0; border-radius: var(--civic-radius-surface); background: var(--civic-color-card); }
`;


export const gettingStarted = page(
  'Getting started',
  'How to install Civic DS and start using its components and tokens.',
  '/getting-started/',
  `
${head('Getting started', 'Getting started', 'Install the tokens, use a component, and see it live.')}

<p class="notice"><strong>Beta / pre-1.0 (<code>${docsVersion}</code>).</strong> Install the library from npm as <code>@usesketchbook/civic-ds</code>; clone the repository to develop or rebuild the system. APIs and token names may change before 1.0.</p>
<p>Civic DS is a library of Lit-based web components plus a semantic CSS token layer. You can use the components directly in any framework or plain HTML.</p>
<h2>Use the tokens</h2>
<pre><code>import '@usesketchbook/civic-ds/tokens.css';
import '@usesketchbook/civic-ds/fonts.css';</code></pre>
<h2>Use a component</h2>
<pre><code>import '@usesketchbook/civic-ds/components/button';

&lt;civic-button&gt;Continue&lt;/civic-button&gt;</code></pre>
<h2>See it live</h2>
<p>The hosted Storybook lives at <a href="/storybook/"${NEW_TAB_ATTRS}>/storybook/${NEW_TAB}</a> next to this site. For local development, run <code>npm run storybook</code> and point the docs at it with <code>STORYBOOK_URL=http://localhost:6006/ npm run docs:dev</code>, or browse live examples, keyboard behavior, and accessibility notes for every component there. See the <a href="/components/">component index</a> for the full list.</p>
`,
);

export const foundations = page(
  'Foundations',
  'Civic DS foundations: color, typography, spacing, density, radius, elevation, and the token layers behind them.',
  '/foundations/',
  `
${head('Foundations', 'Foundations', 'Colour, type, spacing, density, radius and elevation, rendered live from the tokens.')}

<p class="notice"><strong>Generated from the live sources of truth:</strong> <code>brand.config.json</code>, <code>spec/tokens</code>, and the Foundations stories in the <a href="${storybookBase}">Storybook</a>. Component lifecycle statuses come from <code>spec/registry.json</code>; the package is pre-1.0, so <code>stable</code> is not yet a 1.0 compatibility guarantee.</p>

<p>Civic DS foundations are expressed as <strong>design tokens</strong>: small named values (a color, a size, a font stack) defined in <code>spec/tokens</code>, compiled into CSS custom properties prefixed <code>--civic-</code>, and shipped as <code>@usesketchbook/civic-ds/tokens.css</code>. Components reference tokens — never raw values — so changing a token changes the components that use it, with no fork of component code.</p>

${gallery}

<h2>Color</h2>
<p>Color is built in two steps, driven by <code>brand.config.json</code>:</p>
<ol>
  <li><strong>Primitive palettes:</strong> an <code>oklch</code> ramp generates steps 50–950 for the neutral, brand, and accent families (for example <code>--civic-color-brand-600: #43566b</code>). Primitives are raw material: components never use them directly.</li>
  <li><strong>Semantic roles:</strong> the semantic layer maps ramps to meaning: <code>--civic-color-background</code>, <code>--civic-color-foreground</code>, <code>--civic-color-primary</code>, <code>--civic-color-secondary</code>, <code>--civic-color-muted</code>, <code>--civic-color-accent</code>, <code>--civic-color-destructive</code>, <code>--civic-color-success</code>, <code>--civic-color-warning</code>, <code>--civic-color-info</code>, <code>--civic-color-border</code>, <code>--civic-color-input</code>, <code>--civic-color-ring</code>, and sidebar roles, each with a paired <code>*-foreground</code>. Components consume only these roles.</li>
</ol>
<p>Light and dark modes are separate semantic sets (<code>semantic/light.tokens.json</code>, <code>semantic/dark.tokens.json</code>) exposed under <code>[data-theme="dark"]</code> and, by default, a <code>prefers-color-scheme</code> query. Semantic pairs are checked against <strong>WCAG 2.1 AA</strong> (with APCA recorded) in <code>spec/tokens/contrast.json</code>; deviations from stock defaults exist precisely where a default pair would have failed contrast, such as form borders and the focus ring.</p>
<dl>
  <dt><code>--civic-color-primary</code></dt><dd>Brand identity color for primary actions and emphasis.</dd>
  <dt><code>--civic-color-destructive</code> / <code>-success</code> / <code>-warning</code> / <code>-info</code></dt><dd>State colors with paired foregrounds; never the only signal (components pair color with icons and text).</dd>
  <dt><code>--civic-color-ring</code></dt><dd>Focus indicator color, kept at ≥3:1 against the background.</dd>
</dl>

<h2>Typography</h2>
<p>The type system is a scale of sizes, weights, letter spacing, and line heights generated from <code>brand.config.json</code> and exposed as tokens such as <code>--civic-font-size-base: 16px</code> and <code>--civic-font-weight-semibold: 600</code>.</p>
<p><strong>Demo font choice:</strong> this repository ships <strong>IBM Plex Sans</strong> for text and <strong>IBM Plex Mono</strong> for code, loaded per the configuration in <code>brand.config.json</code> (<code>typography.source</code>) with a system-ui fallback chain (<code>--civic-font-family-sans</code>). This is a <em>demonstration brand</em> choice, not a library requirement: the core contains no restricted or proprietary fonts, and adopters point the font tokens at whatever fonts their organization licenses. This documentation site uses the same fonts and tokens as the library (SB-0131). The fonts are currently loaded from Google Fonts; self-hosting them is the recommended follow-up so a civic site makes no third-party requests.</p>
<table>
  <caption>Selected type scale tokens (current demo brand)</caption>
  <thead><tr><th scope="col">Token</th><th scope="col">Value</th></tr></thead>
  <tbody>
    <tr><td><code>--civic-font-size-xs</code> … <code>-4xl</code></td><td>12, 14, 16, 18, 20, 24, 30, 36 px (base 16 px, Tailwind scale)</td></tr>
    <tr><td><code>--civic-font-weight-*</code></td><td>regular 400, medium 500, semibold 600, bold 700</td></tr>
    <tr><td><code>--civic-font-line-height-base</code></td><td>1.5</td></tr>
  </tbody>
</table>

<h2>Spacing, density, radius, and elevation</h2>
<h3>Spacing</h3>
<p>A 4&nbsp;px base scale (<code>--civic-space-1</code> = 4&nbsp;px through <code>--civic-space-16</code> = 64&nbsp;px, plus half steps) with named steps. Components use spacing tokens for padding, gaps, and margins so rhythm is consistent and adjustable.</p>
<h3>Density</h3>
<p>Density sets how much room interactive elements take: the heights of buttons, inputs and selects, and the sizes of fixed parts such as switches and avatars. The foundation is a plain size scale; the semantic layer picks a step for each control size, and the density setting (<code>brand.config.json</code>: <code>"density": "comfortable"</code> in the demo brand) moves those picks together. Compact layouts fit more on screen while pointer targets stay at least 24&nbsp;px. Try the Foundations → Density story in the <a href="${storybookBase}">Storybook</a> to compare densities side by side.</p>
<h3>Radius</h3>
<p>Radius tokens (<code>--civic-radius-xs</code> through <code>--civic-radius-full</code>) plus role aliases (<code>--civic-radius-control</code> for inputs and buttons, <code>--civic-radius-surface</code> for cards) let a brand go from square to rounded purely by changing the config (<code>"radius": { "style": "sharp", "base": 6 }</code> in the demo brand yields a sharp, low-radius system).</p>
<h3>Elevation</h3>
<p>Elevation is expressed as shadow tokens (<code>--civic-shadow-xs</code> through <code>--civic-shadow-lg</code>) plus a <code>z</code>-index scale. Shadows are soft, small, and mode-aware; they are decorative, so in forced-colors or high-contrast contexts boundaries do not depend on them.</p>

<h2>Token layers, and why components never hard-code values</h2>
<p>Tokens are layered so each layer has one job:</p>
<table>
  <caption>Token layers</caption>
  <thead><tr><th scope="col">Layer</th><th scope="col">Where</th><th scope="col">Job</th></tr></thead>
  <tbody>
    <tr><td>Primitive</td><td><code>foundation/*.tokens.json</code></td><td>Raw scales: color ramps, sizes, radii, shadows, motion, opacity. Nothing here references meaning.</td></tr>
    <tr><td>Semantic</td><td><code>semantic/*.tokens.json</code></td><td>Roles with meaning (surface, text, primary, danger…) that reference primitives, per mode. This is the layer adopters override.</td></tr>
    <tr><td>Component</td><td><code>generated/tokens/component.tokens.json</code></td><td>Per-component picks (e.g. <code>--civic-radius-control</code>) referencing semantic tokens, so a semantic change propagates.</td></tr>
  </tbody>
</table>
<p>Because every component reads its values from CSS custom properties, the component code has no opinions about color or spacing. A value change is a data change in one place, verified by contrast checks, and every component picks it up on the next build. Hard-coded values would make theming impossible and audits meaningless.</p>

<h2>Override foundations with tokens, not forks</h2>
<p>Adopting Civic DS means configuring identity, not forking components:</p>
<ol>
  <li>Copy <code>brand.config.json</code> and set your brand's color, typography, spacing base, radius, and density. The generator (<code>npm run sketchbook -- generate</code>) rebuilds <code>generated/css/tokens.css</code>, <code>fonts.css</code>, and <code>brands.css</code> from it.</li>
  <li>For hand-picked values that must survive regeneration, record them in <code>spec/tokens/overrides.json</code>. The generator preserves them.</li>
  <li>Multiple brands can live side by side: each <code>brands/&lt;name&gt;.brand.json</code> is compiled into <code>brands.css</code> scoped under <code>[data-brand="&lt;name&gt;"]</code>, so one deployment can serve several jurisdictions.</li>
</ol>
<p>See the <a href="/theming/">Theming</a> page for the adopter workflow, and <a href="/getting-started/">Getting started</a> for how to consume <code>@usesketchbook/civic-ds/tokens.css</code> and <code>@usesketchbook/civic-ds/fonts.css</code>.</p>

<h2>Read the sources</h2>
<ul>
  <li>Brand configuration: <code>brand.config.json</code> (schema in <code>spec/schemas/brand-config.schema.json</code>).</li>
  <li>Token sources of truth: <code>spec/tokens/foundation/</code>, <code>spec/tokens/semantic/</code>, and <code>spec/tokens/contrast.json</code>.</li>
  <li>Generated CSS: <code>generated/css/tokens.css</code>, <code>generated/css/fonts.css</code>, <code>generated/css/brands.css</code> (generated; do not edit).</li>
  <li>Live token galleries: the Foundations stories in the <a href="${storybookBase}">Storybook</a> (Color, Typography, Spacing, Density, Radius, Elevation, Motion, and more).</li>
</ul>
`,
);

export const accessibility = page(
  'Accessibility',
  'Civic DS accessibility target, what components document, the testing model, known limits, and how to test.',
  '/accessibility/',
  `
${head('Guidance', 'Accessibility', 'Civic DS is built for civic services, where users cannot opt out. Accessibility is therefore a system property, checked at every layer: foundations, components, patterns, templates, Storybook, and this documentation.')}

<h2>Target: WCAG 2.2 AA</h2>
<p>The universal normative target is <strong>WCAG 2.2 AA</strong>. Key commitments that follow from it:</p>
<ul>
  <li><strong>Native first.</strong> Native HTML behavior and semantics take precedence over ARIA; ARIA is used only where platform behavior is insufficient. Buttons are buttons, links are links, labels are visible and programmatically associated.</li>
  <li><strong>Keyboard and focus.</strong> Every interactive component is operable by keyboard with a visible <code>:focus-visible</code> ring (3px, ≥3:1 contrast). Composite widgets (tabs, accordion, radio group, dialog) have explicit keyboard contracts, not implied ones.</li>
  <li><strong>Target size.</strong> Pointer targets stay at least 24×24px in every size, the WCAG 2.5.8 minimum.</li>
  <li><strong>Contrast.</strong> Text, non-text UI, focus indicators, and icon meaning are verified against token pairs in <code>spec/tokens/contrast.json</code> for every component, in light and dark modes.</li>
  <li><strong>Reflow, zoom, and spacing.</strong> No loss of content or function at 320px width, 400% zoom, or 200% text resizing; text-spacing tolerance is preserved because layout reads from tokens.</li>
  <li><strong>Environment respect.</strong> Motion honors <code>prefers-reduced-motion</code>; forced-colors/Windows High Contrast modes do not rely on shadows alone; no orientation lock.</li>
  <li><strong>Errors and high-stakes flows.</strong> Errors are identified in text with programmatic association and focus recovery; consequential submissions support review before confirm. No paste blocking, no CAPTCHA-style puzzles.</li>
</ul>
<p>Jurisdiction-specific legal mappings (how WCAG AA maps to a country's procurement or equality rules) live in adopter documentation, never in component code. The components stay jurisdiction-neutral.</p>

<h2>What each component documents</h2>
<p>Every component has a machine-readable contract (<code>spec/components/&lt;name&gt;/contract.json</code>) rendered into its Storybook docs page. The accessibility section records, in a fixed shape:</p>
<table>
  <caption>Fields in a component's accessibility contract</caption>
  <thead><tr><th scope="col">Field</th><th scope="col">What it tells you</th></tr></thead>
  <tbody>
    <tr><td><code>keyboard</code></td><td>Every key that does something, per state.</td></tr>
    <tr><td><code>role</code> / <code>accessibleNameSource</code></td><td>Where the accessible name comes from (slot text, <code>aria-label</code>, labelled-by) and what is <em>not</em> forwarded across the shadow root.</td></tr>
    <tr><td><code>aria</code></td><td>State wiring: busy/disabled handling, what is <code>aria-hidden</code>, announcements.</td></tr>
    <tr><td><code>targetSize</code></td><td>Guaranteed minimum hit area per size.</td></tr>
    <tr><td><code>focusRingVisible</code></td><td>When the focus ring shows and from which token.</td></tr>
    <tr><td><code>contrast</code></td><td>The token pairs checked, by kind (text / UI).</td></tr>
    <tr><td><code>wcag</code></td><td>The success criteria the component claims.</td></tr>
  </tbody>
</table>
<p>Patterns document the same things at the page level (landmark order, per-field labelling, error-summary behavior, reflow). See the <a href="/patterns/">Patterns</a> pages.</p>

<h2>How it is tested</h2>
<p>Automated checks are necessary but not sufficient. The system uses both, per component:</p>
<table>
  <caption>Testing layers</caption>
  <thead><tr><th scope="col">Layer</th><th scope="col">Method</th></tr></thead>
  <tbody>
    <tr><td>Automated</td><td>axe-core runs in the component test suites and in Storybook (the <code>a11y</code> addon is set to <code>test: "error"</code>, so violations fail the story).</td></tr>
    <tr><td>Keyboard</td><td>Manual keyboard-only pass per component and template, against the contract's keyboard table.</td></tr>
    <tr><td>Screen readers</td><td>A rotating matrix over time: NVDA/Firefox, JAWS/Chrome, VoiceOver on macOS and iOS, TalkBack/Chrome on Android.</td></tr>
    <tr><td>Zoom and reflow</td><td>200% and 400% zoom, narrow-width reflow, text spacing, orientation.</td></tr>
    <tr><td>Environment</td><td>Forced-colors and reduced-motion emulation.</td></tr>
    <tr><td>Locale</td><td>RTL mirroring and long-string checks (see <a href="/localization/">Localization &amp; RTL</a>).</td></tr>
  </tbody>
</table>
<p>Audit records say what was checked, with which tools, and what remains open. They are kept in <code>docs/a11y-audits/</code> in the repository, one file per component and date.</p>

<h2>Known limitations</h2>
<p>Limitations are documented where adopters will meet them: in the component's contract and Storybook notes, and in audit records. Examples currently on record:</p>
<ul>
  <li><strong>Dialog title as accessible name:</strong> the dialog copies its title text into the accessible name at render time. Renaming the title afterwards is not followed live in every browser (in Chromium, element references make it live; the difference is documented as known drift).</li>
  <li><strong>Screen-reader output for element-reference names</strong> in the dialog still needs a dedicated manual pass (VoiceOver, NVDA), tracked in the audit record.</li>
</ul>
<p>Every release regenerates the accessibility statement and evidence pack, and publishes open issues and deprecation notices with it. Check the audit record for a component before relying on an edge case.</p>

<h2>Testing your own pages</h2>
<p>Adopters should repeat the same layers on composed pages, not just components:</p>
<ol>
  <li>Run automated audits (axe or an equivalent) on every template and route.</li>
  <li>Do a keyboard-only pass of each task flow, tab by tab, including dialogs and error states.</li>
  <li>Listen to the flow with at least one screen reader per platform you support.</li>
  <li>Check zoom (200% / 400%), narrow-width reflow, and text spacing.</li>
  <li>Check forced-colors and reduced-motion emulation.</li>
  <li>Compose with visible labels and distinct accessible names; never hide the only label.</li>
</ol>

<h2>What this system does and does not promise</h2>
<p><strong>Using Civic DS supports accessibility; it does not automatically make a product compliant.</strong> Components ship with verified keyboard contracts, contrast-checked tokens, and documented limits, but conformance is a property of the whole rendered page: the content you supply, the languages you support, the flows you compose, and the assistive technology mix your users bring. Use this system as the floor, test your instances, publish your own accessibility statement with a feedback route, and record jurisdiction mappings in your documentation.</p>

<p>Browse the <a href="${storybookBase}">Storybook</a> for per-component accessibility notes, or the <a href="/components/">component index</a> for status.</p>
`,
);

export const localization = page(
  'Localization and RTL',
  'Civic DS localization and internationalization: logical CSS, RTL, locale formats, translation pipeline, and testing.',
  '/localization/',
  `
${head('Guidance', 'Localization &amp; RTL', 'Civic DS components carry adopter-provided text, so localization is a shared job: the system provides direction-neutral structure and locale-safe patterns; adopters supply translated content and locale data. This page explains both halves.')}

<h2>Logical CSS properties and direction-neutral naming</h2>
<ul>
  <li>All component styles use <strong>CSS logical properties</strong> (<code>padding-inline-start</code>, <code>margin-block-end</code>, <code>inset-inline-start</code>) and <code>:dir()</code> where direction matters, with no hard-coded <code>left</code>/<code>right</code> meaning anywhere in the system.</li>
  <li>Token and component naming is direction-agnostic: there is no <code>left</code>/<code>right</code> in any public API or token name to translate or mirror.</li>
  <li>Components take text direction from the document or the nearest <code>dir</code> attribute. The same build serves LTR and RTL; there are no separate RTL artifacts.</li>
  <li>Direction-dependent behavior follows the platform: for example, tabs and pagination arrow-key navigation reverses under <code>dir="rtl"</code>, reading from <code>getComputedStyle(...).direction</code>.</li>
</ul>
<p>For a region whose language reads right-to-left inside a left-to-right page (or the reverse), wrap it in <code>&lt;civic-direction dir="rtl"&gt;</code>. Do <em>not</em> mirror layouts with transforms: text, focus order, and logical properties would stay in the old direction.</p>

<h2>RTL mirroring, icons, and long strings</h2>
<ul>
  <li><strong>Mirroring:</strong> under <code>dir="rtl"</code>, inline layout, borders, and progress direction mirror automatically via logical properties. Components must pass mirrored RTL testing before release (quality gate 6).</li>
  <li><strong>Icons:</strong> icons are evaluated for directional meaning, never mechanically mirrored. A "next" arrow mirrors; a play icon, a clock, or a logo usually does not. Icon semantics are paired with text so meaning survives mirroring decisions.</li>
  <li><strong>Long strings:</strong> components must handle long translations (German-style compounds, or scripts that expand 50–100%) without fixed widths, truncation, or overflow. Nothing in the system assumes the English length of a label; layouts wrap or grow.</li>
  <li><strong>Mixed direction:</strong> bidi handling of embedded numbers, Latin brand names, or code inside RTL text is the platform's; set <code>lang</code>/<code>dir</code> on the fragment rather than restyling.</li>
</ul>

<h2>Locale-aware content</h2>
<p>Dates, numbers, currency, names, addresses, and phone formats are <strong>adopter-supplied and locale-aware:</strong> the components format nothing themselves and make no assumptions:</p>
<table>
  <caption>Who owns what</caption>
  <thead><tr><th scope="col">Content</th><th scope="col">Rule</th></tr></thead>
  <tbody>
    <tr><td>Dates</td><td>Format with <code>Intl.DateTimeFormat</code> (or your framework's locale tooling). Date <em>input</em> uses structured, locale-appropriate fields (day/month/selectors), never free-text parsing that assumes an order.</td></tr>
    <tr><td>Numbers and currency</td><td><code>Intl.NumberFormat</code> with the display currency; currency is a display concern, the value stays a number.</td></tr>
    <tr><td>Names and addresses</td><td>Do not assume a fixed field order or a single "last name". Address forms vary per country: model the fields per locale, not globally.</td></tr>
    <tr><td><code>lang</code></td><td>Set <code>lang</code> on the page, and on fragments whose language differs from the page (quotes, terms, foreign-language content). Screen readers switch voice on it; WCAG 3.1.1/3.1.2.</td></tr>
  </tbody>
</table>

<h2>The translation pipeline covers invisible text too</h2>
<p>Accessible names, error messages, hints, and hidden labels go through the <strong>same translation pipeline as visible text</strong>. If they are hand-edited or hardcoded outside it, they drift and break:</p>
<ul>
  <li><strong>Accessible names</strong> (icon-button labels, "Change row 3" style actions, landmark labels). Translate them, or screen-reader users get the source language while everyone else gets the target language.</li>
  <li><strong>Errors and validation:</strong> translated with the same terminology as the visible flow, including the error summary text that links back to fields.</li>
  <li><strong>Hidden labels and description text:</strong> visually-hidden guidance must still be translated and reviewed, or it ships stale.</li>
  <li><strong>Plurals and grammatical gender:</strong> use your pipeline's plural/message formats rather than concatenating translated words; word order differs per language.</li>
</ul>

<h2>Language tiers and missing translations</h2>
<p>Civic DS itself ships no strings, so the tier model is one adopters apply to their own content. A workable pattern:</p>
<table>
  <caption>Suggested language tiers</caption>
  <thead><tr><th scope="col">Tier</th><th scope="col">Meaning</th><th scope="col">Expectation</th></tr></thead>
  <tbody>
    <tr><td>Tier 1</td><td>Fully supported languages</td><td>Human-translated and reviewed, RTL/format testing done, listed in the product's language support statement.</td></tr>
    <tr><td>Tier 2</td><td>Machine-assisted</td><td>Translation available, human review pending; availability communicated to users.</td></tr>
    <tr><td>Tier 3</td><td>Untranslated</td><td>The fallback language is shown, clearly labelled, never a silent gap.</td></tr>
  </tbody>
</table>
<p><strong>Fallback rule:</strong> a missing translation must never produce blank or bracketed production text (no <code>[missing: de.welcome]</code>). Show the fallback language's string and communicate availability clearly — for example a notice that this content is available in another language. Blank output is both a usability and an accessibility failure: a screen reader announces nothing, and a required field with no label is unusable.</p>

<h2>Testing RTL and long content in Storybook</h2>
<p>Per-component and per-template checks to run before release (and periodically after):</p>
<ol>
  <li><strong>Direction:</strong> set <code>&lt;html lang="ar" dir="rtl"&gt;</code> and review every component, or wrap a mixed-direction region in <code>&lt;civic-direction dir="rtl"&gt;</code>. The Direction story in the <a href="${storybookBase}">Storybook</a> shows the pattern with real components (tabs, pagination) whose arrow keys reverse.</li>
  <li><strong>Mirror check:</strong> layout, spacing, borders, chevrons, and progress flow mirror; icons that shouldn't mirror don't; focus order follows the reading order.</li>
  <li><strong>Long strings:</strong> test with the longest realistic translations (German compounds, or Arabic term expansion) in buttons, labels, table cells, alerts, and error summaries, with no clipping, overflow, or layout shift that hides content.</li>
  <li><strong>Language change:</strong> switch language at runtime and confirm that visible text, accessible names, errors, and the <code>lang</code> attribute all update together.</li>
  <li><strong>Formats:</strong> spot-check dates, numbers, currency, and address fields in your target locales.</li>
</ol>
<p>RTL, long-string, and language-change checks are part of each component's release quality gate, alongside the <a href="/accessibility/">accessibility</a> checks.</p>
`,
);

export const theming = page(
  'Theming',
  'How jurisdictions theme Civic DS through tokens, fonts, and icons.',
  '/theming/',
  `
${head('Guidance', 'Theming', 'How jurisdictions theme Civic DS through tokens, fonts, and icons.')}

<p class="notice">Beta / pre-1.0. Theming architecture is implemented through the token layer; adopters own their token and brand configuration rather than installing a bundled theme.</p>
<p>A jurisdiction adopts Civic DS <strong>by changing tokens, fonts, icons and content, not by forking components</strong>.</p>
<ul>
  <li><strong>Tokens:</strong> override the semantic token layer (color, radius, density, typography) in your own brand config.</li>
  <li><strong>Fonts:</strong> point the font tokens at licensed fonts your organization provides; the core contains no restricted fonts. The demonstration brand uses IBM Plex (SIL Open Font License).</li>
  <li><strong>Brand expression:</strong> replace the <code>brand/</code> folder (mark, motif, imagery and voice). See <a href="/brand/">Brand</a>.</li>
  <li><strong>Icons:</strong> swap the icon set through configuration; the core does not bundle government marks or unverified assets.</li>
</ul>
<p>The design intent: a small city and a national portal run the same components with their own token layers. The <a href="/showcase/"${NEW_TAB_ATTRS}>Saint-Oradoux showcase${NEW_TAB}</a> is the worked example: a whole municipal site whose identity comes only from <code>brand.config.json</code>, a handful of brand-expression tokens and the <code>brand/</code> folder.</p>
`,
);

export const releases = page(
  'Releases',
  'Civic DS release status, versioning, and changelog.',
  '/releases/',
  `
${head('Project', 'Releases', 'Release status, versioning, and changelog.')}

<p class="notice"><strong>Beta / pre-1.0.</strong> The current release is the npm package, the coded library, Storybook, and this documentation site. Design-file realization is out of scope (SB-0143).</p>
<p>The package is published as <code>@usesketchbook/civic-ds@${docsVersion}</code>: a public, beta-phase pre-1.0 release through the existing Sketchbook scope. APIs, tokens and components may change before 1.0; adopters install from npm, while development continues from the repository. The public repository lives at <a href="${repoUrl}">github.com/Davecelot/civic-ds</a>, documentation and Storybook are hosted together (<a href="/storybook/"${NEW_TAB_ATTRS}>/storybook/${NEW_TAB}</a>), and the changelog is maintained in <code>CHANGELOG.md</code> in the repository.</p>
<ul>
  <li><strong>Today:</strong> 44 registry entries, contract-first specs, behavior and accessibility tests, Saint-Oradoux foundations, the Permit Journey, Municipal site and Report a problem patterns, the Error Summary, Date Input and File Upload form primitives, the Saint-Oradoux brand expression layer, Storybook, this site, and the first public npm package.</li>
  <li><strong>Before 1.0:</strong> release-level verification and review, promotion of the remaining beta and draft components through the Sketchbook stable gate, and any additional civic patterns the roadmap requires.</li>
</ul>
<p>38 components are <code>stable</code>: each passed the Sketchbook stable gate on code evidence, audits and a human-approved contract (SB-0143). Stepper and Summary List are <code>beta</code>; Date Input, Error Summary, File Upload and Illustration are <code>draft</code>. A <code>stable</code> status means the component's API and evidence are settled, not that the pre-1.0 package carries a 1.0 compatibility guarantee.</p>
`,
);

export const governance = page(
  'Governance',
  'How Civic DS is governed and how to contribute.',
  '/governance/',
  `
${head('Project', 'Governance', 'How Civic DS is governed and how to contribute.')}

<p class="notice">The repository's governance policy lives in <code>GOVERNANCE.md</code>. This page summarizes it from the same source of truth.</p>
<p>Civic DS is open source and jurisdiction-neutral. Contributions follow the repository's <code>CONTRIBUTING.md</code>; security reports follow <code>SECURITY.md</code>.</p>
<ul>
  <li><strong>Decisions:</strong> component additions and API changes are recorded in <code>spec/decisions</code> with their rationale.</li>
  <li><strong>Lifecycle:</strong> components move through <code>draft</code>, <code>beta</code> and <code>stable</code>; each change goes through the Sketchbook lifecycle gate with an accepted decision and recorded evidence.</li>
  <li><strong>Checks:</strong> registry statuses are validated against automated gates before merge.</li>
  <li><strong>Evidence:</strong> product evidence stays portable; process evidence is recorded separately.</li>
  <li><strong>License:</strong> the license and third-party notices are in <code>LICENSE</code> and <code>THIRD_PARTY_NOTICES.md</code>.</li>
</ul>
`,
);
