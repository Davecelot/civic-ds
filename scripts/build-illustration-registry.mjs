#!/usr/bin/env node
// One module per asset so a page loads only the art it shows. Only root <svg> attributes are read, so a
// commissioned set can replace the files (plan risks). Check G1 cannot see this output: `npm run check` runs --check.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(ROOT, 'brand/illustration');
const OUT = join(ROOT, 'generated/illustration');
const KINDS = { pictograms: 'pictogram', spots: 'spot' };
const HEADER = '// GENERATED from brand/illustration by scripts/build-illustration-registry.mjs. Do not edit.\n';

function entries() {
  const list = [];
  for (const [dir, kind] of Object.entries(KINDS)) {
    const folder = join(SOURCE, dir);
    if (!existsSync(folder)) continue;
    for (const file of readdirSync(folder).filter((f) => f.endsWith('.svg')).sort()) {
      const id = file.slice(0, -4);
      const svg = readFileSync(join(folder, file), 'utf8').trim();
      const root = /^<svg\b[^>]*>/.exec(svg)?.[0];
      if (!root) throw new Error(`${dir}/${file}: the file must start with an <svg> root element.`);
      const viewBox = /\sviewBox="([^"]+)"/.exec(root)?.[1];
      if (!viewBox) throw new Error(`${dir}/${file}: the root <svg> needs a viewBox.`);
      list.push({ key: `${kind}/${id}`, module: `${kind}-${id}`, kind, viewBox, flipRtl: /\sdata-flip-rtl[\s=>]/.test(root), svg });
    }
  }
  return list;
}

function build() {
  const list = entries();
  const files = new Map();
  for (const e of list) files.set(`assets/${e.module}.js`, `${HEADER}export default ${JSON.stringify(e.svg)};\n`);
  const rows = list.map(
    (e) =>
      `  ${JSON.stringify(e.key)}: { kind: ${JSON.stringify(e.kind)}, viewBox: ${JSON.stringify(e.viewBox)}, flipRtl: ${e.flipRtl}, load: () => import('./assets/${e.module}.js').then((m) => m.default) },`,
  );
  files.set('registry.js', `${HEADER}export const illustrations = Object.freeze({\n${rows.join('\n')}\n});\n`);
  files.set(
    'registry.d.ts',
    `${HEADER}export type IllustrationKind = 'pictogram' | 'spot';\nexport interface IllustrationEntry {\n  readonly kind: IllustrationKind;\n  readonly viewBox: string;\n  readonly flipRtl: boolean;\n  load(): Promise<string>;\n}\nexport declare const illustrations: Readonly<Record<string, IllustrationEntry>>;\n`,
  );
  for (const e of list) files.set(`assets/${e.module}.d.ts`, `${HEADER}declare const svg: string;\nexport default svg;\n`);
  return files;
}

const listOut = (dir = OUT, prefix = '') =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? listOut(join(dir, d.name), `${prefix}${d.name}/`) : [`${prefix}${d.name}`]))
    : [];

const files = build();
if (process.argv.includes('--check')) {
  const stale = [...files].filter(([p, text]) => !existsSync(join(OUT, p)) || readFileSync(join(OUT, p), 'utf8') !== text).map(([p]) => p);
  const extra = listOut().filter((p) => !files.has(p));
  if (stale.length || extra.length) {
    console.error(`generated/illustration is stale (${[...stale, ...extra].join(', ')}). Run npm run generate.`);
    process.exit(1);
  }
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [p, text] of files) {
    mkdirSync(dirname(join(OUT, p)), { recursive: true });
    writeFileSync(join(OUT, p), text);
  }
}
