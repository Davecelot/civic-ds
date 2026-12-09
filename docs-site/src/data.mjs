import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { markdownToHtml } from './markdown.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Public release metadata, derived from package.json so the docs cannot drift from the package. */
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
export const docsVersion = pkg.version;
export const repoUrl = 'https://github.com/Davecelot/civic-ds';

/**
 * Storybook is hosted next to this site under /storybook/ (see vercel.json).
 * For local development, point STORYBOOK_URL at the dev server, e.g.
 * STORYBOOK_URL=http://localhost:6006/ npm run docs:dev
 */
export const storybookBase = process.env.STORYBOOK_URL ?? '/storybook/';

/** Storybook id convention: "Components/Accordion" -> "components-accordion". */
export function storybookDocUrl(kind, name) {
  const id = `${kind}-${name.toLowerCase().replace(/\s+/g, '-')}`;
  return `${storybookBase}?path=/docs/${id}--docs`;
}

export async function loadRegistry() {
  const raw = JSON.parse(await readFile(path.join(root, 'spec', 'registry.json'), 'utf8'));
  return raw.components.map((c) => ({
    name: c.name,
    tag: c.tag,
    tier: c.tier,
    status: c.status,
    path: c.path,
    href: `/components/${c.tag.replace(/^civic-/, '')}/`,
    storybookHref: storybookDocUrl('components', c.name),
  }));
}

export function registryByTag(registry) {
  return new Map(registry.map((c) => [c.tag, c]));
}

export async function loadPatterns() {
  const registry = await loadRegistry();
  const byTag = registryByTag(registry);
  const { kits } = JSON.parse(await readFile(path.join(root, 'harness', 'kits', 'index.json'), 'utf8'));
  const patterns = [];
  for (const kit of kits) {
    const patternRoot = path.join(root, kit.path);
    let raw;
    let readme;
    try {
      raw = JSON.parse(await readFile(path.join(patternRoot, 'pattern.json'), 'utf8'));
      readme = await readFile(path.join(patternRoot, 'README.md'), 'utf8');
    } catch {
      continue; // listed in the catalog but not installed in src/patterns
    }
    // The page has its own h1 and summary (pattern.json) and renders states from
    // pattern.json, so drop the README's title, intro paragraph and States section.
    const readmeBody = readme.replace(/^# .*?\n\n.*?\n\n/s, '').replace(/\n## States\n[\s\S]*$/, '\n');
    patterns.push({
      name: raw.name,
      summary: raw.summary,
      components: (raw.components ?? []).map((tag) => byTag.get(tag) ?? { tag }),
      landmarks: raw.landmarks ?? [],
      a11y: raw.a11y ?? [],
      states: raw.states ?? [],
      readmeHtml: markdownToHtml(readmeBody),
      slug: kit.id,
      href: `/patterns/${kit.id}/`,
      storybookHref: storybookDocUrl('patterns', raw.name),
    });
  }
  return patterns;
}
