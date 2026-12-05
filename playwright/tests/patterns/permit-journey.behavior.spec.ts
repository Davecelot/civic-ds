import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';

// Story ids follow the Patterns/Permit Journey title and the story exports.
const HOME = 'patterns-permit-journey--home';
const DISCOVERY = 'patterns-permit-journey--discovery';
const NO_RESULTS = 'patterns-permit-journey--discovery-no-results';
const DETAIL = 'patterns-permit-journey--service-detail';
const DETAIL_AVAILABLE = 'patterns-permit-journey--service-detail-available';

const visibleRows = async (page: Page) =>
  page.locator('main civic-item-group.permit-journey__results > civic-item:not([hidden])').count();

test.describe('Permit Journey pattern', () => {
  test('home shows one h1, the notice, top tasks and category cards', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await gotoStory(page, HOME, 'civic-typography');
    expect(await page.locator('main h1').count()).toBe(1);
    await expect(page.locator('main civic-alert').first()).toBeVisible();
    // Top tasks are linked rows; every card links into discovery.
    await expect(page.locator('main civic-item[href]').first()).toBeVisible();
    expect(await page.locator('main civic-card').count()).toBeGreaterThanOrEqual(1);
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('home reflows at 320px without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await gotoStory(page, HOME, 'civic-typography');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('discovery filters results and shows the empty state when nothing matches', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await gotoStory(page, DISCOVERY, 'civic-typography');
    expect(await visibleRows(page)).toBe(8);
    await expect(page.locator('main civic-empty.permit-journey__empty')).toBeHidden();

    // The search matches name, description and keywords in the demo data.
    const search = page.locator('main civic-input.permit-journey__search input');
    await search.fill('pruning');
    expect(await visibleRows(page)).toBe(1);

    // Clearing the query and picking a category filters again.
    await search.fill('');
    const category = page.locator('main civic-native-select.permit-journey__category select');
    await category.selectOption('building');
    expect(await visibleRows(page)).toBe(2);
    await expect(page.locator('main civic-empty.permit-journey__empty')).toBeHidden();

    // A search that matches nothing with a category filter shows the Empty state.
    await search.fill('zzz no match');
    expect(await visibleRows(page)).toBe(0);
    await expect(page.locator('main civic-empty.permit-journey__empty')).toBeVisible();

    // Exactly one pagination link is the current page.
    expect(await page.locator('main civic-pagination-link[active]').count()).toBe(1);
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the no-results story starts empty and recovers when the search clears', async ({ page }) => {
    await gotoStory(page, NO_RESULTS, 'civic-empty');
    await expect(page.locator('main civic-empty.permit-journey__empty')).toBeVisible();
    expect(await visibleRows(page)).toBe(0);
    await page.locator('main civic-input.permit-journey__search input').fill('');
    expect(await visibleRows(page)).toBe(8);
    await expect(page.locator('main civic-empty.permit-journey__empty')).toBeHidden();
  });

  test('service detail shows breadcrumbs, tabs with keyboard support, the fee table and the disabled apply', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, DETAIL, 'civic-typography');
    // Breadcrumb: two links then the current page.
    expect(await page.locator('main civic-breadcrumb-link[href]').count()).toBe(2);
    await expect(page.locator('main civic-breadcrumb-page')).toHaveText(/permit/i);
    // Danger notice for the paused service, and the apply button says why it is off.
    await expect(page.locator('main civic-alert[role="alert"]')).toBeVisible();
    await expect(page.locator('main civic-card-footer civic-button button').first()).toBeDisabled();

    // Tabs: keyboard activation moves to the next panel.
    const selected = page.locator('main civic-tabs-trigger').filter({ has: page.locator('button[aria-selected="true"]') });
    await expect(selected).toHaveText('Overview');
    await selected.focus();
    await page.keyboard.press('ArrowRight');
    const next = page.locator('main civic-tabs-trigger').filter({ has: page.locator('button[aria-selected="true"]') });
    await expect(next).toHaveText('Requirements');

    // The fee table is in its own panel and is named by its caption.
    await page.keyboard.press('ArrowRight'); // to Fees
    await page.keyboard.press('ArrowRight'); // wraps back to Overview
    await expect(page.locator('main civic-tabs-trigger').filter({ has: page.locator('button[aria-selected="true"]') })).toHaveText('Overview');
    await page.locator('main civic-tabs-trigger[value="fees"]').click();
    await expect(page.locator('main civic-table-caption')).toBeVisible();
    expect(await page.locator('main civic-table-row').count()).toBeGreaterThanOrEqual(4);

    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the available permit enables the apply button and uses an informational notice', async ({ page }) => {
    await gotoStory(page, DETAIL_AVAILABLE, 'civic-typography');
    await expect(page.locator('main civic-alert[role="alert"]')).toHaveCount(0);
    await expect(page.locator('main civic-card-footer civic-button button').first()).toBeEnabled();
    expect(await axeViolations(page, 'main')).toEqual([]);
  });
});
