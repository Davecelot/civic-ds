import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout, pagehead } from '../layout.mjs';
import { markdownToHtml } from '../markdown.mjs';
import { motif } from './index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const read = (file) => readFile(path.join(root, 'brand', file), 'utf8');
const [readme, markSvg, wordmarkSvg] = await Promise.all([read('README.md'), read('saint-oradoux-mark.svg'), read('saint-oradoux-wordmark.svg')]);

// The page supplies its own h1 and intro, so drop the README's title.
const body = markdownToHtml(readme.replace(/^# .*\n/, ''));
const wordmark = (id) => wordmarkSvg.replace('<svg ', '<svg class="brand-plate__wordmark" ').replaceAll('"t"', `"${id}"`);

export const brandPage = layout({
  title: 'Brand',
  description: 'The Saint-Oradoux demonstration brand: mark, motif, colour roles, imagery and voice, and how an adopter replaces them.',
  active: '/brand/',
  content: `
${pagehead({
  eyebrow: 'Brand',
  title: 'Brand',
  lead: 'Foundations give the system its colour and type. The brand layer gives it a place. Here is the fictional commune of Saint-Oradoux, and the files you replace to make Civic DS yours.',
})}
<div class="brand-plates" role="group" aria-label="Brand assets">
  <figure class="brand-plate brand-plate--band">${motif('brand-courses-a', 'brand-plate__motif')}${wordmark('brand-wm-a')}<figcaption>Wordmark on the slate band</figcaption></figure>
  <figure class="brand-plate">${wordmark('brand-wm-b')}<figcaption>Wordmark on a page surface, in <code>color.primary</code></figcaption></figure>
  <figure class="brand-plate brand-plate--mark">${markSvg.replace('<svg ', '<svg class="brand-plate__mark" ')}<figcaption>Mark: moor horizon over dry-stone courses</figcaption></figure>
  <figure class="brand-plate brand-plate--motif">${motif('brand-courses-b', 'brand-plate__motif brand-plate__motif--landscape')}<figcaption>Motif: stone courses, decorative only</figcaption></figure>
</div>
<div class="brand-doc">
${body}
</div>
`,
});

export const brandCss = `
.brand-plates { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 26ch), 1fr)); gap: var(--civic-space-stack-loose); margin-block: var(--civic-space-prose-heading-3); }
.brand-plate { position: relative; display: grid; place-items: center; min-block-size: 14rem; margin: 0; padding: var(--civic-space-inset-surface) var(--civic-space-inset-surface) var(--civic-space-prose-heading-2); overflow: hidden; border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-surface); background: var(--civic-color-card); color: var(--civic-color-primary); }
.brand-plate figcaption { position: absolute; inset-inline: var(--civic-space-inset-md); inset-block-end: var(--civic-space-stack-md); color: var(--civic-color-muted-foreground); font-size: var(--civic-font-size-caption); }
.brand-plate--band { border-color: var(--civic-color-band); background: var(--civic-color-band); color: var(--civic-color-band-foreground); }
.brand-plate--band figcaption { color: var(--civic-color-band-muted-foreground); }
.brand-plate__wordmark { position: relative; inline-size: min(100%, 17rem); block-size: auto;
  /* Logo: never mirrors; isolate the SVG <text> from a forced-RTL document (see /). */
  direction: ltr; unicode-bidi: isolate; }
.brand-plate__mark { inline-size: 6rem; block-size: 6rem; }
.brand-plate__motif { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; color: var(--civic-color-band-motif); }
.brand-plate--band .brand-plate__motif { inset: auto 0 0; block-size: var(--civic-space-inset-spacious); }
.brand-plate--band figcaption { inset-block-end: calc(var(--civic-space-inset-spacious) + var(--civic-space-stack-sm)); }
.brand-plate__motif--landscape { color: var(--civic-color-border); }
.brand-plate--motif { background: var(--civic-color-muted); }
.brand-plate--motif figcaption { padding: var(--civic-space-stack-tight) var(--civic-space-stack-sm); border-radius: var(--civic-radius-small); background: var(--civic-color-card); inset-inline-end: auto; }
.brand-doc { max-inline-size: 78ch; }
.brand-doc table { margin-block-end: var(--civic-space-prose-flow); }
`;
