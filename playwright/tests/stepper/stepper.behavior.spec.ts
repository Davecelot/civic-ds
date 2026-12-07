import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenLength } from '../../helpers/tokens';

const TAG = 'civic-stepper';
const TAGS = [TAG, 'civic-stepper-step'];

const liveRegion = (page: Page) =>
  page
    .locator('civic-stepper-step[state="current"]')
    .first()
    .evaluate((el) => el.shadowRoot!.querySelector('[aria-live="polite"]')!.textContent ?? '');
const stepPart = (page: Page, selector: string, part: string, prop: string) =>
  page
    .locator(selector)
    .first()
    .evaluate(
      (el: Element, [part, prop]: [string, string]) => {
        const style = getComputedStyle(el.shadowRoot!.querySelector(`[part="${part}"]`)!);
        return prop === 'width' || prop === 'fontSize' ? (prop === 'width' ? style.width : style.fontSize) : style.color;
      },
      [part, prop] as [string, string],
    );

test.describe('Stepper', () => {
  test('registers every element of the family', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    for (const tag of TAGS) expect(await page.evaluate((t) => !!customElements.get(t), tag)).toBe(true);
  });

  test('is a list named by label, with steps as list items', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    await expect(page.getByRole('list', { name: 'Application steps' })).toHaveCount(1);
    const items = page.getByRole('listitem');
    await expect(items).toHaveCount(3);
    await expect(items.nth(0)).toContainText('Register');
    await expect(items.nth(1)).toContainText('Identity check');
    await page.locator(TAG).evaluate((el) => ((el as HTMLElement & { label: string }).label = 'Pasos'));
    await expect(page.getByRole('list', { name: 'Pasos' })).toHaveCount(1);
  });

  test('the current step carries aria-current=step and the others carry none', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    const steps = page.locator('civic-stepper-step');
    await expect(steps.nth(0)).toHaveAttribute('aria-current', 'false');
    await expect(steps.nth(1)).toHaveAttribute('aria-current', 'step');
    await expect(steps.nth(2)).toHaveAttribute('aria-current', 'false');
    await steps.nth(2).evaluate((el) => el.setAttribute('state', 'current'));
    await steps.nth(1).evaluate((el) => el.setAttribute('state', 'upcoming'));
    await expect(steps.nth(2)).toHaveAttribute('aria-current', 'step');
    await expect(steps.nth(1)).toHaveAttribute('aria-current', 'false');
  });

  test('state is not color alone: completed shows a check icon, current a filled number, upcoming an empty circle', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    const steps = page.locator('civic-stepper-step');
    const indicator = (i: number) => steps.nth(i).locator('[part="indicator"]');
    await expect(indicator(0).locator('svg')).toHaveCount(1);
    await expect(indicator(0)).toHaveText('');
    await expect(indicator(1)).toHaveText('2');
    await expect(indicator(2)).toHaveText('');
    const styles = await steps.nth(1).evaluate((el) => {
      const s = getComputedStyle(el.shadowRoot!.querySelector('[part="indicator"]')!);
      return { background: s.backgroundColor, color: s.color };
    });
    const host = page.locator(TAG);
    expect(styles.background).toBe(await tokenColor(host, '--civic-stepper-current-indicator-bg'));
    expect(styles.color).toBe(await tokenColor(host, '--civic-stepper-current-indicator-fg'));
    const upcomingLabel = await stepPart(page, 'civic-stepper-step[state="upcoming"]', 'label', 'color');
    expect(upcomingLabel).toBe(await tokenColor(host, '--civic-stepper-upcoming-fg'));
  });

  test('the last step has no connector', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    const connector = page.locator('civic-stepper-step').first().locator('[part="connector"]');
    await expect(connector).toBeVisible();
    await expect(page.locator('civic-stepper-step').last().locator('[part="connector"]')).toBeHidden();
  });

  test('the stepper is not a tab stop, and a slotted link keeps its own semantics', async ({ page }) => {
    await gotoStory(page, 'components-stepper--with-link', TAG);
    expect(await page.locator(TAG).evaluate((el) => el.getAttribute('tabindex'))).toBe(null);
    expect(await page.locator('civic-stepper-step').first().evaluate((el) => el.getAttribute('tabindex'))).toBe(null);
    const link = page.getByRole('link', { name: 'Register' });
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    expect(await link.evaluate((el) => el.getAttribute('href'))).toBe('#register');
    await page.keyboard.press('Tab');
    await expect(page.locator(TAG)).not.toBeFocused();
  });

  test('changing the current step announces "Step N of M: label" in a polite live region', async ({ page }) => {
    await gotoStory(page, 'components-stepper--default', TAG);
    expect(await liveRegion(page)).toBe('');
    const steps = page.locator('civic-stepper-step');
    await steps.nth(2).evaluate((el) => el.setAttribute('state', 'current'));
    await steps.nth(1).evaluate((el) => el.setAttribute('state', 'upcoming'));
    await expect.poll(() => liveRegion(page)).toBe('Step 3 of 3: Submit');
    await steps.nth(0).evaluate((el) => el.setAttribute('state', 'current'));
    await expect.poll(() => liveRegion(page)).toBe('Step 1 of 3: Register');
  });

  test('vertical orientation lays the flow out top to bottom', async ({ page }) => {
    await gotoStory(page, 'components-stepper--vertical', TAG);
    const host = page.locator(TAG).first();
    expect(await host.evaluate((el) => getComputedStyle(el.shadowRoot!.querySelector('[part="root"]')!).flexDirection)).toBe('column');
    expect(await page.locator('civic-stepper-step').first().evaluate((el) => getComputedStyle(el).flexDirection)).toBe('row');
    const [first, last] = await Promise.all([
      page.locator('civic-stepper-step').first().boundingBox(),
      page.locator('civic-stepper-step').last().boundingBox(),
    ]);
    expect(last!.y).toBeGreaterThan(first!.y);
  });

  test('compact sizes bind the small tokens', async ({ page }) => {
    await gotoStory(page, 'components-stepper--compact', TAG);
    const host = page.locator(TAG);
    const rootGap = await host.evaluate((el) => getComputedStyle(el.shadowRoot!.querySelector('[part="root"]')!).rowGap);
    expect(rootGap).toBe(await tokenLength(host, '--civic-stepper-gap-sm'));
    expect(await stepPart(page, 'civic-stepper-step', 'indicator', 'width')).toBe(await tokenLength(host, '--civic-stepper-indicator-size-sm'));
    expect(await stepPart(page, 'civic-stepper-step', 'indicator', 'fontSize')).toBe(await tokenLength(host, '--civic-stepper-indicator-font-size-sm'));
    expect(await stepPart(page, 'civic-stepper-step', 'label', 'fontSize')).toBe(await tokenLength(host, '--civic-stepper-font-size-sm'));
  });

  test('right-to-left mirrors the flow and long labels wrap without clipping', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-stepper--long-label', TAG);
    const [first, last] = await Promise.all([
      page.locator('civic-stepper-step').first().boundingBox(),
      page.locator('civic-stepper-step').last().boundingBox(),
    ]);
    expect(last!.x).toBeGreaterThan(first!.x);
    await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    const [firstRtl, lastRtl] = await Promise.all([
      page.locator('civic-stepper-step').first().boundingBox(),
      page.locator('civic-stepper-step').last().boundingBox(),
    ]);
    expect(firstRtl!.x).toBeGreaterThan(lastRtl!.x);
    const host = page.locator(TAG);
    expect(await host.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await host.evaluate((el) => el.clientWidth));
  });

  test('has no axe violations', async ({ page }) => {
    for (const id of ['default', 'vertical', 'compact', 'long-label', 'with-link']) {
      await gotoStory(page, `components-stepper--${id}`, TAG);
      expect(await axeViolations(page, TAG)).toEqual([]);
    }
  });
});
