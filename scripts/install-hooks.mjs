#!/usr/bin/env node
/**
 * Points git at .githooks/ (core.hooksPath) so the local pre-commit and
 * pre-push checks run without a hook-installing dependency. Runs on
 * `npm install` via the prepare script; a safe no-op outside a git checkout
 * (e.g. an installed tarball or a checkout without .git).
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

if (!existsSync(path.join(root, '.git'))) process.exit(0);

const result = spawnSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: root, stdio: 'inherit' });
if (result.status !== 0) {
  // Non-fatal: an unwritable git config should not break npm install.
  console.error('install-hooks: could not set core.hooksPath; run `git config core.hooksPath .githooks` manually.');
}
