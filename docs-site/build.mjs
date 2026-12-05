#!/usr/bin/env node
/**
 * Zero-dependency static site generator for the Civic DS docs site.
 * Reads src/pages/*.mjs and writes HTML to dist/.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { siteCss } from './src/layout.mjs';
import { generateComponentPages } from './src/component-page.mjs';
import index from './src/pages/index.mjs';
import { componentsPage, patternsPage, patternPages } from './src/pages/generated.mjs';
import {
  gettingStarted,
  foundations,
  accessibility,
  localization,
  theming,
  releases,
  governance,
} from './src/pages/content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');

const { componentPages, registry } = await generateComponentPages();

const pages = [
  ['', index],
  ['getting-started', gettingStarted],
  ['foundations', foundations],
  ['components', componentsPage(registry)],
  ['patterns', patternsPage],
  ['accessibility', accessibility],
  ['localization', localization],
  ['theming', theming],
  ['releases', releases],
  ['governance', governance],
];

await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, 'styles.css'), siteCss);

for (const [slug, html] of pages) {
  const dir = slug ? path.join(dist, slug) : dist;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
}

let componentCount = 0;
for (const { slug, html } of componentPages) {
  const dir = path.join(dist, 'components', slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  componentCount++;
}

let patternCount = 0;
for (const { slug, html } of patternPages) {
  const dir = path.join(dist, 'patterns', slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  patternCount++;
}

console.log(
  `Built ${pages.length + componentCount + patternCount} pages (${componentCount} component pages, ${patternCount} pattern pages) + styles.css into docs-site/dist`,
);
