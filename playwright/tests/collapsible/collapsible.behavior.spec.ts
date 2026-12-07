import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, expectFocusRing, expectNoFocusRing, expectScreenReaderView } from '../../helpers/a11y';
import { recordHostEvents } from '../../helpers/events';
import { gotoStory } from '../../helpers/storybook';
import { transitionFor } from '../../helpers/styles';
import { tokenEasing, tokenSeconds } from '../../helpers/tokens';

const TAG = 'civic-collapsible';
const trigger = (page: Page) => page.locator('civic-collapsible-trigger').locator('[part="trigger"]');
const content = (page: Page) => page.locator('civic-collapsible-content');
const style = (page: Page, prop: string) => trigger(page).evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

test.describe('Collapsible', () => {
  test('the trigger is a native button named by aria-label; aria-expanded follows expanded', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    const button = page.getByRole('button', { name: 'Toggle details' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(await trigger(page).evaluate((el) => el.localName)).toBe('button');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('the content is hidden until opened, then shown', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await expect(page.getByText('Delivery notes')).toBeHidden();
    await trigger(page).click();
    await expect(page.getByText('Delivery notes')).toBeVisible();
    await trigger(page).click();
    await expect(page.getByText('Delivery notes')).toBeHidden();
  });

  test('expanded reflects and starts the content visible', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--open', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('expanded', '');
    await expect(page.getByText('Delivery notes')).toBeVisible();
    await trigger(page).click();
    await expect(page.locator(TAG)).not.toHaveAttribute('expanded');
  });

  test('Enter and Space toggle from the keyboard', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await page.keyboard.press('Tab');
    await expect(trigger(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator(TAG)).toHaveAttribute('expanded', '');
    await page.keyboard.press('Space');
    await expect(page.locator(TAG)).not.toHaveAttribute('expanded');
  });

  test('civic-toggle bubbles and is composed, and fires for programmatic changes', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    const events = await recordHostEvents(page, 'civic-toggle');
    await trigger(page).click();
    await page.locator(TAG).evaluate((el) => ((el as HTMLElement & { expanded: boolean }).expanded = false));
    await expect.poll(() => events.evaluate((e) => e.length)).toBe(2);
    expect(await events.evaluate((e) => e[0])).toEqual({ bubbles: true, composed: true, cancelable: false, target: TAG });
  });

  test('disabled: no toggle, native disabled, dimmed', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--disabled', TAG);
    await expect(trigger(page)).toBeDisabled();
    await trigger(page).click({ force: true });
    await expect(page.locator(TAG)).not.toHaveAttribute('expanded');
    expect(await style(page, 'opacity')).toBe('0.5');
  });

  test('aria-controls resolves to the content host across the shadow root (element reflection)', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    const same = await page.evaluate(() => {
      const button = document.querySelector('civic-collapsible-trigger')!.shadowRoot!.querySelector('button') as HTMLButtonElement;
      return button.ariaControlsElements?.[0] === document.querySelector('civic-collapsible-content');
    });
    expect(same).toBe(true);
  });

  test('closed content is out of the tab order', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.localName)).not.toBe('a');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByText('Delivery notes')).toBeVisible();
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.localName)).toBe('a');
  });

  test('the focus ring shows for keyboard focus only, in the token color', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await trigger(page).click();
    await expectNoFocusRing(trigger(page));
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expectFocusRing(trigger(page), page.locator(TAG), '--civic-collapsible-focus-ring-color', '--civic-collapsible-focus-ring-width');
  });

  test('height animates with the motion token, and not with reduced motion', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    // SB-0137: opening takes the transition duration, closing the shorter exit duration.
    const inner = () => transitionFor(content(page).locator('[part="content"]'), 'grid-template-rows');
    const root = page.locator(TAG).first();
    expect((await inner()).duration).toBeCloseTo(await tokenSeconds(root, '--civic-collapsible-exit-duration'), 3);
    await trigger(page).click();
    expect((await inner()).duration).toBeCloseTo(await tokenSeconds(root, '--civic-collapsible-transition-duration'), 3);
    expect((await inner()).easing).toBe(await tokenEasing(root, '--civic-collapsible-transition-easing'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await inner()).duration).toBe(0);
  });

  test('an icon-only trigger is named by the forwarded aria-label', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await page.locator('civic-collapsible-trigger').evaluate((el) => el.setAttribute('aria-label', 'Show more'));
    await expect(page.getByRole('button', { name: 'Show more' })).toBeVisible();
  });

  test('screen-reader view: space expands the content', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await trigger(page).focus();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
    await expectScreenReaderView(page, 'collapsible-closed');
    await page.keyboard.press('Space');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: 'More about this order' })).toBeVisible();
    await expectScreenReaderView(page, 'collapsible-open');
  });

  test('has no axe violations, closed or open', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    expect(await axeViolations(page, TAG)).toEqual([]);
    await trigger(page).click();
    expect(await axeViolations(page, TAG)).toEqual([]);
    await gotoStory(page, 'components-collapsible--text-trigger', TAG);
    expect(await axeViolations(page, TAG)).toEqual([]);
  });

  test('content added after the trigger is wired: aria-controls follows', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await page.evaluate(async () => {
      document.body.insertAdjacentHTML('beforeend', '<civic-collapsible id="late"><civic-collapsible-trigger aria-label="More">+</civic-collapsible-trigger></civic-collapsible>');
      await (document.querySelector('#late civic-collapsible-trigger') as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      await new Promise((resolve) => setTimeout(resolve, 100)); // the first wiring has settled
      document.querySelector('#late')!.insertAdjacentHTML('beforeend', '<civic-collapsible-content id="late-panel">later</civic-collapsible-content>');
    });
    await expect
      .poll(() =>
        page.evaluate(() => {
          const button = document.querySelector('#late civic-collapsible-trigger')!.shadowRoot!.querySelector('button') as HTMLButtonElement;
          return button.ariaControlsElements?.[0] === document.querySelector('#late-panel');
        }),
      )
      .toBe(true);
  });
});

// SB-0137 micro-interactions (amendment 2026-12-07, Q4).
test.describe('Collapsible indicator', () => {
  const addIndicator = (page: Page) =>
    page.locator('civic-collapsible-trigger').evaluate((el) => {
      el.insertAdjacentHTML('beforeend', '<svg data-indicator width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>');
    });
  const indicator = (page: Page) => page.locator('civic-collapsible-trigger svg[data-indicator]');
  const unmarked = (page: Page) => page.locator('civic-collapsible-trigger svg:not([data-indicator])').first();

  test('the trigger host reflects data-state', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    const host = page.locator('civic-collapsible-trigger');
    await expect(host).toHaveAttribute('data-state', 'closed');
    await trigger(page).click();
    await expect(host).toHaveAttribute('data-state', 'open');
    await trigger(page).click();
    await expect(host).toHaveAttribute('data-state', 'closed');
  });

  test('a slotted data-indicator turns with the open state in sync with the height; unmarked content does not', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default', TAG);
    await addIndicator(page);
    const root = page.locator(TAG).first();
    const easing = await tokenEasing(root, '--civic-collapsible-transition-easing');
    const inner = content(page).locator('[part="content"]');
    let t = await transitionFor(indicator(page), 'transform');
    expect(t.duration).toBeCloseTo(await tokenSeconds(root, '--civic-collapsible-exit-duration'), 3);
    expect(t.easing).toBe(easing);
    expect((await transitionFor(inner, 'grid-template-rows')).duration).toBeCloseTo(t.duration, 3);
    await trigger(page).click();
    await expect.poll(() => indicator(page).evaluate((el) => getComputedStyle(el).transform)).toBe('matrix(-1, 0, 0, -1, 0, 0)');
    t = await transitionFor(indicator(page), 'transform');
    expect(t.duration).toBeCloseTo(await tokenSeconds(root, '--civic-collapsible-transition-duration'), 3);
    expect(t.easing).toBe(easing);
    expect((await transitionFor(inner, 'grid-template-rows')).duration).toBeCloseTo(t.duration, 3);
    expect(await unmarked(page).evaluate((el) => getComputedStyle(el).transform)).toBe('none');
    await trigger(page).click();
    await expect.poll(() => indicator(page).evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  });

  test('with reduced motion the indicator turns at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-collapsible--default', TAG);
    await addIndicator(page);
    await trigger(page).click();
    expect((await transitionFor(indicator(page), 'transform')).duration).toBe(0);
    expect(await indicator(page).evaluate((el) => getComputedStyle(el).transform)).toBe('matrix(-1, 0, 0, -1, 0, 0)');
  });
});
