import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';

// The docs site and its /showcase/ are static files: these specs serve the built site
// (npm run build && npm run docs:build) with docs-site/serve.mjs, next to the Storybook server.
const root = fileURLToPath(new URL('../../../', import.meta.url));
const built = existsSync(`${root}docs-site/dist/index.html`);
let base = '';

let server: ChildProcess | undefined;

test.skip(!built, 'docs-site/dist is missing: run npm run build && npm run docs:build first');

// One server per worker, on a port of its own, polled until it answers.
// eslint-disable-next-line no-empty-pattern -- Playwright passes testInfo second; no fixtures are needed.
test.beforeAll(async ({}, info) => {
  if (!built) return;
  const port = 4600 + info.parallelIndex + 20 * (Number(process.env.SKETCHBOOK_PORT ?? 6006) % 40);
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['docs-site/serve.mjs'], { cwd: root, env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' }, stdio: 'ignore' });
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(base)).ok) return;
    } catch {
      // not listening yet
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`docs server did not start on ${base}`);
});

test.afterAll(() => {
  server?.kill();
});

const ready = async (page: Page) => {
  await page.evaluate(async () => {
    await customElements.whenDefined('civic-button');
    const pending = [...document.querySelectorAll('*')].flatMap((el) => (el as Partial<{ updateComplete: Promise<unknown> }>).updateComplete ?? []);
    await Promise.all(pending);
    // Let the one arrival finish, so axe reads final colours rather than a frame mid-fade.
    await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => null)));
  });
};

const open = async (page: Page, path: string, theme: 'light' | 'dark' = 'light') => {
  await page.addInitScript((t) => localStorage.setItem('civic-docs-theme', t), theme);
  const response = await page.goto(base + path);
  await ready(page);
  return response;
};

const PAGES = [
  '/',
  '/foundations/motion/',
  '/foundations/illustration/',
  '/foundations/imagery/',
  '/patterns/service-patterns/',
  '/no-such-page/',
  '/showcase/',
  '/showcase/news/',
  '/showcase/services/',
  '/showcase/documents/',
  '/showcase/civil/',
  '/showcase/search/',
  '/showcase/confirmation/',
  '/showcase/not-found/',
  '/showcase/server-error/',
  '/showcase/contact/',
  '/showcase/waste/',
  '/showcase/mairie/',
  '/showcase/portal/',
  '/showcase/associations/',
  '/showcase/heritage/',
];

test.describe('Docs site expression layer (SB-0137)', () => {
  for (const path of PAGES) {
    for (const theme of ['light', 'dark'] as const) {
      test(`${path} (${theme}): one h1, a main landmark and no axe violations`, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await open(page, path, theme);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('main')).toHaveCount(1);
        // The skip link sits before the landmarks on purpose.
        expect(await axeViolations(page, 'body', ['.skip-link', '.showcase-skip'])).toEqual([]);
      });
    }
  }

  test('the new foundation pages are in the navigation', async ({ page }) => {
    await open(page, '/foundations/');
    for (const href of ['/foundations/motion/', '/foundations/illustration/', '/foundations/imagery/']) {
      await expect(page.locator(`civic-sidebar-menu-button[href="${href}"]`)).toHaveCount(1);
    }
  });

  test('unknown paths get the 404 page with status 404, a way home and a way to search', async ({ page }) => {
    const response = await open(page, '/components/no-such-component/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.locator('main civic-illustration[asset="spot/not-found"]')).toHaveCount(1);
    await expect(page.locator('main civic-button[href="/"]')).toHaveCount(1);
    await page.locator('main [data-open-search]').click();
    await expect(page.locator('#docs-search')).toHaveJSProperty('open', true);
  });

  test('the home arrival plays once in 300ms on the expressive curve, and not under reduced motion', async ({ page }) => {
    await open(page, '/');
    const art = page.locator('.home-hero__art');
    const motion = () =>
      art.evaluate((el) => {
        const s = getComputedStyle(el);
        return { name: s.animationName, duration: s.animationDuration, count: s.animationIterationCount };
      });
    expect(await motion()).toEqual({ name: 'home-arrive', duration: '0.3s', count: '1' });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await motion()).name).toBe('none');
  });

  test('the showcase success panel arrives once, and is instant under reduced motion', async ({ page }) => {
    await open(page, '/showcase/confirmation/');
    const panel = page.locator('.ms-arrive');
    await expect(panel).toHaveCount(1);
    expect(await panel.evaluate((el) => [getComputedStyle(el).animationDuration, getComputedStyle(el).animationIterationCount])).toEqual(['0.3s', '1']);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await panel.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('a stone-course edge appears at most once per page', async ({ page }) => {
    for (const path of ['/', '/showcase/', '/foundations/motion/']) {
      await open(page, path);
      expect(await page.locator('.civic-stone-edge').count(), path).toBeLessThanOrEqual(1);
    }
  });

  test('photos use picture with AVIF, explicit size and lazy loading below the hero', async ({ page }) => {
    await open(page, '/showcase/news/');
    const images = page.locator('main picture img');
    expect(await images.count()).toBeGreaterThan(0);
    for (const img of await images.all()) {
      await expect(img).toHaveAttribute('width', /\d+/);
      await expect(img).toHaveAttribute('height', /\d+/);
      await expect(img).toHaveAttribute('loading', 'lazy');
      await expect(img.locator('xpath=preceding-sibling::source[@type="image/avif"]')).toHaveCount(1);
    }
    await open(page, '/showcase/');
    await expect(page.locator('.ms-hero-photo img')).not.toHaveAttribute('loading', 'lazy');
    await expect(page.locator('.ms-hero-photo .ms-credit')).toContainText('CC0, via Wikimedia Commons');
  });

  test('a code block copy button says Copied in place, keeps its width, is announced and reverts', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await open(page, '/foundations/motion/');
    const button = page.locator('main .docs-code .docs-copy').first();
    // The name carries the section so rotor users can tell code-block buttons apart, and it
    // stays the same while copying: the "Copied" state is aria-hidden and the live region
    // speaks the result once, so focused name changes never announce it twice.
    await expect(button).toHaveAccessibleName('Copy code: Reduced motion');
    const before = await button.boundingBox();
    await button.click();
    await expect(button).toHaveAccessibleName('Copy code: Reduced motion');
    expect((await button.boundingBox())?.width).toBe(before?.width);
    await expect(button).toContainText('Copied');
    await expect(button.locator('.docs-copy__done')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('#docs-announcer')).toHaveText('Copied to the clipboard');
    await expect(page.locator('#docs-announcer')).toHaveAttribute('aria-live', 'polite');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('prefers-reduced-motion');
    await expect(button).toContainText('Copy', { timeout: 4000 });
    // The stale message leaves the page shortly after it was read.
    await expect(page.locator('#docs-announcer')).toHaveText('', { timeout: 6000 });
  });

  test('typing / in a form field does not hijack typing to open search', async ({ page }) => {
    await open(page, '/components/input/');
    const field = page.getByRole('textbox', { name: 'Email address' }).first();
    await field.click();
    await expect(field).toBeFocused();
    await page.keyboard.type('/');
    await expect(field).toHaveValue('/');
    await expect(page.locator('#docs-search')).toHaveJSProperty('open', false);
    await expect(field).toBeFocused();
  });

  test('the clipboard fallback keeps keyboard focus on the copy button', async ({ page }) => {
    // The Clipboard API is the fast path; force the code through the failure branch in the browser.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
      Object.defineProperty(document, 'execCommand', { value: () => false, configurable: true });
    });
    await open(page, '/foundations/motion/');
    const button = page.locator('main .docs-code .docs-copy').first();
    await button.focus();
    await page.keyboard.press('Enter');
    // The fallback restores focus even when the copy itself fails.
    await expect(button).toBeFocused();
    await expect(page.locator('#docs-error-announcer')).toContainText('Copy failed', { timeout: 4000 });
    await expect(page.locator('#docs-announcer')).toHaveText('');
  });

  test('the page feedback turns into a thank-you in place, takes focus and is remembered locally', async ({ page }) => {
    await open(page, '/foundations/imagery/');
    const widget = page.locator('[data-feedback]');
    await widget.locator('[data-feedback-answer="yes"]').click();
    const thanks = widget.locator('.docs-feedback__thanks');
    await expect(thanks).toBeVisible();
    await expect(thanks).toBeFocused();
    await expect(widget.locator('[data-feedback-answer]').first()).toBeHidden();
    await page.reload();
    await ready(page);
    await expect(page.locator('[data-feedback] .docs-feedback__thanks')).toBeVisible();
    await expect(page.locator('[data-feedback] [data-feedback-answer]').first()).toBeHidden();
  });

  test('the home and the 404 page carry no feedback widget', async ({ page }) => {
    for (const path of ['/', '/no-such-page/']) {
      await open(page, path);
      await expect(page.locator('[data-feedback]'), path).toHaveCount(0);
    }
  });

  test('the illustration gallery lists every registry asset with a copy-to-use snippet', async ({ page }) => {
    await open(page, '/foundations/illustration/');
    expect(await page.locator('.il-gallery civic-illustration').count()).toBe(25);
    await expect(page.locator('.il-copy').first()).toHaveAttribute('data-copy', /<civic-illustration asset="pictogram\/[a-z-]+"><\/civic-illustration>/);
  });

  test('new pages reflow at 320px without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const path of ['/', '/foundations/motion/', '/foundations/illustration/', '/foundations/imagery/', '/no-such-page/', '/showcase/', '/showcase/news/', '/showcase/services/', '/showcase/civil/', '/showcase/mairie/', '/showcase/portal/', '/showcase/associations/', '/showcase/heritage/', '/showcase/confirmation/']) {
      await open(page, path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test('the showcase opens in a new tab from the sidebar, the hero link and the search, and says so', async ({ page, context }) => {
    await open(page, '/');
    const entry = page.locator('civic-sidebar-menu-button[href="/showcase/"]');
    await expect(entry).toHaveAttribute('data-new-tab', '');
    await expect(entry).toContainText('(opens in a new tab)');
    const hero = page.locator('.home-hero__link');
    await expect(hero).toHaveAttribute('target', '_blank');
    await expect(hero).toHaveAttribute('rel', /noopener/);
    await expect(hero).toContainText('(opens in a new tab)');
    const [popup] = await Promise.all([context.waitForEvent('page'), entry.click()]);
    await popup.waitForLoadState();
    expect(new URL(popup.url()).pathname).toBe('/showcase/');
    expect(new URL(page.url()).pathname).toBe('/');
    await popup.close();
    for (const item of await page.locator('civic-command-item[value="/showcase/"]').all()) await expect(item).toContainText('(opens in a new tab)');
  });

  test('the stone-course edge stays visible in dark mode, one step lighter than the band', async ({ page }) => {
    await open(page, '/', 'dark');
    const [edge, band] = await page.evaluate(() => {
      const hero = document.querySelector('.civic-stone-edge')!;
      return [getComputedStyle(hero, '::after').backgroundColor, getComputedStyle(hero).backgroundColor];
    });
    expect(edge).not.toBe(band);
  });

  test('every docs page but the welcome page shares one frame, and the footer keeps its edge', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const edges = new Set<string>();
    for (const path of ['/getting-started/', '/brand/', '/foundations/', '/foundations/illustration/', '/components/', '/components/card/', '/patterns/', '/patterns/service-patterns/', '/no-such-page/']) {
      await open(page, path);
      const box = await page.evaluate(() => {
        const main = document.querySelector('main')!.getBoundingClientRect();
        const foot = document.querySelector('.docs-footer .docs-frame')!.getBoundingClientRect();
        return `${Math.round(main.left)}-${Math.round(main.right)} footer ${Math.round(foot.left)}-${Math.round(foot.right)}`;
      });
      edges.add(box);
    }
    expect([...edges]).toHaveLength(1);
  });

  test('the search palette opens by keyboard, filters, and Enter navigates to the page', async ({ page }) => {
    await open(page, '/');
    // The slash shortcut opens it too, and Escape closes it.
    await page.keyboard.press('/');
    await expect(page.locator('#docs-search')).toHaveJSProperty('open', true);
    await expect(page.locator('#docs-search civic-command-input')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('#docs-search')).toHaveJSProperty('open', false);
    // Cmd/Ctrl+K reopens it, named on the topbar button as well.
    await page.keyboard.press('ControlOrMeta+k');
    await expect(page.locator('#docs-search')).toHaveJSProperty('open', true);
    await expect(page.locator('#docs-search civic-command-input')).toBeFocused();
    // No match: the empty state shows instead of the items.
    await page.getByRole('combobox', { name: 'Search the documentation' }).fill('zzzqqq');
    await expect(page.locator('#docs-search civic-command-empty')).toBeVisible();
    // One match: only the matching item stays visible.
    await page.getByRole('combobox', { name: 'Search the documentation' }).fill('motion');
    const items = page.locator('#docs-search civic-command-item');
    expect(await items.count()).toBeGreaterThan(1);
    await expect(items.filter({ hasText: 'Motion' })).toHaveCount(1);
    await expect(items.filter({ hasText: 'Motion' })).toBeVisible();
    await expect(items.filter({ hasText: 'Illustration' }).first()).toBeHidden();
    // Enter selects the active item and the docs site navigates there.
    await page.keyboard.press('Enter');
    await page.waitForURL('**/foundations/motion/');
    expect(new URL(page.url()).pathname).toBe('/foundations/motion/');
    await ready(page);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText('motion', { ignoreCase: true });
  });

  test('the theme toggle flips the theme in place and remembers it locally', async ({ page }) => {
    await open(page, '/', 'light');
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
    const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const light = await background();
    await page.locator('#docs-theme').click();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
    expect(await page.evaluate(() => localStorage.getItem('civic-docs-theme'))).toBe('dark');
    expect(await background()).not.toBe(light);
    await page.locator('#docs-theme').click();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
    expect(await page.evaluate(() => localStorage.getItem('civic-docs-theme'))).toBe('light');
    expect(await background()).toBe(light);
  });

  test('the sidebar collapses on a wide viewport and stays collapsed across soft navigation', async ({ page }) => {
    await open(page, '/');
    const trigger = page.locator('civic-sidebar-trigger');
    // The trigger reflects expanded as ARIA state, not an attribute.
    const expanded = (state: boolean) => page.getByRole('button', { name: 'Show or hide navigation', expanded: state });
    await expect(expanded(true)).toHaveCount(1);
    await trigger.click();
    await expect(expanded(false)).toHaveCount(1);
    await expect(page.locator('civic-sidebar')).toBeHidden();
    // Control+B (Meta+B on macOS) toggles it back.
    await page.keyboard.press('ControlOrMeta+b');
    await expect(expanded(true)).toHaveCount(1);
    await expect(page.locator('civic-sidebar')).toBeVisible();
    // Collapse again, then navigate by a footer link: the swap must not reset the panel.
    await trigger.click();
    await expect(expanded(false)).toHaveCount(1);
    await page.locator('.docs-footer nav a[href="/foundations/"]').click();
    await page.waitForURL('**/foundations/');
    await expect(expanded(false)).toHaveCount(1);
    // The swap moves focus to main, which stays focused after the panel state survived.
    await expect(page.locator('#main')).toBeFocused();
    await trigger.click();
    await expect(page.locator('civic-sidebar')).toBeVisible();
    await expect(page.locator('civic-sidebar-menu-button[href="/foundations/"]')).toHaveAttribute('active', '');
  });

  test('on a narrow viewport the sidebar opens as a drawer, closes on Escape and on navigation', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await open(page, '/');
    const trigger = page.locator('civic-sidebar-trigger');
    await trigger.click();
    // The drawer takes focus inside, so keyboard users start in the navigation.
    await expect(page.locator('civic-sidebar-header .docs-brand')).toBeFocused();
    await expect(page.getByRole('button', { name: 'Show or hide navigation', expanded: true })).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(page.getByRole('button', { name: 'Show or hide navigation', expanded: false })).toHaveCount(1);
    // A navigation closes the drawer and returns focus to the trigger.
    await trigger.click();
    await expect(page.locator('civic-sidebar-header .docs-brand')).toBeFocused();
    await page.locator('civic-sidebar-menu-button[href="/foundations/motion/"]').click();
    await page.waitForURL('**/foundations/motion/');
    // The site closes the drawer on navigation (as code, not as a link click), so focus lands on main.
    await expect(page.locator('#main')).toBeFocused();
    await expect(page.getByRole('button', { name: 'Show or hide navigation', expanded: false })).toHaveCount(1);
    await ready(page);
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test('a motion demo plays when its button is pressed and resets when the run ends', async ({ page }) => {
    await open(page, '/foundations/motion/');
    const demo = page.locator('[data-motion-demo]').first();
    const run = demo.locator('.mo-run').first();
    await expect(demo).not.toHaveAttribute('data-playing', '');
    const rest = await run.evaluate((el) => getComputedStyle(el).transform);
    await demo.locator('[data-motion-play]').click();
    await expect(demo).toHaveAttribute('data-playing', '');
    // The dot actually moves while it plays.
    await expect.poll(() => run.evaluate((el) => getComputedStyle(el).transform)).not.toBe(rest);
    // The run ends on its own and the demo resets, ready to play again.
    await expect(demo).not.toHaveAttribute('data-playing', '', { timeout: 5000 });
  });

  test('every showcase page sits in the same frame', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const edges = new Set<number>();
    for (const slug of ['', 'services/', 'news/', 'news-article/', 'council/', 'documents/', 'civil/', 'waste/', 'mairie/', 'portal/', 'associations/', 'heritage/', 'contact/', 'accessibility/', 'search/', 'confirmation/', 'not-found/', 'server-error/']) {
      await open(page, `/showcase/${slug}`);
      edges.add(await page.evaluate(() => Math.round(document.querySelector('main .ms-wrap')!.getBoundingClientRect().left)));
    }
    expect([...edges]).toHaveLength(1);
  });
});
