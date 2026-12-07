import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, expectFocusRing } from '../../helpers/a11y';
import { countHostChanges, countHostInputs } from '../../helpers/events';
import { formEntries, mountForm } from '../../helpers/forms';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenNumber, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-date-input';
const host = (page: Page) => page.locator(TAG).first();
const part = (page: Page, name: string) => host(page).locator(`[part="${name}"]`);
const group = (page: Page) => host(page).locator('[role="group"]');
const sub = (page: Page, name: 'day' | 'month' | 'year') => host(page).locator(`[part="${name}-input"]`);
// The parts in DOM order: display order and DOM order must agree.
const domOrder = (page: Page) =>
  host(page).evaluate((el) => [...(el.shadowRoot as ShadowRoot).querySelectorAll('input')].map((i) => i.getAttribute('part')));

test.describe('DateInput', () => {
  test('the label names a group of three named sub-fields in display order', async ({ page }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    const g = page.getByRole('group', { name: 'Date of birth' });
    await expect(g).toBeVisible();
    for (const name of ['Day', 'Month', 'Year']) await expect(page.getByRole('textbox', { name })).toBeVisible();
    // The story page's document language is "en", which CLDR resolves to month/day/year.
    expect(await domOrder(page)).toEqual(['month-input', 'day-input', 'year-input']);
    // The separators are drawn marks: they stay out of the accessibility tree.
    for (const s of await part(page, 'separator').all()) await expect(s).toHaveAttribute('aria-hidden', 'true');
    // The error lives with the description in one shadow root, joined by aria-describedby;
    // like any validity message, the out-of-range error appears on leaving the field.
    await gotoStory(page, 'components-date-input--with-error', TAG);
    await part(page, 'year-input').focus();
    await page.keyboard.press('Tab');
    await expect(group(page)).toHaveAccessibleDescription('Date must be on or after 2020-01-01.');
  });

  test('locale decides the field order; the order never changes after first render', async ({ page }) => {
    await gotoStory(page, 'components-date-input--gb-locale', TAG);
    expect(await domOrder(page)).toEqual(['day-input', 'month-input', 'year-input']);
    await gotoStory(page, 'components-date-input--us-locale', TAG);
    expect(await domOrder(page)).toEqual(['month-input', 'day-input', 'year-input']);
    // An empty locale follows the document language, not the machine locale.
    await gotoStory(page, 'components-date-input--default', TAG);
    const probe = await page.evaluate(async () => {
      document.documentElement.lang = 'en-US';
      const el = document.createElement('civic-date-input') as HTMLElement & { updateComplete?: Promise<unknown> };
      el.setAttribute('label', 'Probe');
      document.body.append(el);
      await el.updateComplete;
      const order = [...(el.shadowRoot as ShadowRoot).querySelectorAll('input')].map((i) => i.getAttribute('part'));
      el.remove();
      return order;
    });
    expect(probe).toEqual(['month-input', 'day-input', 'year-input']);
    // Re-ordering would move the user's caret between fields (Q3), so it never happens mid-session.
    await gotoStory(page, 'components-date-input--gb-locale', TAG);
    await host(page).evaluate((el: HTMLElement & { locale: string }) => (el.locale = 'en-US'));
    expect(await domOrder(page)).toEqual(['day-input', 'month-input', 'year-input']);
  });

  test('typing the parts composes an ISO value; a missing part leaves it empty; value populates the parts', async ({
    page,
  }) => {
    // Day-first is pinned by the locale here, so the typing flows below are deterministic.
    await gotoStory(page, 'components-date-input--gb-locale', TAG);
    await sub(page, 'day').focus();
    await page.keyboard.type('07041985');
    await expect(host(page)).toHaveJSProperty('value', '1985-04-07');
    // A missing part is an empty value, not a partial one.
    await mountForm(page, '<civic-date-input id="probe" name="dob" label="DOB"></civic-date-input>');
    const probe = page.locator('civic-date-input#probe');
    await probe.locator('[part="day-input"]').fill('07');
    await expect(probe).toHaveJSProperty('value', '');
    // Setting value populates the parts (zero-padded).
    await probe.evaluate((el: HTMLElement & { value: string }) => (el.value = '2000-02-03'));
    await expect(probe.locator('[part="day-input"]')).toHaveValue('03');
    await expect(probe.locator('[part="month-input"]')).toHaveValue('02');
    await expect(probe.locator('[part="year-input"]')).toHaveValue('2000');
    await expect(probe).toHaveJSProperty('value', '2000-02-03');
  });

  test('sub-fields are numeric text boxes with per-part maxlength', async ({ page }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    for (const [name, max] of [['day', '2'], ['month', '2'], ['year', '4']] as const) {
      await expect(sub(page, name)).toHaveAttribute('inputmode', 'numeric');
      await expect(sub(page, name)).toHaveAttribute('maxlength', max);
    }
    // Digits only: letters never land in the value, and maxlength truncates.
    await sub(page, 'day').fill('a1b2c3');
    await expect(sub(page, 'day')).toHaveValue('12');
  });

  test('typing the maxlength auto-advances; Backspace on an empty part moves back (proposal, Q2)', async ({ page }) => {
    await gotoStory(page, 'components-date-input--gb-locale', TAG);
    await sub(page, 'day').focus();
    await page.keyboard.type('12');
    await expect(sub(page, 'month')).toBeFocused();
    // The month is empty: Backspace returns to the day field.
    await page.keyboard.press('Backspace');
    await expect(sub(page, 'day')).toBeFocused();
    // A part with content is edited by Backspace, not left.
    await page.keyboard.press('Backspace');
    await expect(sub(page, 'day')).toHaveValue('1');
    await expect(sub(page, 'day')).toBeFocused();
  });

  test('input fires composed on every edit; change fires on commit, from the host', async ({ page }) => {
    await gotoStory(page, 'components-date-input--gb-locale', TAG);
    const inputs = await countHostInputs(page, TAG);
    const changes = await countHostChanges(page, TAG);
    await sub(page, 'day').focus();
    await page.keyboard.type('07');
    expect(await inputs.evaluate((c) => c.count)).toBe(2);
    expect(await changes.evaluate((c) => c.count)).toBe(0);
    // Reaching the full date is a commit even without a blur.
    await page.keyboard.type('042026');
    expect(await changes.evaluate((c) => c.count)).toBe(1);
    // Leaving afterwards is not a second commit.
    await page.keyboard.press('Tab');
    expect(await changes.evaluate((c) => c.count)).toBe(1);
    // Blur alone commits partial edits too.
    await sub(page, 'month').fill('3');
    await page.keyboard.press('Tab');
    expect(await changes.evaluate((c) => c.count)).toBe(2);
  });

  test('form participation: ISO under name, reset, fieldset disabled, required and errorMessage block submission', async ({
    page,
  }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    const probe = () => page.locator('form#under-test civic-date-input');
    await mountForm(page, '<civic-date-input name="dob" label="DOB" value="1990-01-31"></civic-date-input>');
    expect(await formEntries(page)).toEqual([['dob', '1990-01-31']]);
    // reset restores the attribute default
    await probe().evaluate((el: HTMLElement & { value: string }) => (el.value = '2020-06-15'));
    await page.evaluate(() => (document.querySelector('form#under-test') as HTMLFormElement).reset());
    await expect(probe()).toHaveJSProperty('value', '1990-01-31');
    expect(await formEntries(page)).toEqual([['dob', '1990-01-31']]);
    // A disabled ancestor's fieldset disables the parts and drops them from FormData
    await mountForm(page, '<fieldset disabled><civic-date-input name="dob" label="DOB" value="1990-01-31"></civic-date-input></fieldset>');
    await expect(probe().locator('[part="day-input"]')).toBeDisabled();
    expect(await formEntries(page)).toEqual([]);
    // required: an incomplete date is a customError that blocks submission
    await mountForm(page, '<civic-date-input name="dob" label="DOB" required></civic-date-input>');
    const form = () => page.evaluate(() => (document.querySelector('form#under-test') as HTMLFormElement).checkValidity());
    expect(await form()).toBe(false);
    await probe().locator('[part="day-input"]').fill('07');
    await probe().locator('[part="month-input"]').fill('04');
    await probe().locator('[part="year-input"]').fill('1985');
    expect(await form()).toBe(true);
    // errorMessage is a custom validity error (SB-0009)
    await mountForm(page, '<civic-date-input name="dob" label="DOB" value="1990-01-31" error-message="Not your date."></civic-date-input>');
    expect(await form()).toBe(false);
    await probe().evaluate((el) => el.removeAttribute('error-message'));
    expect(await form()).toBe(true);
  });

  test('min and max reject a complete out-of-range date with a message that says the range', async ({ page }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    await mountForm(
      page,
      '<civic-date-input name="dob" label="DOB" value="2019-12-31" min="2020-01-01" max="2030-12-31"></civic-date-input>',
    );
    const form = () => page.evaluate(() => (document.querySelector('form#under-test') as HTMLFormElement).checkValidity());
    expect(await form()).toBe(false);
    // The out-of-range message appears on leaving the field, like any validity message.
    const probe = page.locator('form#under-test civic-date-input');
    await probe.locator('[part="year-input"]').focus();
    await page.keyboard.press('Tab');
    await expect(probe.locator('[part="error"]')).toContainText('2020-01-01');
    await probe.evaluate((el: HTMLElement & { value: string }) => (el.value = '2020-01-01'));
    expect(await form()).toBe(true);
  });

  test('invalid styling waits for blur or a submit attempt, never the first keystroke', async ({ page }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    await mountForm(page, '<civic-date-input name="dob" label="DOB" required></civic-date-input>');
    const probe = page.locator('form#under-test civic-date-input');
    const group = probe.locator('[role="group"]');
    await probe.locator('[part="day-input"]').focus();
    await page.keyboard.type('0');
    await expect(group).not.toHaveAttribute('aria-invalid', 'true');
    // Blur reveals the incomplete-date error.
    await page.keyboard.press('Tab');
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    for (const name of ['day-input', 'month-input', 'year-input']) {
      await expect(probe.locator(`[part="${name}"]`)).toHaveAttribute('aria-invalid', 'true');
    }
    const error = probe.locator('[part="error"]');
    await expect(error).not.toBeEmpty();
    await expect(error).toHaveAttribute('aria-live', 'polite');
    // A failed submit reveals it without a blur.
    await mountForm(page, '<civic-date-input name="dob" label="DOB" required></civic-date-input>');
    await page.locator('form#under-test').evaluate((form: HTMLFormElement) => form.requestSubmit());
    await expect(page.locator('form#under-test civic-date-input').locator('[part="error"]')).not.toBeEmpty();
  });

  test('states and tokens: height, focus-within ring and group border, disabled opacity', async ({ page }) => {
    await gotoStory(page, 'components-date-input--default', TAG);
    await expect(sub(page, 'day')).toHaveJSProperty('offsetHeight', await tokenPx(sub(page, 'day'), '--civic-date-input-height'));
    await page.keyboard.press('Tab');
    // The first sub-field in DOM order takes focus (the story's "en" document
    // language resolves month/day/year) and shows the ring.
    await expect(sub(page, 'month')).toBeFocused();
    await expectFocusRing(sub(page, 'month'), host(page), '--civic-date-input-focus-ring-color', '--civic-date-input-focus-ring-width');
    // ...and the group border stays in the focus color while any subfield has focus.
    const ring = await tokenColor(sub(page, 'month'), '--civic-date-input-focus-ring-color');
    expect(await sub(page, 'day').evaluate((el) => getComputedStyle(el).borderColor)).toBe(ring);
    // Disabled parts carry the disabled opacity token.
    await gotoStory(page, 'components-date-input--disabled', TAG);
    expect(await sub(page, 'day').evaluate((el) => getComputedStyle(el).opacity)).toBe(
      String(await tokenNumber(sub(page, 'day'), '--civic-date-input-disabled-opacity')),
    );
  });

  test('dir=rtl mirrors the row while DOM order is unchanged', async ({ page }) => {
    await gotoStory(page, 'components-date-input--rtl', TAG);
    expect(await domOrder(page)).toEqual(['day-input', 'month-input', 'year-input']);
    const day = await sub(page, 'day').boundingBox();
    const month = await sub(page, 'month').boundingBox();
    expect(month!.x).toBeLessThan(day!.x);
  });

  test('has no axe violations', async ({ page }) => {
    for (const story of ['default', 'us-locale', 'with-error', 'disabled', 'rtl']) {
      await gotoStory(page, `components-date-input--${story}`, TAG);
      expect(await axeViolations(page, TAG), story).toEqual([]);
    }
  });
});
