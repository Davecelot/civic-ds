import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoPattern, headings, landmarks, outlineProblems } from '../../helpers/patterns';

// Story ids follow the Patterns/Municipal Site title and the story exports.
const PAGES = [
  'home',
  'services',
  'news',
  'news-2',
  'news-article',
  'news-article-2',
  'news-article-3',
  'news-article-4',
  'news-article-5',
  'news-article-6',
  'news-article-7',
  'news-article-8',
  'news-article-9',
  'news-article-10',
  'council',
  'documents',
  'civil',
  'waste',
  'mairie',
  'portal',
  'associations',
  'heritage',
  'contact',
  'accessibility',
  'search',
  'confirmation',
  'not-found',
  'server-error',
] as const;
const id = (page: string) => `patterns-municipal-site--${page}`;
// The first custom element to wait for: home has no Typography (its h1 is on the band).
const FIRST: Record<string, string> = {
  home: 'civic-item',
  portal: 'civic-input',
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
    for (const name of ['home', 'contact', 'portal', 'associations', 'heritage', 'services', 'civil', 'mairie', 'news', 'waste']) {
      await gotoPattern(page, id(name), first(name));
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, name).toBeLessThanOrEqual(0);
    }
  });

  test('the waste page shows its calendar and pictograms outside its links (L1)', async ({ page }) => {
    await gotoPattern(page, id('waste'), 'civic-typography');
    await expect(page.locator('civic-table-caption')).toContainText('What goes out, on which day');
    const items = page.locator('section[aria-labelledby="ms-waste-centres"] civic-item');
    expect(await items.count()).toBe(3);
    for (const item of await items.all()) {
      await expect(item.locator('civic-illustration[asset="pictogram/waste"]')).toHaveCount(1);
      await expect(item.locator('a civic-illustration')).toHaveCount(0);
    }
  });

  test('the documents page lists published documents and notices, with a demo filter and empty panel', async ({ page }) => {
    await gotoPattern(page, id('documents'), 'civic-typography');
    await expect(page.locator('civic-table-caption')).toContainText('Documents published');
    expect(await page.locator('civic-table-body civic-table-row').count()).toBe(6);
    await expect(page.getByLabel('Filter by type')).toBeVisible();
    await expect(page.locator('civic-empty civic-illustration[asset="spot/no-results"]')).toHaveCount(1);
    const notices = page.locator('section[aria-labelledby="ms-documents-notices"] civic-item');
    expect(await notices.count()).toBe(3);
    for (const notice of await notices.all()) {
      await expect(notice.locator('civic-illustration[asset="pictogram/document"]')).toHaveCount(1);
      await expect(notice.locator('a civic-illustration')).toHaveCount(0);
      await expect(notice.locator('time')).toHaveCount(1);
    }
  });

  test('the civil page frames état civil at the counter and reuses the nearby services', async ({ page }) => {
    await gotoPattern(page, id('civil'), 'civic-typography');
    const items = page.locator('section[aria-labelledby="ms-civil-steps"] civic-item');
    expect(await items.count()).toBe(5);
    await expect(items.first().locator('civic-item-title')).toContainText('Declare a birth');
    const alert = page.locator('civic-alert');
    await expect(alert).toContainText('service-public.fr');
    await expect(alert).toContainText('(demo link)');
    await expect(page.locator('section[aria-labelledby="ms-civil-domicile"]')).toContainText('Gendarmerie and bureau de poste');
  });

  test('the home page opens with a dated, demo weather-alert banner', async ({ page }) => {
    await gotoPattern(page, id('home'), 'civic-item');
    const banner = page.locator('civic-alert[feedback="danger"][layout="banner"]');
    // The component decides the role from feedback: danger announces as role=alert.
    await expect(banner).toHaveAttribute('role', 'alert');
    await expect(banner).toContainText('Verglas warning above 700 m');
    await expect(banner).toContainText('17 December 2026');
    await expect(banner).toContainText('demonstration');
    // L1 pictogram outside the link; the banner is never dismissible (no dismiss affordance exists).
    await expect(banner.locator('civic-illustration[asset="pictogram/news"]')).toHaveCount(1);
    await expect(banner.locator('civic-illustration[aria-hidden="true"]')).toHaveCount(1);
    await expect(banner.locator('a civic-illustration')).toHaveCount(0);
    await expect(banner.locator('civic-alert-action a')).toContainText('Read the details');
    await expect(banner.locator('civic-alert-action a')).toHaveAttribute('href', '#services');
    // The banner content aligns with the shared .ms-wrap edges while the band stays full-bleed.
    const viewport = await page.evaluate(() => document.documentElement.clientWidth);
    expect(await page.locator('.ms-alert-band').evaluate((el) => el.getBoundingClientRect().width)).toBe(viewport);
    const wrapEdges = await page.locator('.ms-header .ms-wrap').evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const padding = getComputedStyle(el);
      return {
        left: rect.left + parseFloat(padding.paddingLeft),
        right: rect.right - parseFloat(padding.paddingRight),
      };
    });
    const iconEdge = await banner.locator('civic-illustration[slot="icon"]').boundingBox();
    const actionEdge = await banner.locator('civic-alert-action a').boundingBox();
    expect(iconEdge!.x).toBeGreaterThanOrEqual(wrapEdges.left - 2);
    expect(actionEdge!.x + actionEdge!.width).toBeLessThanOrEqual(wrapEdges.right + 2);
    // At 320px the banner wraps (the action may drop below) without forcing horizontal overflow.
    await page.setViewportSize({ width: 320, height: 700 });
    const overflow = await banner.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(banner.locator('civic-alert-action a')).toBeVisible();
  });

  test('the news listing spreads over two pages, and every card links to its own article', async ({ page }) => {
    await gotoPattern(page, id('news'), 'civic-typography');
    await expect(page.locator('.ms-cards civic-card')).toHaveCount(4);
    await expect(page.locator('civic-pagination-link[active]')).toHaveText('1');
    await expect(page.locator('civic-pagination-next')).toHaveCount(1);
    await expect(page.locator('civic-pagination-previous')).toHaveCount(0);
    await gotoPattern(page, id('news-2'), 'civic-typography');
    await expect(page.locator('.ms-cards civic-card')).toHaveCount(6);
    await expect(page.locator('civic-pagination-link[active]')).toHaveText('2');
    await expect(page.locator('civic-pagination-previous')).toHaveCount(1);
    await expect(page.locator('civic-pagination-next')).toHaveCount(0);
  });

  test('the ten news cards on both listing pages link to their own article pages', async ({ page }) => {
    await gotoPattern(page, id('news'), 'civic-typography');
    const hrefs = await page.locator('.ms-cards .ms-card__link').evaluateAll((links) => links.map((l) => (l as HTMLAnchorElement).hash));
    expect(hrefs).toEqual(['#news-article', '#news-article-2', '#news-article-3', '#news-article-4']);
    await gotoPattern(page, id('news-2'), 'civic-typography');
    const hrefs2 = await page.locator('.ms-cards .ms-card__link').evaluateAll((links) => links.map((l) => (l as HTMLAnchorElement).hash));
    expect(hrefs2).toEqual(['#news-article-5', '#news-article-6', '#news-article-7', '#news-article-8', '#news-article-9', '#news-article-10']);
  });

  test('the portal signs in to nothing: labelled fields, a remember-me box and static failed state', async ({ page }) => {
    await gotoPattern(page, id('portal'), 'civic-input');
    for (const label of ['Email address', 'Password', 'Remember me on this device']) {
      // Not exact: required fields add a visible marker after the label text.
      await expect(page.getByLabel(label).first()).toBeVisible();
    }
    await expect(page.locator('civic-alert')).toContainText('nothing is sent and nothing is checked');
    // The failed state is a second static panel: summary links point at the labelled fields.
    const summary = page.locator('civic-error-summary');
    await expect(summary).toBeVisible();
    const links = summary.locator('a');
    expect(await links.count()).toBe(2);
    await expect(links.first()).toHaveAttribute('href', '#portal-failed-email');
    await expect(page.locator('#portal-failed-email')).toBeVisible();
    const before = page.url();
    await page.locator('form.ms-form civic-button[type="submit"]').first().click();
    expect(page.url()).toBe(before);
  });

  test('the associations page lists eight invented associations with contact points', async ({ page }) => {
    await gotoPattern(page, id('associations'), 'civic-typography');
    const items = page.locator('section[aria-labelledby="ms-associations-list"] civic-item');
    expect(await items.count()).toBe(8);
    await expect(items.first().locator('civic-item-title')).toContainText('Comité des fêtes');
    for (const item of await items.all()) {
      await expect(item.locator('.ms-meta')).toContainText('Contact');
      await expect(item.locator('civic-illustration[asset^="pictogram/"]')).toHaveCount(1);
      await expect(item.locator('a civic-illustration')).toHaveCount(0);
    }
    await expect(page.locator('main .ms-stack > civic-typography').first()).toContainText('fictional person');
  });

  test('the heritage page shows its sites and woods, with pictograms outside its links', async ({ page }) => {
    await gotoPattern(page, id('heritage'), 'civic-typography');
    const sites = page.locator('section[aria-labelledby="ms-heritage-see"] civic-item');
    expect(await sites.count()).toBe(2);
    await expect(sites.first().locator('civic-item-title')).toContainText('Église Saint-Oradour');
    await expect(sites.first().locator('civic-illustration[asset="pictogram/church"]')).toHaveCount(1);
    await expect(sites.nth(1)).toContainText('Randonneurs du Chemin du Chanvre');
    const woods = page.locator('section[aria-labelledby="ms-heritage-woods"] civic-item');
    expect(await woods.count()).toBe(2);
    await expect(woods.first().locator('civic-illustration[asset="pictogram/forest"]')).toHaveCount(1);
    await expect(woods.nth(1).locator('civic-illustration[asset="pictogram/permit"]')).toHaveCount(1);
    await expect(woods.first()).toContainText('Thirty-eight per cent');
    await expect(woods.nth(1)).toContainText('15 January');
    for (const item of [...(await sites.all()), ...(await woods.all())]) {
      await expect(item.locator('a civic-illustration')).toHaveCount(0);
    }
    await expect(page.locator('civic-alert').first()).toContainText('invented for the demonstration');
  });

  test('the mairie page lists who to contact for what and reuses the nearby services', async ({ page }) => {
    await gotoPattern(page, id('mairie'), 'civic-typography');
    const items = page.locator('section[aria-labelledby="ms-mairie-who"] civic-item');
    expect(await items.count()).toBe(5);
    await expect(items.first().locator('civic-item-title')).toContainText('Civil status');
    await expect(page.locator('.ms-aside')).toContainText('Gendarmerie and bureau de poste');
    await expect(page.locator('.ms-aside')).toContainText('déchèteries');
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
      // The tabs block's own heading is not a category the directory points at.
      // Nor is the "Browse by topic" section head above the directory itself.
      if (id === 'ms-categories-title' || id === 'ms-topics-title') continue;
      await expect(page.locator(`.ms-directory__item a[href="#${id}"]`)).toHaveText((await section.textContent())!.trim());
    }
  });

  test('the services categories are vertical tabs: one panel at a time, activated by keyboard', async ({ page }) => {
    await gotoPattern(page, id('services'), 'civic-illustration');
    const tabs = page.locator('.ms-cattabs');
    expect(await tabs.locator('civic-tabs-trigger').count()).toBeGreaterThanOrEqual(4);
    await expect(tabs.locator('civic-tabs-trigger').first()).toHaveAttribute('data-state', 'active');
    // Automatic activation: an arrow key moves focus and selects the next tab (tabs contract).
    await tabs.locator('civic-tabs-trigger').first().focus();
    await page.keyboard.press('ArrowDown');
    const second = tabs.locator('civic-tabs-trigger').nth(1);
    await expect(second).toHaveAttribute('data-state', 'active');
    const panelValue = (await second.getAttribute('value'))!;
    await expect(tabs.locator(`civic-tabs-content[value="${panelValue}"]`)).toBeVisible();
    await expect(tabs.locator('civic-tabs-content').first()).toBeHidden();
    for (const trigger of await tabs.locator('civic-tabs-trigger').all()) {
      await expect(trigger).toContainText(/\S/);
    }
  });

  test('the waste calendar details and the contact confirmation preview open and close as named dialogs', async ({ page }) => {
    await gotoPattern(page, id('waste'), 'civic-typography');
    const calendar = page.locator('section[aria-labelledby="ms-waste-calendar"] civic-dialog');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await calendar.locator('civic-dialog-trigger civic-button').click();
    const open = page.getByRole('dialog', { name: 'How the collection calendar works' });
    await expect(open).toBeVisible();
    await expect(calendar.locator('civic-dialog-content')).toContainText('communauté de communes');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    await gotoPattern(page, id('contact'), 'civic-input');
    const preview = page.locator('form.ms-form civic-dialog');
    await preview.locator('civic-dialog-trigger civic-button').click();
    await expect(page.getByRole('dialog', { name: 'Message sent' })).toBeVisible();
    await expect(preview.locator('civic-dialog-content')).toContainText('SO-2026-0412');
    await preview.locator('civic-dialog-close civic-button').click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('the contact FAQ questions expand and collapse', async ({ page }) => {
    await gotoPattern(page, id('contact'), 'civic-input');
    const first = page.locator('.ms-faq civic-collapsible').first();
    const trigger = first.locator('civic-collapsible-trigger');
    await expect(trigger).toHaveAttribute('data-state', 'closed');
    await trigger.click();
    await expect(trigger).toHaveAttribute('data-state', 'open');
    await expect(first.locator('civic-collapsible-content')).toContainText('appointment');
    await trigger.click();
    await expect(trigger).toHaveAttribute('data-state', 'closed');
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
    expect(await page.locator('.ms-cards civic-card-media[ratio="4/3"]').count()).toBe(4);
    await expect(page.locator('.ms-cards civic-card-media picture source[type="image/avif"]')).toHaveCount(2);
    await expect(page.locator('.ms-cards civic-card-media [slot="credit"]').first()).toContainText('CC0');
    await expect(page.locator('.ms-cards civic-card-media civic-illustration[asset="spot/news-placeholder"]')).toHaveCount(2);
    expect(await page.locator('.ms-cards civic-card-media:empty').count()).toBe(0);
  });

  test('a directory tile for a non-default category activates its tab and reveals the heading', async ({ page }) => {
    await gotoPattern(page, id('services'), 'civic-typography');
    const tabs = page.locator('.ms-cattabs');
    const heading = page.locator('civic-typography#waste');
    // Before the click the waste heading lives in a hidden panel: only the default tab's ids resolve.
    await expect(heading).not.toBeVisible();
    // The "Waste and recycling" tile links to #waste, a heading inside a hidden civic-tabs panel.
    await page.locator('.ms-directory__link', { hasText: 'Waste and recycling' }).click();
    // The enhancement activates the matching tab through the Tabs public API and reveals the heading.
    await expect(tabs).toHaveAttribute('value', 'waste');
    await expect(tabs.locator('civic-tabs-trigger[value="waste"]')).toHaveAttribute('data-state', 'active');
    await expect(heading).toBeVisible();
    // Focus follows the target heading (tabindex=-1, programmatic only), as the Tabs focus guidance asks.
    await expect(heading).toBeFocused();
    // And the default tab's link still scrolls natively: no regression for the first category.
    await page.locator('.ms-directory__link', { hasText: 'Planning and housing' }).click();
    await expect(page.locator('civic-typography#planning')).toBeFocused();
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
