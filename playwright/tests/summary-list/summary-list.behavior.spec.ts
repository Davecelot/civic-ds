import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, axTree, type AXNode } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-summary-list';
const TAGS = [TAG, 'civic-summary-list-row', 'civic-summary-list-group'];

const question = (page: Page, text: string) => page.locator('civic-summary-list-row').filter({ hasText: text }).first();

test.describe('SummaryList', () => {
  test('registers every element of the family', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--default', TAG);
    for (const tag of TAGS) expect(await page.evaluate((t) => !!customElements.get(t), tag)).toBe(true);
  });

  test('is a list named by label, with rows as list items reading question then answer', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--default', TAG);
    await expect(page.getByRole('list', { name: 'Check your answers' })).toHaveCount(1);
    const rows = page.getByRole('listitem');
    await expect(rows).toHaveCount(6);
    await page.locator(TAG).evaluate((el) => ((el as HTMLElement & { label: string }).label = 'Revisa tus respuestas'));
    await expect(page.getByRole('list', { name: 'Revisa tus respuestas' })).toHaveCount(1);
    // The row reads question then answer in the accessibility tree (Chrome gives list items no name).
    const cdp = await page.context().newCDPSession(page);
    const nodes = await axTree(cdp);
    const byId = new Map(nodes.map((n) => [n.nodeId, n]));
    const texts = (n: AXNode): string[] => (n.childIds ?? []).flatMap((id) => { const c = byId.get(id)!; return c.role?.value === 'StaticText' ? [c.name?.value ?? ''] : texts(c); });
    const row = nodes.find((n) => n.role?.value === 'listitem' && texts(n).some((t) => t.includes('Alex Doe')));
    const joined = texts(row!).join(' ');
    expect(joined.indexOf('Name')).toBeLessThan(joined.indexOf('Alex Doe'));
  });

  test('a change action is named "Change <question>" unless it carries its own label', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--default', TAG);
    await expect(page.getByRole('link', { name: 'Change Contact preference' })).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Change National insurance number' })).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Change my date of birth' })).toHaveCount(1);
    await expect(page.locator('civic-summary-list-row').filter({ hasText: 'Date of birth' }).getByRole('link', { name: 'Change Date of birth' })).toHaveCount(0);
    await question(page, 'National insurance number').evaluate((el) => ((el as HTMLElement & { question: string }).question = 'NI number'));
    await expect(page.getByRole('link', { name: 'Change NI number' })).toHaveCount(1);
  });

  test('an unanswered row shows an explicit fallback, not an empty region', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--unanswered', TAG);
    const fallback = () => question(page, 'Address').evaluate((el) => el.shadowRoot!.querySelector('.fallback')!.textContent?.trim() ?? '');
    await expect.poll(fallback).not.toBe('');
    const color = await question(page, 'Address').evaluate((el) => getComputedStyle(el.shadowRoot!.querySelector('.fallback')!).color);
    expect(color).toBe(await tokenColor(page.locator(TAG), '--civic-summary-list-unanswered-fg'));
  });

  test('rows with answers and no action render none', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--no-action', TAG);
    await expect(page.locator('civic-summary-list-row').getByRole('link')).toHaveCount(0);
  });

  test('a group draws its heading and keeps its rows in the same list', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--grouped', TAG);
    // The heading role comes from ElementInternals, which Playwright's role engine does not read: ask the browser's tree.
    const cdp = await page.context().newCDPSession(page);
    const headings = async () =>
      (await axTree(cdp))
        .filter((n) => n.role?.value === 'heading')
        .map((n) => ({ name: n.name?.value, level: n.properties?.find((prop) => prop.name === 'level')?.value.value }));
    await expect.poll(headings).toContainEqual({ name: 'Personal details', level: 3 });
    const rows = page.getByRole('listitem');
    await expect(rows).toHaveCount(3);
    await expect(rows.first()).toContainText('Alex Doe');
  });

  test('only the change actions are focusable, and a link follows its href', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--default', TAG);
    expect(await page.locator(TAG).evaluate((el) => el.getAttribute('tabindex'))).toBe(null);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Change Contact preference' })).toBeFocused();
    await page.keyboard.press('Enter');
    expect(page.url()).toContain('#change-contact');
  });

  test('right-to-left reorders question and answer, and long strings wrap', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-summary-list--long-string', TAG);
    const host = page.locator(TAG);
    expect(await host.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await host.evaluate((el) => el.clientWidth));
    const questionX = await question(page, 'What is the full registered address').evaluate((el) => el.shadowRoot!.querySelector('[part="question"]')!.getBoundingClientRect().x);
    const answerX = await question(page, 'What is the full registered address').evaluate((el) => el.shadowRoot!.querySelector('[part="answer"]')!.getBoundingClientRect().x);
    expect(questionX).toBeLessThan(answerX);
    await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    const questionRtl = await question(page, 'What is the full registered address').evaluate((el) => el.shadowRoot!.querySelector('[part="question"]')!.getBoundingClientRect().x);
    expect(questionRtl).toBeGreaterThan(answerX);
    expect(await host.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await host.evaluate((el) => el.clientWidth));
  });

  test('rows read their colors from the component tokens', async ({ page }) => {
    await gotoStory(page, 'components-summary-list--default', TAG);
    const host = page.locator(TAG);
    expect(await question(page, 'Name').evaluate((el) => getComputedStyle(el.shadowRoot!.querySelector('[part="question"]')!).color)).toBe(
      await tokenColor(host, '--civic-summary-list-question-fg'),
    );
    expect(await question(page, 'Name').evaluate((el) => getComputedStyle(el.shadowRoot!.querySelector('[part="answer"]')!).color)).toBe(
      await tokenColor(host, '--civic-summary-list-answer-fg'),
    );
    expect(await tokenPx(question(page, 'Name'), '--civic-summary-list-divider-thickness')).toBeGreaterThan(0);
  });

  test('has no axe violations', async ({ page }) => {
    for (const id of ['default', 'grouped', 'unanswered', 'long-string', 'no-action']) {
      await gotoStory(page, `components-summary-list--${id}`, TAG);
      expect(await axeViolations(page, TAG)).toEqual([]);
    }
  });
});
