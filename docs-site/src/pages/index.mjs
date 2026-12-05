import { layout } from '../layout.mjs';
import { loadRegistry, loadPatterns, storybookBase } from '../data.mjs';

const registry = await loadRegistry();
const patterns = await loadPatterns();

const statusCounts = registry.reduce((acc, c) => ((acc[c.status] = (acc[c.status] ?? 0) + 1), acc), {});

const pages = [
  { title: 'Getting started', nav: 'Getting started', href: '/getting-started/', body: 'How to install Civic DS, use the tokens, and render your first component.' },
  { title: 'Foundations', nav: 'Foundations', href: '/foundations/', body: 'Color, typography, spacing, density, and the token contract.' },
  { title: 'Components', nav: 'Components', href: '/components/', body: `The ${registry.length} components in the registry, with status and Storybook links.` },
  { title: 'Patterns', nav: 'Patterns', href: '/patterns/', body: 'Composed civic journeys such as the Permit Journey.' },
  { title: 'Accessibility', nav: 'Accessibility', href: '/accessibility/', body: 'WCAG 2.2 AA target, keyboard behavior, and testing evidence.' },
  { title: 'Localization & RTL', nav: 'Localization & RTL', href: '/localization/', body: 'Logical properties, direction-agnostic naming, and translation guidance.' },
  { title: 'Theming', nav: 'Theming', href: '/theming/', body: 'Adopter theming through tokens, fonts, and icons — not forks.' },
  { title: 'Releases', nav: 'Releases', href: '/releases/', body: 'Versioning and what is actually shipped today.' },
  { title: 'Governance', nav: 'Governance', href: '/governance/', body: 'How decisions are made and how to contribute.' },
];

const cards = `<ul class="cards">
${pages
  .map((p) => `<li><h3><a href="${p.href}">${p.nav}</a></h3><p>${p.body}</p></li>`)
  .join('\n')}
</ul>`;

const outputs = `
<h2>What Civic DS produces</h2>
<ul>
  <li><strong>Web Components</strong> — reusable Lit-based elements such as <code>&lt;civic-button&gt;</code> and <code>&lt;civic-dialog&gt;</code>.</li>
  <li><strong>Design tokens</strong> — a semantic CSS token layer supporting light/dark modes, density, radius, and adopter theming.</li>
  <li><strong>Patterns</strong> — composed journeys for common civic tasks, such as applying for a permit.</li>
  <li><strong>Documentation</strong> — this site plus a public <a href="${storybookBase}">Storybook</a> with live examples and accessibility notes.</li>
</ul>`;

const index = layout({
  title: 'Home',
  description:
    'Civic DS is an open-source, jurisdiction-neutral design system for government and municipal websites, built from web components and semantic design tokens.',
  active: '/',
  content: `
<h1>Civic DS</h1>
<p class="notice"><strong>Pre-release.</strong> This site describes work in progress. APIs and token names may change before the first public release.</p>

<p>Civic DS is an open-source, jurisdiction-neutral design system for government and municipal websites. It provides reusable <strong>web components</strong>, semantic <strong>design tokens</strong>, a public <a href="${storybookBase}">Storybook</a>, this documentation site, and civic <strong>patterns and templates</strong>.</p>

<p>A jurisdiction adopts Civic DS by changing tokens, fonts, icons, and content — not by forking components. A small city and a national portal can use the same components with their own brand layer.</p>

<h2>Principles</h2>
<ul>
  <li><strong>Task-first.</strong> Navigation and patterns serve real civic tasks, not organizational charts.</li>
  <li><strong>Journeys before atoms.</strong> Components are designed against service journeys, including errors, handoffs, and recovery.</li>
  <li><strong>Tokens are the contract.</strong> Government identity lives in a brand/token layer, not in component code.</li>
  <li><strong>Accessibility evidence.</strong> The universal target is WCAG 2.2 AA; each component documents keyboard behavior, limits, and testing.</li>
  <li><strong>Localization and RTL readiness.</strong> Foundations use logical properties and direction-agnostic naming.</li>
  <li><strong>Open and license-clean.</strong> No government seals, restricted fonts, or unverified third-party assets.</li>
</ul>

${outputs}

<h2>Current state</h2>
<p>The component registry lists <strong>${registry.length} components</strong> (${statusCounts['code-only'] ?? 0} code-only, ${statusCounts.beta ?? 0} beta) and the patterns section covers <strong>${patterns.length} pattern${patterns.length === 1 ? '' : 's'}</strong>. A code-only component is implemented and specified, but not yet released as a stable public API.</p>

${cards}
`,
});

export default index;
