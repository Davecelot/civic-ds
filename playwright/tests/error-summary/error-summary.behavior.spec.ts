import { expect, test } from '../../fixtures';import { axeViolations, axTree, type AXNode } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-error-summary';

const textsOf = (n: AXNode, byId: Map<string, AXNode>): string[] =>
  (n.childIds ?? []).flatMap((id) => {
    const child = byId.get(id)!;
    return child.role?.value === 'StaticText' ? [child.name?.value ?? ''] : textsOf(child, byId);
  });

test.describe('ErrorSummary', () => {
  test('registers the element', async ({ page }) => {
    await gotoStory(page, 'components-error-summary--default', TAG);
    expect(await page.evaluate((t) => !!customElements.get(t), TAG)).toBe(true);
  });

  test('is a focusable alert region: role=alert before first render, an authored role wins, tabindex=-1 and not in the tab order', async ({
    page,
  }) => {
    // The role must exist before the first render so an insertion with items is announced as a live region.
    // The element definition is loaded by the first story, so these bare elements are created in that page.
    await gotoStory(page, 'components-error-summary--default', TAG);
    const [roles, authored] = await page.evaluate(async () => {
      const roles: (string | null)[] = [];
      const el = document.createElement('civic-error-summary');
      new MutationObserver(() => roles.push(el.getAttribute('role'))).observe(el, { attributes: true, attributeFilter: ['role'] });
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const withAuthored = document.createElement('civic-error-summary');
      withAuthored.setAttribute('role', 'region');
      document.body.append(withAuthored);
      await (withAuthored as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return [roles, withAuthored.getAttribute('role')];
    });
    expect(roles).toContain('alert');
    expect(authored).toBe('region');
    // The bare elements were only needed to observe the role; remove them so the page's
    // focus state recovers (a live-region announcement leaves Chrome's document focus
    // unset until they are gone and a first interaction happens).
    await page.evaluate(() => document.querySelectorAll('body > civic-error-summary:not([heading])').forEach((el) => el.remove()));

    const host = page.locator(TAG).first();
    await expect(host).toHaveAttribute('tabindex', '-1');
    // The host is not a Tab stop: the slotted links are. Establish the document focus first.
    await page.click('body');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Enter your name' })).toBeFocused();
    await expect(host).not.toBeFocused();
  });

  test('host.focus() focuses the host and draws the focus-visible ring tokens', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-error-summary--programmatic-focus', TAG);
    const host = page.locator(TAG).first();
    await page.getByRole('button', { name: 'Focus the summary' }).click();
    await expect(host).toBeFocused();
    const ring = await host.evaluate((el) => getComputedStyle(el).boxShadow);
    expect(ring).toContain(await tokenColor(host, '--civic-error-summary-focus-ring-color'));
    // The spread reads the width token: `0px 0px 0px 3px` in the default brand.
    expect(parseFloat(ring.split(' ').at(-1)!)).toBe(await tokenPx(host, '--civic-error-summary-focus-ring-width'));
    expect(await host.evaluate((el) => getComputedStyle(el).borderTopColor)).toBe(
      await tokenColor(host, '--civic-error-summary-focus-ring-color'),
    );
  });

  test('the accessible name comes from heading; description joins it only when set', async ({ page }) => {
    await gotoStory(page, 'components-error-summary--default', TAG);
    // The alert's name is computed from its contents; the heading leads it. Chrome computes
    // names across the shadow boundary, so the name is read from the browser's own tree.
    const host = page.locator(TAG).first();
    const alertName = async () => {
      const cdp = await page.context().newCDPSession(page);
      const nodes = await axTree(cdp);
      await cdp.detach();
      return nodes.filter((n) => n.role?.value === 'alert').map((n) => n.name?.value ?? '').join(' ');
    };
    await expect.poll(alertName).toContain('There is a problem');

    // Empty description draws no empty region.
    expect(await host.evaluate((el) => el.shadowRoot!.querySelector('[part="description"]'))).toBeNull();
    await host.evaluate((el) => ((el as HTMLElement & { description: string }).description = 'You need to fix 2 fields.'));
    const description = () => host.evaluate((el) => el.shadowRoot!.querySelector('[part="description"]')!.textContent?.trim());
    await expect.poll(description).toBe('You need to fix 2 fields.');
    await expect.poll(alertName).toContain('You need to fix 2 fields.');
  });

  test('the shadow list has role=list; slotted items read in DOM order with their own link semantics', async ({ page }) => {
    await gotoStory(page, 'components-error-summary--default', TAG);
    const list = page.locator(TAG).first().locator('[part="items"]');
    await expect(list).toHaveAttribute('role', 'list');
    const links = page.getByRole('link');
    await expect(links).toHaveCount(2);
    // The items are consumer <li> elements: the list spans the shadow boundary without IDs.
    const cdp = await page.context().newCDPSession(page);
    const nodes = await axTree(cdp);
    const byId = new Map(nodes.map((n) => [n.nodeId, n]));
    const items = nodes.filter((n) => n.role?.value === 'listitem');
    expect(items).toHaveLength(2);
    const names = items.map((n) => textsOf(n, byId).join(' ').trim());
    expect(names[0]).toContain('Enter your name');
    expect(names[1]).toContain('Enter an email address');
    // The links keep their own roles, names and hrefs.
    expect(await page.getByRole('link', { name: 'Enter your name' }).getAttribute('href')).toBe('#name');
    expect(await page.getByRole('link', { name: 'Enter an email address' }).getAttribute('href')).toBe('#email');
  });

  test('renders empty with the role intact and warns once about the missing items; adding items announces them', async ({ page }) => {
    const warnings: string[] = [];
    page.on('console', (m) => m.type() === 'warning' && warnings.push(m.text()));
    await gotoStory(page, 'components-error-summary--empty', TAG);
    const host = page.locator(TAG).first();
    await expect(host).toHaveAttribute('role', 'alert');
    await expect(page.getByRole('listitem')).toHaveCount(0);
    expect(warnings.filter((w) => w.includes(TAG))).toHaveLength(1);

    // The items are light-DOM children: the component adds no items of its own, and the alert
    // region reflects the change (live announcement asserted as region content, per the Stepper plan).
    await host.evaluate((el) => {
      const li = document.createElement('li');
      li.innerHTML = '<a href="#name">Enter your name</a>';
      el.append(li);
    });
    await expect(page.getByRole('listitem')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Enter your name' })).toHaveCount(1);
    // Still once: filling the items does not warn again.
    expect(warnings.filter((w) => w.includes(TAG))).toHaveLength(1);
  });

  test('heading and description update from props; the component renders exactly the slotted items', async ({ page }) => {
    await gotoStory(page, 'components-error-summary--default', TAG);
    const host = page.locator(TAG).first();
    await host.evaluate((el) => ((el as HTMLElement & { heading: string }).heading = 'Fix these fields'));
    await expect(page.locator(TAG).first().locator('[part="heading"]')).toHaveText('Fix these fields');
    await expect(page.getByRole('link')).toHaveCount(2);
    // Duplicate item links are a usage concern: whatever the consumer slots is what renders.
    await host.evaluate((el) => {
      const li = document.createElement('li');
      li.innerHTML = '<a href="#name">Enter your name</a>';
      el.append(li);
    });
    await expect(page.getByRole('link', { name: 'Enter your name' })).toHaveCount(2);
  });

  test('colors resolve through the component tokens, with no literal colors', async ({ page }) => {
    await gotoStory(page, 'components-error-summary--default', TAG);
    const host = page.locator(TAG).first();
    const part = (name: string) => host.evaluate((el, p) => getComputedStyle(el.shadowRoot!.querySelector(`[part="${p}"]`)!).color, name);
    expect(await part('heading')).toBe(await tokenColor(host, '--civic-error-summary-heading-fg'));
    // The item color lands on the consumer <li> through ::slotted.
    expect(await host.evaluate((el) => getComputedStyle(el.querySelector('li')!).color)).toBe(
      await tokenColor(host, '--civic-error-summary-item-fg'),
    );
    // The host is the root: bordered block in the error color.
    expect(await host.evaluate((el) => getComputedStyle(el).borderTopColor)).toBe(await tokenColor(host, '--civic-error-summary-border'));
  });

  test('right-to-left mirrors the flow and long item text wraps without clipping', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-error-summary--long-item-text', TAG);
    const host = page.locator(TAG).first();
    expect(await host.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await host.evaluate((el) => el.clientWidth));
    const linkLeft = (await page.getByRole('link').first().boundingBox())!.x;
    await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    const linkRtl = (await page.getByRole('link').first().boundingBox())!.x;
    expect(linkRtl).toBeGreaterThan(linkLeft);
    expect(await host.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await host.evaluate((el) => el.clientWidth));
  });

  test('has no axe violations', async ({ page }) => {
    for (const id of ['default', 'empty', 'long-item-text', 'rtl', 'programmatic-focus']) {
      await gotoStory(page, `components-error-summary--${id}`, TAG);
      expect(await axeViolations(page, TAG)).toEqual([]);
    }
  });
});
