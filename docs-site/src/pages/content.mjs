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
  'Civic DS foundations: color, typography, spacing, density, and tokens.',
  '/foundations/',
  `
<h1>Foundations</h1>
<p class="notice">This page is a short placeholder. Full foundation documentation is planned before the first public release.</p>
<p>Civic DS foundations are expressed as <strong>semantic design tokens</strong> in <code>spec/tokens</code> and published as generated CSS. Components reference tokens, never raw values, so adopters change identity by changing tokens.</p>
<ul>
  <li><strong>Color</strong> — semantic roles (surface, text, accent, state) with light and dark modes.</li>
  <li><strong>Typography</strong> — a scale built on system fonts; no third-party or restricted fonts ship with the core.</li>
  <li><strong>Spacing and density</strong> — spacing scale plus density modes for data-heavy screens.</li>
  <li><strong>Radius and elevation</strong> — token-driven so adopters can go from square to rounded without code changes.</li>
</ul>
<p>Read the token source in the repository under <code>spec/tokens</code>, and the generated CSS at <code>generated/css/tokens.css</code>.</p>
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
