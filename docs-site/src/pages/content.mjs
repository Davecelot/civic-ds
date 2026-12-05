import { layout } from '../layout.mjs';
import { storybookBase } from '../data.mjs';

const page = (title, description, active, content) => layout({ title, description, active, content });

export const gettingStarted = page(
  'Getting started',
  'How to install Civic DS and start using its components and tokens.',
  '/getting-started/',
  `
<h1>Getting started</h1>
<p class="notice">This page is a short placeholder. Full onboarding guides are planned before the first public release.</p>
<p>Civic DS is a library of Lit-based web components plus a semantic CSS token layer. You can use the components directly in any framework or plain HTML.</p>
<h2>Use the tokens</h2>
<pre><code>import 'civic-ds/tokens.css';
import 'civic-ds/fonts.css';</code></pre>
<h2>Use a component</h2>
<pre><code>import 'civic-ds/components/button';

&lt;civic-button&gt;Continue&lt;/civic-button&gt;</code></pre>
<h2>See it live</h2>
<p>Run the local <a href="${storybookBase}">Storybook</a> (development default: <code>http://localhost:6006/</code>) to browse live examples, keyboard behavior, and accessibility notes for every component. See the <a href="/components/">component index</a> for the full list.</p>
`,
);

export const foundations = page(
  'Foundations',
  'Civic DS foundations: color, typography, spacing, density, radius, elevation, and the token layers behind them.',
  '/foundations/',
  `
<h1>Foundations</h1>
<p class="notice">This page is <strong>generated from the live sources of truth</strong> — <code>brand.config.json</code>, <code>spec/tokens</code>, and the Foundations stories in the <a href="${storybookBase}">Storybook</a>. It may be expanded later; today it summarizes what exists. Before the first public release, nothing here is a stable published API.</p>

<p>Civic DS foundations are expressed as <strong>design tokens</strong>: small named values (a color, a size, a font stack) defined in <code>spec/tokens</code>, compiled into CSS custom properties prefixed <code>--civic-</code>, and shipped as <code>civic-ds/tokens.css</code>. Components reference tokens — never raw values — so changing a token changes the components that use it, with no fork of component code.</p>

<h2>Color</h2>
<p>Color is built in two steps, driven by <code>brand.config.json</code>:</p>
<ol>
  <li><strong>Primitive palettes</strong> — an <code>oklch</code> ramp generates steps 50–950 for the neutral, brand, and accent families (for example <code>--civic-color-brand-600: #43566b</code>). Primitives are raw material: components never use them directly.</li>
  <li><strong>Semantic roles</strong> — the semantic layer maps ramps to meaning: <code>--civic-color-background</code>, <code>--civic-color-foreground</code>, <code>--civic-color-primary</code>, <code>--civic-color-secondary</code>, <code>--civic-color-muted</code>, <code>--civic-color-accent</code>, <code>--civic-color-destructive</code>, <code>--civic-color-success</code>, <code>--civic-color-warning</code>, <code>--civic-color-info</code>, <code>--civic-color-border</code>, <code>--civic-color-input</code>, <code>--civic-color-ring</code>, and sidebar roles, each with a paired <code>*-foreground</code>. Components consume only these roles.</li>
</ol>
<p>Light and dark modes are separate semantic sets (<code>semantic/light.tokens.json</code>, <code>semantic/dark.tokens.json</code>) exposed under <code>[data-theme="dark"]</code> and, by default, a <code>prefers-color-scheme</code> query. Semantic pairs are checked against <strong>WCAG 2.1 AA</strong> (with APCA recorded) in <code>spec/tokens/contrast.json</code>; deviations from stock defaults exist precisely where a default pair would have failed contrast, such as form borders and the focus ring.</p>
<dl>
  <dt><code>--civic-color-primary</code></dt><dd>Brand identity color for primary actions and emphasis.</dd>
  <dt><code>--civic-color-destructive</code> / <code>-success</code> / <code>-warning</code> / <code>-info</code></dt><dd>State colors with paired foregrounds; never the only signal (components pair color with icons and text).</dd>
  <dt><code>--civic-color-ring</code></dt><dd>Focus indicator color, kept at ≥3:1 against the background.</dd>
</dl>

<h2>Typography</h2>
<p>The type system is a scale of sizes, weights, letter spacing, and line heights generated from <code>brand.config.json</code> and exposed as tokens such as <code>--civic-font-size-base: 16px</code> and <code>--civic-font-weight-semibold: 600</code>.</p>
<p><strong>Demo font choice:</strong> this repository ships <strong>IBM Plex Sans</strong> for text and <strong>IBM Plex Mono</strong> for code, loaded per the configuration in <code>brand.config.json</code> (<code>typography.source</code>) with a system-ui fallback chain (<code>--civic-font-family-sans</code>). This is a <em>demonstration brand</em> choice, not a library requirement: the core contains no restricted or proprietary fonts, and adopters point the font tokens at whatever fonts their organization licenses. The docs site itself still renders in system fonts only — no third-party font assets.</p>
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
<p>Density sets how much room interactive elements take — the heights of buttons, inputs and selects, and the sizes of fixed parts such as switches and avatars. The foundation is a plain size scale; the semantic layer picks a step for each control size, and the density setting (<code>brand.config.json</code>: <code>"density": "comfortable"</code> in the demo brand) moves those picks together. Compact layouts fit more on screen while pointer targets stay at least 24&nbsp;px. Try the Foundations → Density story in the <a href="${storybookBase}">Storybook</a> to compare densities side by side.</p>
<h3>Radius</h3>
<p>Radius tokens (<code>--civic-radius-xs</code> through <code>--civic-radius-full</code>) plus role aliases — <code>--civic-radius-control</code> for inputs and buttons, <code>--civic-radius-surface</code> for cards — let a brand go from square to rounded purely by changing the config (<code>"radius": { "style": "sharp", "base": 6 }</code> in the demo brand yields a sharp, low-radius system).</p>
<h3>Elevation</h3>
<p>Elevation is expressed as shadow tokens (<code>--civic-shadow-xs</code> through <code>--civic-shadow-lg</code>) plus a <code>z</code>-index scale. Shadows are soft, small, and mode-aware; they are decorative, so in forced-colors or high-contrast contexts boundaries do not depend on them.</p>

<h2>Token layers — and why components never hard-code values</h2>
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

<h2>Overriding foundations — tokens, not forks</h2>
<p>Adopting Civic DS means configuring identity, not forking components:</p>
<ol>
  <li>Copy <code>brand.config.json</code> and set your brand's color, typography, spacing base, radius, and density. The generator (<code>npm run sketchbook -- generate</code>) rebuilds <code>generated/css/tokens.css</code>, <code>fonts.css</code>, and <code>brands.css</code> from it.</li>
  <li>For hand-picked values that must survive regeneration, record them in <code>spec/tokens/overrides.json</code> — the generator preserves these.</li>
  <li>Multiple brands can live side by side: each <code>brands/&lt;name&gt;.brand.json</code> is compiled into <code>brands.css</code> scoped under <code>[data-brand="&lt;name&gt;"]</code>, so one deployment can serve several jurisdictions.</li>
</ol>
<p>See the <a href="/theming/">Theming</a> page for the adopter workflow, and <a href="/getting-started/">Getting started</a> for how to consume <code>civic-ds/tokens.css</code> and <code>civic-ds/fonts.css</code>.</p>

<h2>Read the sources</h2>
<ul>
  <li>Brand configuration: <code>brand.config.json</code> (schema in <code>spec/schemas/brand-config.schema.json</code>).</li>
  <li>Token sources of truth: <code>spec/tokens/foundation/</code>, <code>spec/tokens/semantic/</code>, and <code>spec/tokens/contrast.json</code>.</li>
  <li>Generated CSS: <code>generated/css/tokens.css</code>, <code>generated/css/fonts.css</code>, <code>generated/css/brands.css</code> (do not edit — generated).</li>
  <li>Live token galleries: the Foundations stories in the <a href="${storybookBase}">Storybook</a> (Color, Typography, Spacing, Density, Radius, Elevation, Motion, and more).</li>
</ul>
`,
);

export const accessibility = page(
  'Accessibility',
  'Civic DS accessibility target, testing, and known limits.',
  '/accessibility/',
  `
<h1>Accessibility</h1>
<p class="notice">This page is a short placeholder. Per-component accessibility documentation lives in the Storybook.</p>
<p>The universal target is <strong>WCAG 2.2 AA</strong>.</p>
<ul>
  <li>Each component documents keyboard behavior, focus management, and known limits in its Storybook page.</li>
  <li>Components are tested with automated audits (axe) and manual keyboard passes.</li>
  <li>Native controls and semantics come before ARIA; composite widgets get explicit keyboard specs.</li>
</ul>
<p>Browse the <a href="${storybookBase}">Storybook</a> accessibility notes, and see the repository's <code>docs/a11y-audits</code> for audit records.</p>
`,
);

export const localization = page(
  'Localization and RTL',
  'Civic DS localization, internationalization, and right-to-left readiness.',
  '/localization/',
  `
<h1>Localization &amp; RTL</h1>
<p class="notice">This page is a short placeholder. Localization guidance is planned before the first public release.</p>
<p>Localization readiness is a foundation, not an afterthought:</p>
<ul>
  <li>All component styles use <strong>CSS logical properties</strong> (inline-start, block-end), so layouts mirror automatically under <code>dir="rtl"</code>.</li>
  <li>Token and component naming is direction-agnostic — no "left/right" naming in the API.</li>
  <li>Components take text direction from the document or nearest <code>dir</code> attribute; no separate RTL builds.</li>
  <li>Content (labels, empty states, error messages) is adopter-provided, so each jurisdiction supplies its own language.</li>
</ul>
<p>To test, set <code>&lt;html lang="ar" dir="rtl"&gt;</code> and review any component in the Storybook.</p>
`,
);

export const theming = page(
  'Theming',
  'How jurisdictions theme Civic DS through tokens, fonts, and icons.',
  '/theming/',
  `
<h1>Theming</h1>
<p class="notice">This page is a short placeholder. A full theming guide is planned before the first public release.</p>
<p>A jurisdiction adopts Civic DS <strong>by changing tokens, fonts, icons, and content — not by forking components</strong>.</p>
<ul>
  <li><strong>Tokens</strong> — override the semantic token layer (color, radius, density, typography) in your own brand config.</li>
  <li><strong>Fonts</strong> — point the font tokens at licensed fonts your organization provides; the core ships system fonts only.</li>
  <li><strong>Icons</strong> — swap the icon set through configuration; the core does not bundle government marks or unverified assets.</li>
</ul>
<p>The design intent: a small city and a national portal run the same components with their own token layers.</p>
`,
);

export const releases = page(
  'Releases',
  'Civic DS release status, versioning, and changelog.',
  '/releases/',
  `
<h1>Releases</h1>
<p class="notice"><strong>The first public release is not out yet.</strong> The current state is an initial scaffold.</p>
<p>The repository is versioned at <code>0.1.0</code> as a private work in progress. The changelog is maintained in <code>CHANGELOG.md</code> in the repository.</p>
<ul>
  <li><strong>Today:</strong> Sketchbook-generated component library, token generation, Storybook, and automated checks.</li>
  <li><strong>Before 0.1.0:</strong> complete this documentation site, finalize component API reviews, and publish accessibility evidence.</li>
</ul>
<p>Nothing on this site should yet be treated as a published, stable API.</p>
`,
);

export const governance = page(
  'Governance',
  'How Civic DS is governed and how to contribute.',
  '/governance/',
  `
<h1>Governance</h1>
<p class="notice">This page is a short placeholder. The full governance policy lives in <code>GOVERNANCE.md</code> in the repository.</p>
<p>Civic DS is open source and jurisdiction-neutral. Contributions follow the repository's <code>CONTRIBUTING.md</code>; security reports follow <code>SECURITY.md</code>.</p>
<ul>
  <li><strong>Decisions</strong> — component additions and API changes are recorded in <code>spec/decisions</code> with their rationale.</li>
  <li><strong>Checks</strong> — registry statuses are validated against automated gates before merge.</li>
  <li><strong>License</strong> — the license and third-party notices are in <code>LICENSE</code> and <code>THIRD_PARTY_NOTICES.md</code>.</li>
</ul>
`,
);
