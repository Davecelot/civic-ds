import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { markdownToHtml } from './markdown.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export const storybookBase = process.env.STORYBOOK_URL ?? 'http://localhost:6006/';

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
  const patternRoot = path.join(root, 'src', 'patterns', 'permit-journey');
  const raw = JSON.parse(await readFile(path.join(patternRoot, 'pattern.json'), 'utf8'));
  const readme = await readFile(path.join(patternRoot, 'README.md'), 'utf8');
  // Drop the duplicated top heading and intro paragraph (the page has its own
  // h1 and summary from pattern.json) and the trailing "## States" section
  // (states are rendered from pattern.json instead).
  const readmeBody = readme
    .replace(/^# .*?\n\n.*?\n\n/s, '')
    .replace(/\n## States\n[\s\S]*$/, '\n');
  return [
    {
      name: raw.name,
      summary: raw.summary,
      components: (raw.components ?? []).map((tag) => byTag.get(tag) ?? { tag }),
      landmarks: raw.landmarks ?? [],
      a11y: raw.a11y ?? [],
      states: raw.states ?? [],
      readmeHtml: markdownToHtml(readmeBody),
      slug: 'permit-journey',
      href: `/patterns/${raw.name.toLowerCase().replace(/\s+/g, '-')}/`,
      storybookHref: storybookDocUrl('patterns', 'Permit Journey'),
    },
  ];
}
