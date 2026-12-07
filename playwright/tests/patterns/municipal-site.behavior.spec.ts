import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoPattern, headings, landmarks, outlineProblems } from '../../helpers/patterns';

// Story ids follow the Patterns/Municipal Site title and the story exports.
const PAGES = ['home', 'services', 'news', 'news-article', 'council', 'contact', 'accessibility-statement'] as const;
const id = (page: string) => `patterns-municipal-site--${page}`;
// The first custom element to wait for: home has no Typography (its h1 is on the band).
const first = (page: string) => (page === 'home' ? 'civic-item' : 'civic-typography');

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
});
