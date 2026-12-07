import { readFileSync } from 'node:fs';

import type { Locator, Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, axNodes } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-illustration';

const sourceViewBox = (file: string) =>
  /viewBox="([^"]+)"/.exec(readFileSync(new URL(`../../../brand/illustration/${file}`, import.meta.url), 'utf8'))![1]!;

const art = (host: Locator) => host.locator('svg[part="art"]');

const artLoaded = (host: Locator) => expect(art(host)).toHaveCount(1);

const box = async (host: Locator) => {
  const b = (await host.boundingBox())!;
  return { width: Math.round(b.width * 100) / 100, height: Math.round(b.height * 100) / 100 };
};

const inkStroke = (host: Locator) => host.locator('path.cil-k').first().evaluate((el) => getComputedStyle(el).stroke);

const setTheme = (page: Page, mode: string) => page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);

test.describe('Illustration', () => {
  test.describe('rendering', () => {
    test('inlines the pictogram svg with its source viewBox', async ({ page }) => {
      await gotoStory(page, 'components-illustration--default', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await expect(art(host)).toHaveAttribute('viewBox', sourceViewBox('pictograms/permit.svg'));
      await expect(host).toHaveAttribute('asset', 'pictogram/permit');
    });

    test('inlines a spot the same way', async ({ page }) => {
      await gotoStory(page, 'components-illustration--spot', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await expect(art(host)).toHaveAttribute('viewBox', sourceViewBox('spots/no-results.svg'));
      await expect(host.locator('circle.cil-k')).toHaveCount(1);
    });

    test('changing asset swaps the art', async ({ page }) => {
      await gotoStory(page, 'components-illustration--spot', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await host.evaluate((el) => el.setAttribute('asset', 'spot/success'));
      await expect(host.locator('path.cil-a')).toHaveCount(1);
      await expect(host.locator('circle.cil-k')).toHaveCount(0);
      await expect(art(host)).toHaveCount(1);
    });
  });

  test.describe('sizes', () => {
    test('small, medium and large follow the box tokens per kind, height from the viewBox', async ({ page }) => {
      await gotoStory(page, 'components-illustration--sizes', TAG);
      const hosts = page.locator(TAG);
      await expect(hosts).toHaveCount(6);
      const expected = [
        ['pictogram', 'small', 48],
        ['pictogram', 'medium', 64],
        ['pictogram', 'large', 96],
        ['spot', 'small', 160],
        ['spot', 'medium', 200],
        ['spot', 'large', 240],
      ] as const;
      for (const [i, [kind, size, px]] of expected.entries()) {
        const host = hosts.nth(i);
        await artLoaded(host);
        await expect(host).toHaveAttribute('size', size);
        const width = await tokenPx(host, `--civic-illustration-box-${kind}-${size}`);
        expect(width).toBe(px);
        const ratio = kind === 'pictogram' ? 1 : 160 / 240;
        const hostBox = await box(host);
        expect(hostBox.width).toBe(width);
        // Layout rounds to 1/64px, so a 3:2 height is compared to the nearest hundredth.
        expect(hostBox.height).toBeCloseTo(width * ratio, 1);
        const artBox = (await art(host).boundingBox())!;
        expect(artBox.width).toBeCloseTo(width, 1);
        expect(artBox.height).toBeCloseTo(width * ratio, 1);
      }
    });

    test('medium is the default size', async ({ page }) => {
      await gotoStory(page, 'components-illustration--default', TAG);
      const host = page.locator(TAG);
      await expect(host).toHaveAttribute('size', 'medium');
      expect((await box(host)).width).toBe(await tokenPx(host, '--civic-illustration-box-pictogram-medium'));
    });

    test('fluid follows the container width and stops at large', async ({ page }) => {
      await gotoStory(page, 'components-illustration--fluid', TAG);
      const narrow = page.getByTestId('narrow').locator(TAG);
      const wide = page.getByTestId('wide').locator(TAG);
      await artLoaded(narrow);
      await artLoaded(wide);
      expect(await box(narrow)).toEqual({ width: 120, height: 80 });
      const large = await tokenPx(wide, '--civic-illustration-box-spot-large');
      const wideBox = await box(wide);
      expect(wideBox.width).toBe(large);
      expect(wideBox.height).toBeCloseTo((large * 160) / 240, 1);
    });
  });

  test.describe('theming', () => {
    for (const mode of ['light', 'dark']) {
      test(`a spot's ink resolves to the illustration ink token in ${mode} mode`, async ({ page }) => {
        await gotoStory(page, 'components-illustration--spot', TAG);
        await setTheme(page, mode);
        const host = page.locator(TAG);
        await artLoaded(host);
        expect(await inkStroke(host)).toBe(await tokenColor(host, '--civic-illustration-ink'));
        const strong = await host.locator('path.cil-f').first().evaluate((el) => getComputedStyle(el).fill);
        expect(strong).toBe(await tokenColor(host, '--civic-illustration-fill-strong'));
      });
    }

    test('honours an override of --civic-illustration-art-ink on the host', async ({ page }) => {
      await gotoStory(page, 'components-illustration--spot', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await host.evaluate((el) => (el as HTMLElement).style.setProperty('--civic-illustration-art-ink', 'rgb(200, 0, 0)'));
      expect(await inkStroke(host)).toBe('rgb(200, 0, 0)');
    });

    test('paints no ground of its own', async ({ page }) => {
      await gotoStory(page, 'components-illustration--spot', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      const backgrounds = await host.evaluate((el) =>
        [el, ...el.shadowRoot!.querySelectorAll('*')].map((n) => getComputedStyle(n).backgroundColor),
      );
      expect(backgrounds.every((b) => b === 'rgba(0, 0, 0, 0)')).toBe(true);
    });
  });

  test.describe('accessibility', () => {
    test('decorative by default: hidden from the accessibility tree', async ({ page }) => {
      await gotoStory(page, 'components-illustration--default', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await expect(host).toHaveAttribute('aria-hidden', 'true');
      await expect(host).not.toHaveAttribute('role', /.*/);
      await expect(host).not.toHaveAttribute('aria-label', /.*/);
      const cdp = await page.context().newCDPSession(page);
      expect(await axNodes(cdp, 'image')).toEqual([]);
      expect(await axNodes(cdp, 'img')).toEqual([]);
    });

    test('with label: role img named by the label', async ({ page }) => {
      await gotoStory(page, 'components-illustration--labelled', TAG);
      const host = page.locator(TAG);
      await artLoaded(host);
      await expect(page.getByRole('img', { name: 'Application sent' })).toBeVisible();
      await expect(host).toHaveAttribute('role', 'img');
      await expect(host).toHaveAttribute('aria-label', 'Application sent');
      await expect(host).not.toHaveAttribute('aria-hidden', /.*/);
    });

    test('removing the label makes it decorative again', async ({ page }) => {
      await gotoStory(page, 'components-illustration--labelled', TAG);
      const host = page.locator(TAG);
      await host.evaluate((el) => el.removeAttribute('label'));
      await expect(host).toHaveAttribute('aria-hidden', 'true');
      await expect(page.getByRole('img')).toHaveCount(0);
    });

    for (const story of ['default', 'labelled']) {
      test(`the inner svg is hidden and never focusable (${story})`, async ({ page }) => {
        await gotoStory(page, `components-illustration--${story}`, TAG);
        const host = page.locator(TAG);
        await artLoaded(host);
        await expect(art(host)).toHaveAttribute('aria-hidden', 'true');
        await expect(art(host)).toHaveAttribute('focusable', 'false');
        await page.keyboard.press('Tab');
        const focused = await page.evaluate(() => document.activeElement?.tagName.toLowerCase() ?? null);
        expect(focused).not.toBe(TAG);
        expect(await host.evaluate((el) => el.shadowRoot!.activeElement)).toBeNull();
      });
    }
  });

  test.describe('right to left', () => {
    test('mirrors only art marked data-flip-rtl', async ({ page }) => {
      await gotoStory(page, 'components-illustration--right-to-left', TAG);
      const [marked, plain] = [page.locator(TAG).nth(0), page.locator(TAG).nth(1)];
      await artLoaded(marked);
      await artLoaded(plain);
      await art(marked).evaluate((el) => el.setAttribute('data-flip-rtl', ''));
      const transform = (host: Locator) => art(host).evaluate((el) => getComputedStyle(el).transform);
      expect(await transform(marked)).toBe('matrix(-1, 0, 0, 1, 0, 0)');
      expect(await transform(plain)).toBe('none');
      await page.locator('[dir="rtl"]').evaluate((el) => el.setAttribute('dir', 'ltr'));
      expect(await transform(marked)).toBe('none');
    });
  });

  test.describe('unknown asset', () => {
    test('renders an empty box of the requested size and warns once', async ({ page }) => {
      const warnings: string[] = [];
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'warning' && m.text().includes('pictogram/does-not-exist') && warnings.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      await gotoStory(page, 'components-illustration--unknown-asset', TAG);
      const host = page.locator(TAG);
      const size = await tokenPx(host, '--civic-illustration-box-pictogram-medium');
      expect(await box(host)).toEqual({ width: size, height: size });
      await host.evaluate((el) => (el as HTMLElement & { requestUpdate(): void }).requestUpdate());
      await page.waitForTimeout(100);
      await expect(art(host)).toHaveCount(0);
      expect(warnings).toHaveLength(1);
      expect(errors).toEqual([]);
    });
  });

  test.describe('loading', () => {
    test('the box has its final size before the asset resolves', async ({ page }) => {
      await gotoStory(page, 'components-illustration--default', TAG);
      const sizes = await page.evaluate(async () => {
        const el = document.createElement('civic-illustration') as HTMLElement & { updateComplete: Promise<unknown> };
        el.setAttribute('asset', 'spot/first-use');
        el.setAttribute('size', 'large');
        const seen: { w: number; h: number; art: boolean }[] = [];
        const record = () => {
          const r = el.getBoundingClientRect();
          seen.push({ w: r.width, h: r.height, art: !!el.shadowRoot?.querySelector('svg[part="art"]') });
        };
        document.body.append(el);
        await el.updateComplete;
        record();
        await new Promise<void>((resolve) => {
          const done = () => (el.shadowRoot!.querySelector('svg[part="art"]') ? resolve() : requestAnimationFrame(tick));
          const tick = () => {
            record();
            done();
          };
          tick();
        });
        return seen;
      });
      const last = sizes.at(-1)!;
      expect(last.art).toBe(true);
      expect(last.w).toBeGreaterThan(0);
      for (const s of sizes) expect({ w: s.w, h: s.h }).toEqual({ w: last.w, h: last.h });
    });
  });

  test.describe('axe', () => {
    for (const story of ['default', 'spot', 'labelled', 'sizes', 'fluid', 'right-to-left']) {
      test(`has no axe violations: ${story}`, async ({ page }) => {
        await gotoStory(page, `components-illustration--${story}`, TAG);
        await artLoaded(page.locator(TAG).first());
        expect(await axeViolations(page, TAG)).toEqual([]);
      });
    }

    test('has no axe violations in dark mode', async ({ page }) => {
      await gotoStory(page, 'components-illustration--labelled', TAG);
      await setTheme(page, 'dark');
      await artLoaded(page.locator(TAG));
      expect(await axeViolations(page, TAG)).toEqual([]);
    });
  });
});
