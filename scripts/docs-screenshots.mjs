#!/usr/bin/env node
/* global document, customElements -- the page.evaluate callbacks run in the browser */
/**
 * Screenshots of the expression-layer docs pages (SB-0137 evidence): light, dark, 320px and RTL.
 * Usage: node scripts/docs-screenshots.mjs <base-url> <out-dir> [page-filter]
 * Needs a running docs server (npm run docs:preview) and the Playwright Chromium (npm run test:install).
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const [base = 'http://localhost:4173', out = 'screenshots', filter = ''] = process.argv.slice(2);

const PAGES = [
  ['home', '/'],
  ['motion', '/foundations/motion/'],
  ['illustration', '/foundations/illustration/'],
  ['imagery', '/foundations/imagery/'],
  ['404', '/no-such-page/'],
  ['service-patterns', '/patterns/service-patterns/'],
  ['showcase-home', '/showcase/'],
  ['showcase-news', '/showcase/news/'],
  ['showcase-services', '/showcase/services/'],
  ['showcase-search', '/showcase/search/'],
  ['showcase-confirmation', '/showcase/confirmation/'],
  ['showcase-not-found', '/showcase/not-found/'],
  ['showcase-server-error', '/showcase/server-error/'],
  ['showcase-article', '/showcase/news-article/'],
];

const VARIANTS = [
  { name: 'light', width: 1280, theme: 'light' },
  { name: 'dark', width: 1280, theme: 'dark' },
  { name: '320', width: 320, theme: 'light' },
  { name: 'rtl', width: 1280, theme: 'light', dir: 'rtl' },
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const variant of VARIANTS) {
  const context = await browser.newContext({ viewport: { width: variant.width, height: 900 }, reducedMotion: 'reduce' });
  await context.addInitScript((theme) => {
    try {
      localStorage.setItem('civic-docs-theme', theme);
    } catch {
      // ignore
    }
  }, variant.theme);
  const page = await context.newPage();
  for (const [name, url] of PAGES) {
    if (filter && !name.includes(filter)) continue;
    await page.goto(base + url, { waitUntil: 'networkidle' });
    if (variant.dir) await page.evaluate((dir) => document.documentElement.setAttribute('dir', dir), variant.dir);
    await page.evaluate(async () => {
      await customElements.whenDefined('civic-illustration');
      const pending = [...document.querySelectorAll('*')].flatMap((el) => el.updateComplete ?? []);
      await Promise.all(pending);
      await document.fonts.ready;
      // Load lazy images before the full-page capture.
      for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
      await Promise.all([...document.images].map((img) => img.decode().catch(() => null)));
      await new Promise((resolve) => setTimeout(resolve, 300));
    });
    const file = path.join(out, `${name}-${variant.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
  await context.close();
}
await browser.close();
