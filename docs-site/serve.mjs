#!/usr/bin/env node
/** Tiny zero-dependency static server for the built docs site. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '').replace(/\/+$/, '');
    let file = path.join(dist, rel === '' ? 'index.html' : rel);
    try {
      await readFile(file);
    } catch {
      file = path.join(file, 'index.html');
    }
    if (!file.startsWith(dist)) throw new Error('forbidden');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    // The site's own 404 page, with the status a crawler or a test expects.
    try {
      const page = await readFile(path.join(dist, '404.html'));
      res.writeHead(404, { 'Content-Type': types['.html'] });
      res.end(page);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  }
});

const port = Number(process.env.PORT) || 4173;
server.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log(`Docs site: http://localhost:${port}/ (Storybook default: http://localhost:6006/)`);
});
