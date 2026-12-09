/**
 * Shared shell for the Civic DS docs site (SB-0131): the library's own tokens,
 * fonts and components. Content is server-rendered HTML, so every page reads
 * without JavaScript; the components only enhance navigation and search.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docsVersion, repoUrl } from './data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const registry = JSON.parse(await readFile(path.join(root, 'spec', 'registry.json'), 'utf8')).components;

export const SEARCH_PLACEHOLDER = '<!--docs-search-items-->';

export const NAV = [
  {
    label: 'Start',
    items: [
      { href: '/', label: 'Overview' },
      { href: '/getting-started/', label: 'Getting started' },
      { href: '/storybook/', label: 'Storybook', newTab: true },
      { href: '/showcase/', label: 'Showcase site', newTab: true },
    ],
  },
  {
    label: 'System',
    items: [
      { href: '/brand/', label: 'Brand' },
      { href: '/foundations/', label: 'Foundations' },
      { href: '/foundations/motion/', label: 'Motion' },
      { href: '/foundations/illustration/', label: 'Illustration' },
      { href: '/foundations/imagery/', label: 'Imagery' },
      { href: '/components/', label: 'Components' },
      { href: '/patterns/', label: 'Patterns' },
      { href: '/patterns/service-patterns/', label: 'Service patterns' },
    ],
  },
  {
    label: 'Guidance',
    items: [
      { href: '/accessibility/', label: 'Accessibility' },
      { href: '/localization/', label: 'Localization & RTL' },
      { href: '/theming/', label: 'Theming' },
    ],
  },
  {
    label: 'Project',
    items: [
      { href: '/releases/', label: 'Releases' },
      { href: '/changelog/', label: 'Changelog' },
      { href: '/governance/', label: 'Governance' },
      { href: repoUrl, label: 'GitHub', newTab: true },
    ],
  },
];

const COMPONENT_NAV = registry
  .map((c) => ({ href: `/components/${c.tag.replace(/^civic-/, '')}/`, label: c.name }))
  .sort((a, b) => a.label.localeCompare(b.label));

const STATUS_VARIANT = { stable: 'primary', beta: 'tertiary', 'code-only': 'secondary' };

/** Lifecycle status as a Badge; the text, not the colour, carries the meaning. */
export const statusBadge = (status) =>
  `<civic-badge variant="${STATUS_VARIANT[status] ?? 'ghost'}">${status}</civic-badge>`;

// Lucide icons (ISC), decorative.
const svg = (paths) =>
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
export const icons = {
  search: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  moon: svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
  arrow: svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  external: svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
};

/** The system's own mark: three courses, without the commune's horizon. */
export const civicMark = (className = 'docs-mark') =>
  `<svg class="${className}" aria-hidden="true" focusable="false" viewBox="0 0 32 32" fill="currentColor"><rect x="2" y="6" width="12" height="5"/><rect x="16" y="6" width="14" height="5"/><rect x="2" y="13.5" width="6" height="5"/><rect x="10" y="13.5" width="12" height="5"/><rect x="24" y="13.5" width="6" height="5"/><rect x="2" y="21" width="16" height="5"/><rect x="20" y="21" width="10" height="5"/></svg>`;

// The showcase is a separate (fictional) site: it opens in a new tab, and says so.
export const NEW_TAB_ATTRS = ' target="_blank" rel="noopener"';
export const NEW_TAB = `<span class="docs-new-tab" aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span>`;

const sectionOf = (active) => {
  if (active?.startsWith('/components/') && active !== '/components/') return 'Components';
  for (const group of NAV) for (const item of group.items) if (item.href === active) return group.label;
  return 'Docs';
};

const menu = (items, active) =>
  `<civic-sidebar-menu>${items
    .map(
      (item) =>
        `<civic-sidebar-menu-item><civic-sidebar-menu-button href="${item.href}"${item.href === active ? ' active' : ''}${item.newTab ? ' data-new-tab' : ''}>${item.label}${item.newTab ? NEW_TAB : ''}</civic-sidebar-menu-button></civic-sidebar-menu-item>`,
    )
    .join('')}</civic-sidebar-menu>`;

const sidebar = (active) => `
<civic-sidebar label="Documentation">
  <civic-sidebar-header>
    <a class="docs-brand" href="/">${civicMark()}<span>Civic DS</span></a>
  </civic-sidebar-header>
  <civic-sidebar-content>
    ${NAV.map(
      (group) => `<civic-sidebar-group>
      <civic-sidebar-group-label>${group.label}</civic-sidebar-group-label>
      ${menu(group.items, active)}
    </civic-sidebar-group>`,
    ).join('')}
    <civic-sidebar-group>
      <civic-sidebar-group-label>Components</civic-sidebar-group-label>
      ${menu(COMPONENT_NAV, active)}
    </civic-sidebar-group>
  </civic-sidebar-content>
  <civic-sidebar-footer><span class="docs-version">${docsVersion} · beta</span></civic-sidebar-footer>
</civic-sidebar>`;

const footerNav = NAV.flatMap((g) => g.items)
  .map((item) => `<li><a href="${item.href}"${item.newTab ? NEW_TAB_ATTRS : ''}>${item.label}${item.newTab ? NEW_TAB : ''}</a></li>`)
  .join('');

export function pagehead({ eyebrow, title, lead }) {
  return `
<div class="docs-pagehead">
  ${eyebrow ? `<p class="docs-eyebrow">${eyebrow}</p>` : ''}
  <h1>${title}</h1>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</div>`;
}

/**
 * Page feedback (SB-0137 micro-interaction): Yes / No turns into a thank-you in place. There is no
 * feedback service, so site.js keeps the answer in this browser only.
 */
export const feedbackWidget = `
<section class="docs-feedback" aria-labelledby="docs-feedback-title" data-feedback>
  <h2 id="docs-feedback-title" class="docs-feedback__title">Was this page useful?</h2>
  <div class="docs-feedback__ask">
    <civic-button variant="secondary" size="small" data-feedback-answer="yes">Yes</civic-button>
    <civic-button variant="secondary" size="small" data-feedback-answer="no">No</civic-button>
  </div>
  <p class="docs-feedback__thanks" tabindex="-1" hidden>Thank you for telling us. Your answer stays in this browser: this beta site does not send feedback anywhere.</p>
</section>`;

// One page frame for every docs page (78ch, centred); only the welcome page is flush. Templates vary the content, never the frame.
export function layout({ title, description, content, active, flush = false, feedback = !flush, html = '' }) {  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${description}">
<title>${title} — Civic DS</title>
<script>try{const t=localStorage.getItem('civic-docs-theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/tokens.css">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/brand/illustration/edge/edge.css">
<script type="module" src="/assets/sketchbook.js"></script>
<script type="module" src="/assets/site.js"></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<civic-sidebar-provider class="docs">
  ${sidebar(active)}
  <div class="docs-column">
    <header class="docs-topbar">
      <civic-sidebar-trigger label="Show or hide navigation"></civic-sidebar-trigger>
      <a class="docs-topbar__brand" href="/">${civicMark()}<span>Civic DS</span></a>
      <span class="docs-topbar__section">${sectionOf(active)}</span>
      <span class="docs-topbar__spacer"></span>
      <button type="button" class="docs-search-button" data-open-search aria-keyshortcuts="Control+K Meta+K">
        ${icons.search}<span>Search the docs</span><kbd aria-hidden="true">⌘K</kbd>
      </button>
      <civic-toggle id="docs-theme" variant="ghost" aria-label="Dark mode">${icons.moon}</civic-toggle>
    </header>
    <main id="main" class="docs-content${flush ? ' docs-content--flush' : ''}" tabindex="-1">
${content}
${feedback ? feedbackWidget : ''}
    </main>
    <footer class="docs-footer">
      <div class="docs-frame">
      <nav aria-label="All sections"><ul>${footerNav}</ul></nav>
      <p>Civic DS is open source and jurisdiction-neutral. This is the <code>${docsVersion}</code> beta release: APIs, tokens and components may change before 1.0. Install the library from npm as <code>@usesketchbook/civic-ds</code>. Shown in the fictional Saint-Oradoux demonstration brand.</p>
      </div>
    </footer>
  </div>
</civic-sidebar-provider>
<civic-dialog id="docs-search">  <civic-dialog-content class="docs-search">
    <civic-dialog-header>
      <civic-dialog-title>Search the documentation</civic-dialog-title>
      <civic-dialog-description>Type to filter pages and components. Use the arrow keys, then Enter to open.</civic-dialog-description>
    </civic-dialog-header>
    <civic-command label="Search the documentation" loop>
      <civic-command-input placeholder="Pages, components, patterns…"></civic-command-input>
      <civic-command-list>
        <civic-command-empty>No pages match. Try a component name such as “Dialog”.</civic-command-empty>
        ${SEARCH_PLACEHOLDER}
      </civic-command-list>
    </civic-command>
  </civic-dialog-content>
</civic-dialog>
<p class="visually-hidden" aria-live="polite" id="docs-announcer"></p>
<p class="visually-hidden" id="docs-error-announcer" role="alert"></p>
${html}
</body>
</html>
`;
}

export const siteCss = `
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-block-start: var(--civic-space-prose-heading-2); }
body {
  margin: 0;
  background: var(--civic-color-background);
  color: var(--civic-color-foreground);
  font-family: var(--civic-font-family-body);
  font-size: var(--civic-font-size-prose);
  line-height: var(--civic-font-line-height-body);
}
a { color: var(--civic-color-primary); text-underline-offset: var(--civic-space-text-underline-offset); }
a:hover { text-decoration-thickness: var(--civic-border-width-thick); }
:focus-visible { outline: var(--civic-focus-ring-width) solid var(--civic-color-ring); outline-offset: var(--civic-space-stack-2xs); }
.skip-link {
  position: absolute;
  inset-inline-start: var(--civic-space-stack-md);
  inset-block-start: calc(-1 * var(--civic-space-inset-spacious));
  z-index: var(--civic-layer-toast);
  padding: var(--civic-space-inset-sm) var(--civic-space-inset-md);
  border-radius: 0 0 var(--civic-radius-control) var(--civic-radius-control);
  background: var(--civic-color-primary);
  color: var(--civic-color-primary-foreground);
}
.skip-link:focus { inset-block-start: 0; }

/* Shell */
.docs-column { display: flex; flex-direction: column; min-inline-size: 0; }
.docs-brand, .docs-topbar__brand {
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: var(--civic-space-stack-sm);
  color: inherit;
  font-weight: var(--civic-font-weight-heading);
  font-size: var(--civic-font-size-large);
  letter-spacing: var(--civic-font-letter-spacing-heading);
  text-decoration: none;
}
.docs-mark { inline-size: var(--civic-size-icon-xl); block-size: var(--civic-size-icon-xl); color: var(--civic-color-primary); flex: none; }
.docs-version { color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-caption); }
.docs-topbar {
  position: sticky;
  inset-block-start: 0;
  z-index: var(--civic-layer-sticky);
  display: flex;
  align-items: center;
  gap: var(--civic-space-stack-md);
  min-block-size: var(--civic-size-brand-mark);
  padding: var(--civic-space-inset-sm) var(--civic-space-inset-surface);
  border-block-end: var(--civic-border-width-default) solid var(--civic-color-border);
  background: var(--civic-color-background);
}
.docs-topbar__brand { display: none; font-size: var(--civic-font-size-prose); }
.docs-topbar__section {
  color: var(--civic-color-muted-foreground);
  font-size: var(--civic-font-size-body);
  font-weight: var(--civic-font-weight-label);
}
.docs-topbar__spacer { flex: 1; }
.docs-search-button {
  display: inline-flex;
  align-items: center;
  gap: var(--civic-space-stack-sm);
  min-inline-size: min(100%, 30ch);
  min-block-size: var(--civic-size-control-default);
  padding-inline: var(--civic-space-control-padding-x-field);
  border: var(--civic-border-width-default) solid var(--civic-color-input);
  border-radius: var(--civic-radius-control);
  background: var(--civic-color-input-background);
  color: var(--civic-color-muted-foreground);
  font: inherit;
  font-size: var(--civic-font-size-body);
  cursor: pointer;
}
.docs-search-button:hover { border-color: var(--civic-color-primary); }
.docs-search-button svg { inline-size: var(--civic-size-icon-default); block-size: var(--civic-size-icon-default); flex: none; }
.docs-search-button span { flex: 1; text-align: start; }
.docs-search-button kbd, .docs-kbd {
  padding: 0 var(--civic-space-stack-xs);
  border: var(--civic-border-width-default) solid var(--civic-color-border);
  border-radius: var(--civic-radius-small);
  background: var(--civic-color-muted);
  font-family: var(--civic-font-family-code);
  font-size: var(--civic-font-size-caption);
}
@media (max-width: 47.99em) {
  .docs-topbar__brand { display: inline-flex; }
  .docs-topbar__section { display: none; }
  .docs-search-button kbd { display: none; }
  /* The visible label hides, but stays the button's accessible name (label in name, WCAG 2.5.3). */
  .docs-search-button span { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .docs-search-button { min-inline-size: 0; }
}
.docs-search { inline-size: min(100%, 40rem); }
.docs-search civic-command { margin-block-start: var(--civic-space-stack-md); }

/* One frame width for every docs page and its footer, in rem so text size inside never shifts the edges. */
:root { --docs-frame: 46.75rem; --docs-frame-home: 82.5rem; }
.docs-content {
  inline-size: 100%;
  max-inline-size: var(--docs-frame);
  margin-inline: auto;
  padding: var(--civic-space-prose-heading-3) var(--civic-space-inset-surface) var(--civic-space-inset-spacious);
  outline: none;
}
.docs-content--flush { max-inline-size: none; padding: 0; }
/* The page frame shared by the content and the footer: one width, one inset, centred. */
.docs-frame { max-inline-size: var(--docs-frame); margin-inline: auto; padding-inline: var(--civic-space-inset-surface); }
/* The welcome page (flush) keeps its own wider frame; its footer follows it. */
.docs-content--flush ~ .docs-footer .docs-frame { max-inline-size: var(--docs-frame-home); }
.docs-footer {
  margin-block-start: auto;
  padding: var(--civic-space-prose-heading-3) 0;
  border-block-start: var(--civic-border-width-default) solid var(--civic-color-border);
  background: var(--civic-color-muted);
  color: var(--civic-color-muted-foreground);
  font-size: var(--civic-font-size-body);
}
.docs-footer ul { display: flex; flex-wrap: wrap; gap: var(--civic-space-stack-sm) var(--civic-space-stack-lg); margin: 0 0 var(--civic-space-stack-loose); padding: 0; list-style: none; }
.docs-footer li { margin: 0; }
.docs-footer a { color: var(--civic-color-foreground); }
.docs-footer p { max-inline-size: 78ch; margin: 0; }

/* Prose */
.docs-content > :first-child { margin-block-start: 0; }

/* Expressive page head: a small accent bar, an overline, then the title. */
.docs-pagehead {
  display: grid;
  gap: var(--civic-space-stack-sm);
  margin-block-end: var(--civic-space-stack-lg);
}
.docs-pagehead h1 { margin: 0; }
.docs-pagehead .lead { margin: 0; }
.docs-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--civic-space-stack-sm);
  color: var(--civic-color-muted-foreground);
  font-size: var(--civic-font-size-caption);
  letter-spacing: var(--civic-font-letter-spacing-key);
  text-transform: uppercase;
  font-weight: var(--civic-font-weight-label);
}
.docs-eyebrow::before {
  content: "";
  inline-size: var(--civic-space-stack-sm);
  block-size: var(--civic-border-width-thick);
  background: var(--civic-color-highlight);
  border-radius: var(--civic-radius-pill);
}
h1, h2, h3, h4 { font-weight: var(--civic-font-weight-heading); letter-spacing: var(--civic-font-letter-spacing-heading); text-wrap: balance; }
h1 { margin: 0 0 var(--civic-space-stack-loose); font-size: var(--civic-font-size-heading-1); line-height: var(--civic-font-line-height-heading-1); }
h2 {
  margin: var(--civic-space-prose-heading-2) 0 var(--civic-space-stack-md);
  padding-block-start: var(--civic-space-stack-lg);
  border-block-start: var(--civic-border-width-default) solid var(--civic-color-border);
  font-size: var(--civic-font-size-heading-3);
  line-height: var(--civic-font-line-height-heading-3);
}
h3 { margin: var(--civic-space-prose-heading-3) 0 var(--civic-space-stack-sm); font-size: var(--civic-font-size-heading-4); line-height: var(--civic-font-line-height-heading-4); }
p, ul, ol, dl, table, pre { margin-block: 0 var(--civic-space-stack-loose); }
p, .lead { text-wrap: pretty; }
li + li { margin-block-start: var(--civic-space-prose-list-gap); }
dt { font-weight: var(--civic-font-weight-label); }
dd { margin: 0 0 var(--civic-space-stack-md); color: var(--civic-color-muted-foreground); }
p.lead, .lead { max-inline-size: 64ch; color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-lead); line-height: var(--civic-font-line-height-lead); }
.notice {
  margin-block: 0 var(--civic-space-prose-flow);
  padding: var(--civic-space-inset-md) var(--civic-space-inset-md);
  border: var(--civic-border-width-default) solid var(--civic-color-border);
  border-radius: var(--civic-radius-control);
  background: var(--civic-color-muted);
  font-size: var(--civic-font-size-body);
}
code {
  padding: var(--civic-space-prose-code-y) var(--civic-space-prose-code-x);
  border-radius: var(--civic-radius-small);
  background: var(--civic-color-muted);
  font-family: var(--civic-font-family-code);
  font-size: 0.875em;
  overflow-wrap: anywhere;
}
/* Code wraps inside the one page frame rather than scrolling sideways: no hidden scroll regions, readable at 320px. */
pre {
  white-space: pre-wrap;
  padding: var(--civic-space-inset-md);
  border: var(--civic-border-width-default) solid var(--civic-color-border);
  border-radius: var(--civic-radius-control);
  background: var(--civic-color-muted);
  font-size: var(--civic-font-size-body);
  line-height: var(--civic-font-line-height-body);
}
pre code { padding: 0; background: none; overflow-wrap: anywhere; }
/* Long file paths and token names in running text wrap instead of widening the page at 320px. */
.docs-content :is(p, li, dd) code { overflow-wrap: anywhere; }
table { inline-size: 100%; border-collapse: collapse; font-size: var(--civic-font-size-body); }
caption { margin-block-end: var(--civic-space-stack-sm); color: var(--civic-color-muted-foreground); text-align: start; }
th, td { padding: var(--civic-space-stack-sm) var(--civic-space-stack-md); border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); text-align: start; vertical-align: top; }
th { color: var(--civic-color-muted-foreground); font-weight: var(--civic-font-weight-label); }
td { font-variant-numeric: tabular-nums; }
.table-scroll { overflow-x: auto; }
td code, th code { overflow-wrap: normal; white-space: nowrap; }
td:last-child code { white-space: normal; overflow-wrap: anywhere; }

/* Card grids */
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 30ch), 1fr)); gap: var(--civic-space-stack-loose); margin: 0 0 var(--civic-space-prose-flow); padding: 0; list-style: none; }
.card-grid > li { margin: 0; }
.card-grid civic-card { position: relative; block-size: 100%; }
.card-link { color: inherit; text-decoration: none; }
.card-link::after { content: ""; position: absolute; inset: 0; }
.card-link:hover { text-decoration: underline; }
ul.tag-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 32ch), 1fr)); gap: 0 var(--civic-space-stack-lg); padding: 0; list-style: none; }
ul.tag-list li { display: flex; flex-wrap: wrap; align-items: center; gap: var(--civic-space-stack-sm); margin: 0; padding-block: var(--civic-space-stack-sm); border-block-end: var(--civic-border-width-default) solid var(--civic-color-border); }

/* Live previews */
.preview { margin-block: 0 var(--civic-space-prose-flow); border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-surface); overflow: hidden; }
.preview__canvas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--civic-space-stack-loose);
  min-block-size: 12rem;
  padding: var(--civic-space-prose-heading-3) var(--civic-space-inset-surface);
  background: var(--civic-color-background);
}
.preview__canvas > * { max-inline-size: 100%; }
.preview__stage { inline-size: min(100%, 36rem); }
.preview__code { border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); background: var(--civic-color-muted); }
.preview__code summary { padding: var(--civic-space-stack-sm) var(--civic-space-inset-md); color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); font-weight: var(--civic-font-weight-label); cursor: pointer; }
.preview__code pre { margin: 0; border: 0; border-block-start: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: 0; }
.meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--civic-space-stack-sm); margin-block: 0 var(--civic-space-stack-loose); color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.link-row { display: flex; flex-wrap: wrap; gap: var(--civic-space-stack-md); margin-block: 0 var(--civic-space-prose-flow); }

.docs-new-tab { margin-inline-start: var(--civic-space-stack-xs); }
[dir='rtl'] .docs-new-tab { display: inline-block; transform: scaleX(-1); }
.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Code blocks: site.js adds a Copy button that turns into "Copied" in place (SB-0137). */
.docs-code { position: relative; margin-block: 0 var(--civic-space-stack-loose); }
.docs-code > pre { margin: 0; padding-inline-end: calc(var(--civic-space-inset-spacious) + var(--civic-space-inset-md)); }
.docs-copy {
  position: absolute;
  inset-block-start: var(--civic-space-stack-sm);
  inset-inline-end: var(--civic-space-stack-sm);
  display: inline-grid;
  min-block-size: var(--civic-size-control-sm);
  padding-inline: var(--civic-space-stack-md);
  align-items: center;
  border: var(--civic-border-width-default) solid var(--civic-color-border);
  border-radius: var(--civic-radius-control);
  background: var(--civic-color-background);
  color: var(--civic-color-foreground);
  font: inherit;
  font-size: var(--civic-font-size-caption);
  font-weight: var(--civic-font-weight-label);
  cursor: pointer;
  transition: border-color var(--civic-motion-duration-fast) var(--civic-motion-easing-standard);
}
.docs-copy:hover { border-color: var(--civic-color-primary); }
/* Both labels share one grid cell, so the button keeps the width of the longer one. */
.docs-copy > span { grid-area: 1 / 1; text-align: center; }
/* The idle label fades out (not visibility) so "Copy" stays in the accessible name while the
   "Copied" state — aria-hidden in the DOM — shows in place; the live region speaks the result once. */
.docs-copy__done { visibility: hidden; }
.docs-copy[data-state="copied"] .docs-copy__done { visibility: visible; }
.docs-copy[data-state="copied"] .docs-copy__idle { opacity: 0; }
.preview__code .docs-code { margin: 0; }

/* Page feedback (SB-0137): answers stay in this browser. */
.docs-feedback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--civic-space-stack-sm) var(--civic-space-stack-lg);
  margin-block-start: var(--civic-space-prose-heading-2);
  padding-block-start: var(--civic-space-stack-lg);
  border-block-start: var(--civic-border-width-default) solid var(--civic-color-border);
}
.docs-feedback__title { margin: 0; padding: 0; border: 0; font-size: var(--civic-font-size-prose); line-height: var(--civic-font-line-height-body); }
.docs-feedback__ask { display: flex; gap: var(--civic-space-stack-sm); }
.docs-feedback__thanks { margin: 0; color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-body); }
.docs-feedback[data-answered] .docs-feedback__ask { display: none; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
`;
