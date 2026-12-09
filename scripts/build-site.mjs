#!/usr/bin/env node
/**
 * Combined public-site build: the docs site at the root of site-dist/ and the
 * production Storybook under site-dist/storybook/ (the /storybook/ subpath).
 * It only orchestrates the existing build commands and copies their outputs,
 * so the individual builds stay authoritative: `npm run build`, `build-storybook`
 * and `docs:build` (STORYBOOK_URL=/storybook/). The production-only Vite base is
 * applied to a transient copy of `.storybook/`, leaving its test fingerprint intact.
 * Nothing is published here.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'site-dist');
const docsDist = path.join(root, 'docs-site', 'dist');
const storybookStatic = path.join(root, 'storybook-static');
// Production-only Storybook config. The authoritative `.storybook/` directory stays
// untouched so it keeps fingerprinting the same test setup used by red/green evidence.
const storybookConfig = path.join(root, '.storybook-site');

const run = (args, env = {}) => {
  const result = spawnSync('npm', args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, ...env },
  });
  if (result.status !== 0) {
    console.error(`site:build: \`npm ${args.join(' ')}\` failed.`);
    process.exit(result.status ?? 1);
  }
};

/**
 * Copy `.storybook/` into a transient production config directory and set the Vite
 * base for the `/storybook/` subpath. The CLI has no `--base` option. The copy is
 * removed after the build, so test-first evidence continues to fingerprint `.storybook/`.
 */
async function buildStorybookForSite() {
  await rm(storybookConfig, { recursive: true, force: true });
  await mkdir(storybookConfig, { recursive: true });
  for (const entry of await readdir(path.join(root, '.storybook'))) {
    await cp(path.join(root, '.storybook', entry), path.join(storybookConfig, entry));
  }
  const mainPath = path.join(storybookConfig, 'main.ts');
  const main = await readFile(mainPath, 'utf8');
  const injection = `  // site:build only: host Storybook under /storybook/. The source .storybook/ stays
  // authoritative for \`storybook dev\` and red/green evidence fingerprints.
  viteFinal: async (viteConfig) => {
    if ((viteConfig as { command?: string }).command === 'build') viteConfig.base = '/storybook/';
    return viteConfig;
  },
`;
  const exportDefault = /};\n(?:\n)?export default config;\n?$/;
  if (!exportDefault.test(main.trimEnd() + '\n')) {
    throw new Error('site:build: unexpected .storybook/main.ts shape.');
  }
  await writeFile(mainPath, main.replace(exportDefault, `${injection}};\nexport default config;\n`));
  const args = ['exec', 'storybook', '--', 'build', '-c', path.relative(root, storybookConfig), '-o', path.relative(root, storybookStatic)];
  const result = spawnSync('npm', args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  });
  if (result.status !== 0) {
    console.error('site:build: Storybook build failed.');
    process.exit(result.status ?? 1);
  }
}

try {
  console.log('site:build [1/4] library');
  run(['run', 'build']);

  console.log('site:build [2/4] Storybook (base /storybook/)');
  await buildStorybookForSite();

  console.log('site:build [3/4] docs (STORYBOOK_URL=/storybook/)');
  run(['run', 'docs:build'], { STORYBOOK_URL: '/storybook/' });

  for (const dir of [docsDist, storybookStatic]) {
    if (!existsSync(dir)) {
      console.error(`site:build: missing build output ${path.relative(root, dir)}.`);
      process.exit(1);
    }
  }

  console.log('site:build [4/4] compose site-dist/');
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  await cp(docsDist, dist, { recursive: true });
  await cp(storybookStatic, path.join(dist, 'storybook'), { recursive: true });

  const { version } = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  // Deterministic: no timestamp, only inputs that come from the source tree/CI.
  const metadata = {
    version,
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA ?? 'unknown',
  };
  await writeFile(path.join(dist, 'build-metadata.json'), `${JSON.stringify(metadata, null, 2)}\n`);

  console.log(`site:build: docs at ${path.relative(root, dist)}/, Storybook at ${path.relative(root, dist)}/storybook/`);
} finally {
  await rm(storybookConfig, { recursive: true, force: true });
}
