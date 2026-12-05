import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';

// Application-page story ids, in narrative order after the existing
// discovery/detail spec covers the first pages.
const ELIGIBILITY = 'patterns-permit-journey--eligibility';
const AUTH = 'patterns-permit-journey--auth-handoff';
const FORM = 'patterns-permit-journey--application-form';
const REVIEW = 'patterns-permit-journey--review';
const PAYMENT = 'patterns-permit-journey--payment-handoff';
const CONFIRMATION = 'patterns-permit-journey--confirmation';

const currentStep = (page: Page) =>
  page.locator('main civic-stepper-step[state="current"]').first();

const answerQuestion = async (page: Page, name: string, value: string) => {
  const item = page.locator(`main civic-radio-group[name="${name}"] civic-radio-group-item[value="${value}"]`);
  await item.focus();
  // Give delegatesFocus a beat to move focus into the shadow input.
  await page.waitForTimeout(100);
  await page.keyboard.press('Space');
  await expect
    .poll(async () =>
      page.locator(`main civic-radio-group[name="${name}"]`).evaluate((el) => (el as HTMLElement & { value?: string }).value),
    )
    .toBe(value);
};

test.describe('Permit Journey application pages', () => {
  test('each page has one h1, a Stepper with its own current step, and passes axe', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    for (const [id, step] of [
      [ELIGIBILITY, 'Check eligibility'],
      [AUTH, 'Sign in'],
      [FORM, 'Apply'],
      [REVIEW, 'Check answers'],
      [PAYMENT, 'Pay'],
      [CONFIRMATION, 'Confirmation'],
    ] as const) {
      await gotoStory(page, id, 'civic-typography');
      expect(await page.locator('main h1').count()).toBe(1);
      await expect(page.locator('main civic-stepper')).toBeVisible();
      if (id === CONFIRMATION) {
        // The final page completes every step.
        expect(await page.locator('main civic-stepper-step[state="completed"]').count()).toBe(6);
      } else {
        await expect(currentStep(page)).toContainText(step);
      }
      expect(await axeViolations(page, 'main')).toEqual([]);
    }
  });

  test('the eligibility checker reveals the outcome once all questions are answered', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, ELIGIBILITY, 'civic-radio-group');
    const outcome = page.locator('main civic-alert.permit-journey__outcome');
    // Starts as an informational prompt, then reflects the answers.
    await expect(outcome).toBeVisible();
    await expect(outcome.locator('civic-alert-title')).toHaveText(/answer every question/i);

    // Keyboard: focus a radio group item, Space selects it.
    await answerQuestion(page, 'resident', 'yes');
    await answerQuestion(page, 'owner', 'yes');
    await answerQuestion(page, 'started', 'yes');
    await expect(outcome).toBeVisible();
    await expect(outcome.locator('civic-alert-title')).toHaveText(/cannot apply/i);

    // Work not yet started → the eligible outcome.
    await answerQuestion(page, 'started', 'no');
    await expect(outcome.locator('civic-alert-title')).toHaveText(/can apply/i);
    expect(await axeViolations(page, 'main')).toEqual([]);

    // Reflows at 320px.
    await page.setViewportSize({ width: 320, height: 700 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('the sign-in handoff opens its dialog with keyboard and closes on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, AUTH, 'civic-dialog');
    await expect(page.locator('main civic-dialog-content')).toBeHidden();
    await page.locator('main civic-dialog-trigger civic-button button').click();
    await expect(page.locator('main civic-dialog-title')).toBeVisible();
    // Focus is inside the dialog while it is open.
    expect(
      await page.evaluate(() => document.activeElement?.closest('civic-dialog-content') !== null),
    ).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('main civic-dialog-content')).toBeHidden();
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the application form has labelled field sets, the disabled upload stub and declarations', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, FORM, 'civic-field-set');
    // Three labelled field sets.
    expect(await page.locator('main civic-field-set').count()).toBe(3);
    // Every file input is the disabled stub; nothing can be uploaded.
    const fileInput = page.locator('main input[type="file"]');
    await expect(fileInput).toBeDisabled();
    await expect(page.locator('main civic-badge').filter({ hasText: 'Demo stub' })).toBeVisible();
    // Declarations are real checkboxes and keyboard operable.
    const declaration = page.locator('main civic-checkbox input').first();
    await declaration.focus();
    await page.keyboard.press('Space');
    await expect(declaration).toBeChecked();
    // Text and controls are labelled (no unlabelled inputs).
    const inputs = page.locator('main input:not([type="file"]), main textarea, main select');
    expect(await inputs.count()).toBeGreaterThanOrEqual(1);
    expect(await axeViolations(page, 'main')).toEqual([]);
    await page.setViewportSize({ width: 320, height: 700 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('check answers lists every synthetic answer with a distinct Change action', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, REVIEW, 'civic-summary-list');
    // Every question row has an answer and a Change action.
    const rows = page.locator('main civic-summary-list-row');
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThanOrEqual(8);
    expect(await rows.locator('[slot="answer"]').count()).toBe(rowCount);
    expect(await rows.locator('civic-button[slot="action"]').count()).toBe(rowCount);
    // Change actions carry distinct accessible names.
    const labels = await rows.locator('civic-button[slot="action"]').evaluateAll((links) =>
      links.map((l) => l.getAttribute('aria-label') ?? ''),
    );
    expect(new Set(labels).size).toBe(labels.length);
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('the payment handoff shows the fee and a fictional payment dialog', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, PAYMENT, 'civic-summary-list');
    await expect(page.locator('main civic-summary-list-row').filter({ hasText: '40 demo units' })).toBeVisible();
    await page.locator('main civic-dialog-trigger civic-button button').click();
    await expect(page.locator('main civic-dialog-title')).toHaveText('Demo payment');
    await page.keyboard.press('Escape');
    await expect(page.locator('main civic-dialog-content')).toBeHidden();
    expect(await axeViolations(page, 'main')).toEqual([]);
  });

  test('confirmation completes the Stepper and shows the reference', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoStory(page, CONFIRMATION, 'civic-typography');
    await expect(page.locator('main civic-alert[feedback="success"]')).toBeVisible();
    await expect(page.locator('main civic-alert-title')).toHaveText(/SUB-2026-0142/);
    // All six steps completed, none current.
    expect(await page.locator('main civic-stepper-step[state="completed"]').count()).toBe(6);
    expect(await currentStep(page).count()).toBe(0);
    expect(await page.locator('main civic-stepper-step[state="upcoming"]').count()).toBe(0);
    expect(await axeViolations(page, 'main')).toEqual([]);
  });
});
