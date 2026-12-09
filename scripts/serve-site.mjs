#!/usr/bin/env node
/**
 * Tiny static server for reviewing the combined site build (site-dist/):
 * docs at the root, Storybook under /storybook/. No dependencies.
 * Env: PORT (default 4175).
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'site-dist');
const port = Number(process.env.PORT) || 4175;

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const send = (res, status, file) => {
  res.writeHead(status, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
};

if (!existsSync(dist)) {
  console.error('serve-site: site-dist/ is missing. Run `npm run site:build` first.');
  process.exit(1);
}

createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  let file = path.resolve(dist, rel);
  if (!file.startsWith(dist)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (existsSync(file)) {
    send(res, 200, file);
    return;
  }
  // Same contract as docs-site/serve.mjs: the 404 page for unknown paths.
  const notFound = path.join(dist, '404.html');
  if (existsSync(notFound)) send(res, 404, notFound);
  else res.writeHead(404).end('Not found');
}).listen(port, () => {
  console.log(`site:serve: http://localhost:${port}/ (Storybook under /storybook/)`);
});
