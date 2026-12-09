#!/usr/bin/env node
/**
 * Static site generator for the Civic DS docs site. Pages are HTML strings;
 * the library's tokens, fonts and bundle are copied in so the site runs on the
 * real components (SB-0131).
 */
import { cp, copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { siteCss, civicMark, NAV, SEARCH_PLACEHOLDER } from './src/layout.mjs';
import { generateComponentPages } from './src/component-page.mjs';
import { exampleCss } from './src/examples.mjs';
import index, { homeCss } from './src/pages/index.mjs';
import { brandPage, brandCss } from './src/pages/brand.mjs';
import { showcasePages, showcaseCss } from './src/pages/showcase.mjs';
import { componentsPage, patternsPage, patternPages } from './src/pages/generated.mjs';
import { servicePatterns, servicePatternsCss } from './src/pages/service-patterns.mjs';
import { motionPage, illustrationPage, imageryPage, notFoundPage, expressionCss } from './src/pages/expression.mjs';
import changelogPage from './src/pages/changelog.mjs';
import { loadPatterns } from './src/data.mjs';
import {
  gettingStarted,
  foundations,
  foundationsCss,
  accessibility,
  localization,
  theming,
  releases,
  governance,
} from './src/pages/content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dist = path.join(here, 'dist');
const assets = path.join(dist, 'assets');

const bundle = path.join(root, 'dist', 'sketchbook.js');
if (!existsSync(bundle)) {
  console.error('docs-site: dist/sketchbook.js is missing. Run `npm run build` first; the docs site renders the real components.');
  process.exit(1);
}

const { componentPages, registry } = await generateComponentPages();
const patterns = await loadPatterns();

const pages = [
  ['', index],
  ['getting-started', gettingStarted],
  ['brand', brandPage],
  ['foundations', foundations],
  ['foundations/motion', motionPage],
  ['foundations/illustration', illustrationPage],
  ['foundations/imagery', imageryPage],
  ['components', componentsPage(registry)],
  ['patterns', patternsPage],
  ['patterns/service-patterns', servicePatterns],
  ['accessibility', accessibility],
  ['localization', localization],
  ['theming', theming],
  ['releases', releases],
  ['changelog', changelogPage],
  ['governance', governance],
];

const escAttr = (v) => String(v).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const item = (href, label, keywords = '') =>
  `<civic-command-item value="${escAttr(href)}"${keywords ? ` keywords="${escAttr(keywords)}"` : ''}>${escAttr(label)}${href.startsWith('/showcase/') ? ' (opens in a new tab)' : ''}</civic-command-item>`;
const group = (label, items) => `<civic-command-group label="${label}">${items.join('')}</civic-command-group>`;
const searchItems = [
  group('Pages', NAV.flatMap((g) => g.items.map((i) => item(i.href, i.label, g.label)))),
  group('Components', registry.map((c) => item(c.href, c.name, `${c.tag} ${c.status} component`))),
  group('Patterns', patterns.map((p) => item(p.href, p.name, `pattern kit ${p.states.join(' ')}`))),
  group('Showcase site', showcasePages.map((p) => item(`/showcase/${p.slug ? `${p.slug}/` : ''}`, `Saint-Oradoux: ${p.slug ? p.slug.replace(/-/g, ' ') : 'home'}`, 'showcase demo municipal'))),
].join('');

const write = async (dir, html, file = 'index.html') => {
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, file), html.replace(SEARCH_PLACEHOLDER, searchItems));
};

// The kit's stylesheet imports the stone-course edge from brand/ with a relative path; on the docs site
// the same brand files sit under /brand/, so the import resolves there. styles.css inlines the kit CSS
// (service-pattern previews), so its @import moves to the <link> in the layout instead.
const kitCss = await readFile(path.join(root, 'src', 'patterns', 'municipal-site', 'municipal-site.css'), 'utf8');
const kitCssInline = kitCss.replace(/^@import[^;]*;\s*/m, '');

await rm(dist, { recursive: true, force: true });
await mkdir(assets, { recursive: true });

await Promise.all([
  copyFile(path.join(root, 'generated', 'css', 'tokens.css'), path.join(assets, 'tokens.css')),
  copyFile(path.join(root, 'generated', 'css', 'fonts.css'), path.join(assets, 'fonts.css')),
  copyFile(bundle, path.join(assets, 'sketchbook.js')),
  copyFile(path.join(here, 'src', 'client', 'site.js'), path.join(assets, 'site.js')),
  copyFile(path.join(root, 'src', 'patterns', 'municipal-site', 'municipal-site.css'), path.join(assets, 'municipal-site.css')),
  copyFile(path.join(root, 'brand', 'saint-oradoux-mark.svg'), path.join(assets, 'saint-oradoux-mark.svg')),
  writeFile(path.join(assets, 'showcase.css'), showcaseCss),
  writeFile(
    path.join(assets, 'favicon.svg'),
    civicMark('').replace('<svg class=""', '<svg xmlns="http://www.w3.org/2000/svg"').replace('fill="currentColor"', 'fill="#43566b"'),
  ),
  writeFile(path.join(dist, 'styles.css'), [siteCss, homeCss, brandCss, foundationsCss, servicePatternsCss, expressionCss, exampleCss, kitCssInline].join('\n')),
  // Brand media served as-is, at the same relative paths Storybook serves them (staticDirs: brand/).
  cp(path.join(root, 'brand', 'imagery'), path.join(dist, 'brand', 'imagery'), { recursive: true }),
  cp(path.join(root, 'brand', 'illustration', 'scenes'), path.join(dist, 'brand', 'illustration', 'scenes'), { recursive: true }),
  cp(path.join(root, 'brand', 'illustration', 'edge'), path.join(dist, 'brand', 'illustration', 'edge'), { recursive: true }),
]);

for (const [slug, html] of pages) await write(slug ? path.join(dist, slug) : dist, html);
for (const { slug, html } of componentPages) await write(path.join(dist, 'components', slug), html);
for (const { slug, html } of patternPages) await write(path.join(dist, 'patterns', slug), html);
for (const { slug, html } of showcasePages) await write(path.join(dist, 'showcase', slug), html);
// Served by serve.mjs (and most static hosts) for any unknown path, with status 404.
await write(dist, notFoundPage, '404.html');

const total = pages.length + componentPages.length + patternPages.length + showcasePages.length;
console.log(
  `Built ${total} pages (${componentPages.length} component, ${patternPages.length} pattern, ${showcasePages.length} showcase) into docs-site/dist`,
);
