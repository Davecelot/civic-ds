import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoPattern, headings, landmarks, outlineProblems } from '../../helpers/patterns';

// Story ids follow the Patterns/Municipal Site title and the story exports.
const PAGES = [
  'home',
  'services',
  'news',
  'news-article',
  'council',
  'contact',
  'accessibility-statement',
  'search',
  'confirmation',
  'not-found',
  'server-error',
] as const;
const id = (page: string) => `patterns-municipal-site--${page}`;
// The first custom element to wait for: home has no Typography (its h1 is on the band).
const FIRST: Record<string, string> = {
  home: 'civic-item',
  confirmation: 'civic-illustration',
  'not-found': 'civic-illustration',
  'server-error': 'civic-button',
};
const first = (page: string) => FIRST[page] ?? 'civic-typography';

test.describe('Municipal site pattern', () => {
  for (const name of PAGES) {
    for (const mode of ['light', 'dark'] as const) {
      test(`${name} (${mode}): one h1, sound outline, landmarks and no axe violations`, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await gotoPattern(page, id(name), first(name), mode);
        expect(outlineProblems(await headings(page))).toEqual([]);
        const roles = (await landmarks(page)).map((l) => l.role);
        for (const role of ['banner', 'main', 'contentinfo', 'navigation']) expect(roles).toContain(role);
        expect(await axeViolations(page, 'div.ms-site')).toEqual([]);
      });
    }
  }

  test('every page carries the demonstration notice inside the banner', async ({ page }) => {
    for (const name of PAGES) {
      await gotoPattern(page, id(name), first(name));
      await expect(page.locator('header.ms-header .ms-demo')).toContainText('not an official website');
    }
  });

  test('the main navigation marks the current page, and News stays current on an article', async ({ page }) => {
    await gotoPattern(page, id('council'), 'civic-typography');
    await expect(page.locator('.ms-nav a[aria-current="page"]')).toHaveText('Council');
    await gotoPattern(page, id('news-article'), 'civic-typography');
    await expect(page.locator('.ms-nav a[aria-current="page"]')).toHaveText('News');
  });

  test('decorative brand artwork is hidden from assistive technology', async ({ page }) => {
    await gotoPattern(page, id('home'), 'civic-item');
    const exposed = await page.locator('.ms-site svg:not([aria-hidden="true"])').count();
    expect(exposed).toBe(0);
  });

  test('home and contact reflow at 320px without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const name of ['home', 'contact']) {
      await gotoPattern(page, id(name), first(name));
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, name).toBeLessThanOrEqual(0);
    }
  });

  test('the contact form labels every field and sends nothing', async ({ page }) => {
    await gotoPattern(page, id('contact'), 'civic-input');
    for (const label of ['Full name', 'Email address', 'Topic', 'Message']) {
      // Not exact: required fields add a visible marker after the label text.
      await expect(page.getByLabel(label).first()).toBeVisible();
    }
    const before = page.url();
    await page.locator('form.ms-form civic-button[type="submit"]').click();
    expect(page.url()).toBe(before);
  });

  test('services offer one taxonomy: each topic names a section heading, with no second category nav', async ({ page }) => {
    await gotoPattern(page, id('services'), 'civic-illustration');
    await expect(page.locator('nav[aria-label="Service categories"]')).toHaveCount(0);
    const sections = page.locator('civic-typography[kind="h2"][id]');
    expect(await sections.count()).toBeGreaterThan(0);
    for (const section of await sections.all()) {
      const id = (await section.getAttribute('id'))!;
      await expect(page.locator(`.ms-directory__item a[href="#${id}"]`)).toHaveText((await section.textContent())!.trim());
    }
  });

  test('the service directory shows pictograms outside its links (L1)', async ({ page }) => {
    await gotoPattern(page, id('services'), 'civic-illustration');
    const items = page.locator('.ms-directory__item');
    expect(await items.count()).toBeGreaterThan(0);
    for (const item of await items.all()) {
      await expect(item.locator('civic-illustration[asset^="pictogram/"]')).toHaveCount(1);
      await expect(item.locator('a civic-illustration')).toHaveCount(0);
    }
  });

  test('news cards use civic-card-media: a credited photo, or the news-placeholder spot (never the motif)', async ({ page }) => {
    await gotoPattern(page, id('news'), 'civic-typography');
    expect(await page.locator('.ms-cards civic-card-media[ratio="16/9"]').count()).toBe(4);
    await expect(page.locator('.ms-cards civic-card-media picture source[type="image/avif"]')).toHaveCount(2);
    await expect(page.locator('.ms-cards civic-card-media [slot="credit"]').first()).toContainText('CC0');
    await expect(page.locator('.ms-cards civic-card-media civic-illustration[asset="spot/news-placeholder"]')).toHaveCount(2);
    expect(await page.locator('.ms-cards civic-card-media:empty').count()).toBe(0);
  });

  test('the confirmation is the one arrival on its page, and instant under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoPattern(page, id('confirmation'), 'civic-illustration');
    await expect(page.locator('.ms-arrive')).toHaveCount(1);
    expect(await page.locator('.ms-arrive').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('the home hero carries the one stone-course edge, over a credited photo', async ({ page }) => {
    await gotoPattern(page, id('home'), 'civic-item');
    await expect(page.locator('.civic-stone-edge')).toHaveCount(1);
    await expect(page.locator('.ms-hero-photo .ms-credit')).toContainText('Wikimedia Commons');
    const mask = await page.locator('.ms-hero').evaluate((el) => getComputedStyle(el, '::after').maskImage);
    expect(mask).not.toBe('none');
  });
});
