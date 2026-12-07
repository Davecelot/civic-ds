import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';

// Story ids follow the Patterns/Report a Problem title and the story exports.
const OVERVIEW = 'patterns-report-a-problem--service-overview';
const CATEGORY = 'patterns-report-a-problem--category';
const LOCATION = 'patterns-report-a-problem--location';
const DETAILS = 'patterns-report-a-problem--details';
const UPLOAD_ERROR = 'patterns-report-a-problem--details-upload-error';
const CONTACT = 'patterns-report-a-problem--contact';
const REVIEW = 'patterns-report-a-problem--review';
const CONFIRMATION = 'patterns-report-a-problem--confirmation';
const TRACKING = 'patterns-report-a-problem--tracking';
const PAUSED = 'patterns-report-a-problem--paused';

// Every page story of the pattern; used for the one-h1/one-main sweep.
const ALL_STORIES = [
  OVERVIEW,
  CATEGORY,
  LOCATION,
  DETAILS,
  UPLOAD_ERROR,
  CONTACT,
  REVIEW,
  CONFIRMATION,
  TRACKING,
  PAUSED,
] as const;

test.describe('Report a Problem pattern', () => {
  for (const story of ALL_STORIES) {
    test(`story ${story} has exactly one h1 and one main, and passes axe`, async ({ page }) => {
      await page.setViewportSize({ width: 1024, height: 900 });
      await gotoStory(page, story, 'civic-typography');
      expect(await page.locator('main').count()).toBe(1);
      expect(await page.locator('main h1').count()).toBe(1);
      expect(await axeViolations(page, 'main')).toEqual([]);
    });
  }

  test('the overview carries the service-content anatomy and the page ending', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, OVERVIEW, 'civic-typography');
    // Anatomy sections in order: purpose, what happens next, requirements,
    // processing time — plus the urgent-problem danger notice.
    const h2 = await page.locator('main civic-typography[kind="h2"]').allTextContents();
    expect(h2).toEqual(
      expect.arrayContaining([
        'What you can report',
        'What happens next',
        'What you need',
        'Processing time',
      ]),
    );
    await expect(page.locator('main civic-alert[role="alert"]')).toContainText(/emergency/i);
    // The fixed page ending: contact/help → related services → feedback →
    // last-updated → demo notice.
    await expect(page.locator('main civic-card').filter({ hasText: 'Need help with this form?' })).toBeVisible();
    await expect(page.locator('main section[aria-label="Related services"] civic-item[href]')).not.toHaveCount(0);
    expect(await page.locator('main civic-radio-group[name="page-feedback"] civic-radio-group-item').count()).toBe(3);
    await expect(page.locator('main').getByText(/Last updated:/)).toBeVisible();
    await expect(page.locator('main').getByText(/every name.*is invented/i)).toBeVisible();
  });

  test('the category page lists every demo category as a linked row', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await gotoStory(page, CATEGORY, 'civic-typography');
    expect(await page.locator('main .report-issue__categories a').count()).toBe(6);
    await expect(page.locator('main .report-issue__categories a').first()).toContainText('Roads and pavements');
  });

  test('the raw file input is labelled through the Field wiring', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, DETAILS, 'civic-typography');
    // Component controls get their labels inside their own shadow roots; the
    // axe sweep above covers them. The raw file input is wired by the Field:
    // aria-labelledby points at a light-DOM element with visible text.
    const labelled = await page.evaluate(() => {
      const input = document.querySelector('main input[type="file"]');
      if (!input) return 'missing';
      const ids = (input.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean);
      if (!ids.length) return 'no aria-labelledby';
      const root = input.getRootNode() as Document;
      for (const id of ids) {
        const el = root.getElementById(id);
        if (el?.checkVisibility() && el.textContent?.trim()) return 'ok';
      }
      return 'labelled by an empty element';
    });
    expect(labelled).toBe('ok');
  });

  test('the photo upload is a labelled native file input with clear selected messaging', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, DETAILS, 'civic-typography');
    const upload = page.locator('main input[type="file"]');
    await expect(upload).toBeVisible();
    await expect(upload).toBeEnabled();
    // The field names the control, and the selected/none status is text.
    const field = page.locator('main civic-field.report-issue__upload');
    await expect(field.locator('civic-field-label')).toContainText(/Add a photo/);
    await expect(field.locator('civic-badge')).toContainText(/selected/i);
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the upload-error state shows a danger alert and a readable field error', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, UPLOAD_ERROR, 'civic-typography');
    await expect(page.locator('main civic-alert[role="alert"]')).toBeVisible();
    const field = page.locator('main civic-field.report-issue__upload');
    await expect(field.locator('civic-field-error')).toContainText(/could not be uploaded|Try again/i);
    await expect(field.locator('civic-badge')).toContainText(/No photo selected/);
    // The file control stays aria-invalid via the Field error state.
    await expect(page.locator('main input[type="file"]')).toHaveAttribute('aria-invalid', 'true');
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the review page gives every Change action a distinct accessible name', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, REVIEW, 'civic-summary-list');
    const changes = page.locator('main civic-summary-list-row civic-button[aria-label^="Change your answer to"]');
    const count = await changes.count();
    expect(count).toBeGreaterThanOrEqual(8);
    const names = new Set<string>();
    for (let i = 0; i < count; i += 1) {
      const text = await changes.nth(i).getAttribute('aria-label');
      expect(text, `row ${i}`).toMatch(/^Change your answer to/);
      names.add(text ?? '');
    }
    expect(names.size).toBe(count);
  });

  test('the confirmation page shows the reference and links to tracking', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await gotoStory(page, CONFIRMATION, 'civic-typography');
    await expect(page.locator('main civic-alert').first()).toContainText('RP-2026-0387');
    await expect(page.locator('main a[href="#tracking"]').first()).toBeVisible();
    // The stepper is fully completed.
    expect(await page.locator('main civic-stepper-step[state="completed"]').count()).toBe(6);
  });

  test('the tracking page shows the current status and a captioned history table', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, TRACKING, 'civic-typography');
    await expect(page.locator('main civic-badge').first()).toContainText('Action under way');
    const caption = page.locator('main civic-table-caption');
    await expect(caption).toContainText(/Report history/);
    expect(await page.locator('main civic-table-row').count()).toBe(4); // header + 3 history rows
  });

  test('the paused state disables submit with the reason readable', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await gotoStory(page, PAUSED, 'civic-typography');
    const submit = page.locator('main civic-button button').first();
    await expect(submit).toBeDisabled();
    // The reason is readable in the danger alert and the dedicated section.
    await expect(page.locator('main civic-alert[role="alert"]')).toContainText(/paused/i);
    await expect(page.locator('main').getByText(/at capacity/i)).toBeVisible();
    // Tracking stays reachable while paused.
    await expect(page.locator('main a[href="#tracking"]').first()).toBeVisible();
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('form pages reflow at 320px without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const story of [CATEGORY, DETAILS, UPLOAD_ERROR, REVIEW, TRACKING]) {
      await gotoStory(page, story, 'civic-typography');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, story).toBeLessThanOrEqual(0);
    }
  });
});
