import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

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

export async function loadPatterns() {
  const raw = JSON.parse(
    await readFile(path.join(root, 'src', 'patterns', 'permit-journey', 'pattern.json'), 'utf8'),
  );
  return [
    {
      name: raw.name,
      summary: raw.summary,
      components: raw.components ?? [],
      href: storybookDocUrl('patterns', 'Permit Journey'),
    },
  ];
}
