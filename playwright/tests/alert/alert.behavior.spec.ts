import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, axNodes } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenLength, tokenPx, tokenSeconds } from '../../helpers/tokens';

const TAG = 'civic-alert';
const TAGS = [TAG, 'civic-alert-title', 'civic-alert-description', 'civic-alert-action'];

const css = (page: Page, selector: string, props: string[]) =>
  page.locator(selector).first().evaluate((el, names) => {
    const s = getComputedStyle(el);
    return Object.fromEntries(names.map((n) => [n, s.getPropertyValue(n)]));
  }, props);

const alertPx = <T extends string[]>(page: Page, tokens: [...T]) =>
  Promise.all(tokens.map((t) => tokenPx(page.locator(TAG).first(), t))) as Promise<{ [K in keyof T]: number }>;

test.describe('Alert', () => {
  test('registers every element of the family', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    for (const tag of TAGS) expect(await page.evaluate((t) => !!customElements.get(t), tag)).toBe(true);
  });

  test('neutral feedback is a polite status, danger an assertive alert', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('role', 'status');
    await expect(page.getByRole('alert')).toHaveCount(0);
    await gotoStory(page, 'components-alert--danger', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('role', 'alert');
    await expect(page.getByRole('status')).toHaveCount(0);
  });

  test('the live region exists before its content: an empty alert already has its role', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const cdp = await page.context().newCDPSession(page);
    const seen = await page.evaluate(async () => {
      const el = document.createElement('civic-alert');
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const before = el.getAttribute('role');
      el.textContent = 'Saved';
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return { before, after: el.getAttribute('role') };
    });
    expect(seen).toEqual({ before: 'status', after: 'status' });
    expect((await axNodes(cdp, 'status')).length).toBeGreaterThan(1);
  });

  test('role is set before the first render and never flickers', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const roles = await page.evaluate(async () => {
      const seen: (string | null)[] = [];
      const el = document.createElement('civic-alert');
      el.setAttribute('feedback', 'danger');
      new MutationObserver(() => seen.push(el.getAttribute('role'))).observe(el, { attributes: true, attributeFilter: ['role'] });
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return seen;
    });
    expect(roles).toEqual(['alert']);
  });

  test('the role follows feedback changes, and an authored role is kept', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const host = page.locator(TAG);
    await host.evaluate((el) => el.setAttribute('feedback', 'danger'));
    await expect(host).toHaveAttribute('role', 'alert');
    await host.evaluate((el) => el.setAttribute('feedback', 'neutral'));
    await expect(host).toHaveAttribute('role', 'status');
    const authored = await page.evaluate(async () => {
      const el = document.createElement('civic-alert');
      el.setAttribute('role', 'note');
      el.setAttribute('feedback', 'danger');
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      el.setAttribute('feedback', 'neutral');
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return el.getAttribute('role');
    });
    expect(authored).toBe('note');
    // If the author removes their role, the component resumes managing the live-region role
    // on the next update.
    const restored = await page.evaluate(async () => {
      const el = document.createElement('civic-alert');
      el.setAttribute('role', 'note');
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      el.removeAttribute('role');
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return el.getAttribute('role');
    });
    expect(restored).toBe('status');
  });

  test('is a bordered callout with token radius and padding', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    expect(await css(page, TAG, ['border-top-width', 'border-top-left-radius', 'padding-top', 'padding-left', 'font-size', 'display'])).toEqual({
      'border-top-width': await tokenLength(page.locator(TAG).first(), '--civic-alert-border-width'),
      'border-top-left-radius': await tokenLength(page.locator(TAG).first(), '--civic-alert-radius'),
      'padding-top': await tokenLength(page.locator(TAG).first(), '--civic-alert-padding-y'),
      'padding-left': await tokenLength(page.locator(TAG).first(), '--civic-alert-padding-x'),
      'font-size': await tokenLength(page.locator(TAG).first(), '--civic-alert-font-size'),
      display: 'grid',
    });
  });

  test('with an icon the text starts after the icon and the column gap, aligned with the title', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const [host, icon, title, description] = await Promise.all(
      [page.locator(TAG), page.locator('svg[slot="icon"]'), page.locator('civic-alert-title'), page.locator('civic-alert-description')].map((l) => l.boundingBox()),
    );
    const [border, padX, iconSize, gap] = await alertPx(page, ['--civic-alert-border-width', '--civic-alert-padding-x', '--civic-alert-icon-size', '--civic-alert-column-gap']);
    expect(icon).toMatchObject({ width: iconSize, height: iconSize });
    expect(Math.abs(icon!.x - (host!.x + border + padX))).toBeLessThanOrEqual(1);
    expect(Math.abs(title!.x - (icon!.x + iconSize + gap))).toBeLessThanOrEqual(1);
    expect(Math.abs(description!.x - title!.x)).toBeLessThanOrEqual(1);
    expect(description!.y).toBeGreaterThan(title!.y);
  });

  test('without an icon the text starts at the padding edge', async ({ page }) => {
    await gotoStory(page, 'components-alert--without-icon', TAG);
    const [host, title] = await Promise.all([page.locator(TAG).boundingBox(), page.locator('civic-alert-title').boundingBox()]);
    const [border, padX] = await alertPx(page, ['--civic-alert-border-width', '--civic-alert-padding-x']);
    expect(Math.abs(title!.x - (host!.x + border + padX))).toBeLessThanOrEqual(1);
  });

  test('an action sits at the end of the alert, spanning title and description', async ({ page }) => {
    await gotoStory(page, 'components-alert--with-action', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('data-has-action', '');
    const [host, title, description, action] = await Promise.all(
      [page.locator(TAG), page.locator('civic-alert-title'), page.locator('civic-alert-description'), page.locator('civic-alert-action')].map((l) => l.boundingBox()),
    );
    const [border, padX] = await alertPx(page, ['--civic-alert-border-width', '--civic-alert-padding-x']);
    expect(Math.abs(host!.x + host!.width - border - padX - (action!.x + action!.width))).toBeLessThanOrEqual(1);
    expect(title!.x + title!.width).toBeLessThanOrEqual(action!.x + 1);
    expect(action!.y).toBeLessThanOrEqual(title!.y + 1);
    expect(action!.y + action!.height).toBeGreaterThan(description!.y);
  });

  test('an action without an icon leaves no empty icon column: the title still starts at the padding edge', async ({ page }) => {
    await gotoStory(page, 'components-alert--with-action-no-icon', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('data-has-action', '');
    await expect(page.locator(TAG)).not.toHaveAttribute('data-has-icon', /.*/);
    const [host, title, action] = await Promise.all([page.locator(TAG), page.locator('civic-alert-title'), page.locator('civic-alert-action')].map((l) => l.boundingBox()));
    const [border, padX] = await alertPx(page, ['--civic-alert-border-width', '--civic-alert-padding-x']);
    expect(Math.abs(title!.x - (host!.x + border + padX))).toBeLessThanOrEqual(1);
    expect(title!.x + title!.width).toBeLessThanOrEqual(action!.x + 1);
  });

  // Narrow-inline amendment (2026-12-08): at container widths where the action would crowd the
  // text (~320px), it drops to its own row — the same container-query behavior as the banner.
  test('in a narrow container the action drops below the text, flush to the text edge', async ({ page }) => {
    for (const id of ['with-action', 'with-action-no-icon']) {
      await gotoStory(page, `components-alert--${id}`, TAG);
      await page.setViewportSize({ width: 1000, height: 600 });
      await page.evaluate(() => {
        const alert = document.querySelector<HTMLElement>('civic-alert')!;
        const box = document.createElement('div');
        box.style.inlineSize = '300px';
        alert.replaceWith(box);
        alert.style.inlineSize = '100%';
        box.append(alert);
      });
      await page.waitForTimeout(50);
      const [host, title, description, action] = await Promise.all(
        [page.locator(TAG), page.locator('civic-alert-title'), page.locator('civic-alert-description'), page.locator('civic-alert-action')].map((l) => l.boundingBox()),
      );
      // the action takes its own row below the description
      expect(action!.y).toBeGreaterThan(description!.y + description!.height);
      // nothing spills outside the narrow alert
      const alert = page.locator(TAG);
      expect(await alert.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual((await alert.evaluate((el) => el.clientWidth)) + 1);
      expect(action!.x).toBeGreaterThanOrEqual(host!.x - 1);
      expect(action!.x + action!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
      // flush to the text edge: aligned with the title (icon column + gap with an icon, padding edge without)
      expect(action!.x).toBeCloseTo(title!.x, 0);
      // Layout only: the wrapped action is still reachable in DOM order, and axe is clean.
      await page.locator('body').click();
      await page.keyboard.press('Tab');
      await expect(page.locator('civic-alert-action').getByRole('button', { name: 'Retry' })).toBeFocused();
      expect(await axeViolations(page, TAG, ['civic-button'])).toEqual([]);
    }
  });

  test('data-has-icon and data-has-action follow slotted content', async ({ page }) => {
    await gotoStory(page, 'components-alert--without-icon', TAG);
    const host = page.locator(TAG);
    await expect(host).not.toHaveAttribute('data-has-icon', /.*/);
    await host.evaluate((el) => el.insertAdjacentHTML('afterbegin', '<svg slot="icon" viewBox="0 0 24 24"></svg>'));
    await expect(host).toHaveAttribute('data-has-icon', '');
    await host.evaluate((el) => el.querySelector('[slot="icon"]')!.remove());
    await expect(host).not.toHaveAttribute('data-has-icon', /.*/);
  });

  for (const mode of ['light', 'dark']) {
    test(`uses feedback colors in ${mode} mode`, async ({ page }) => {
      await gotoStory(page, 'components-alert--variants', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      const [plain, danger] = [page.locator(`${TAG}[feedback="neutral"][layout="inline"]`), page.locator(`${TAG}[feedback="danger"][layout="inline"]`)];
      const color = (l: typeof plain, sel: string) => l.locator(sel).first().evaluate((el) => getComputedStyle(el).color);
      expect(await color(plain, ':scope')).toBe(await tokenColor(plain, '--civic-color-card-foreground'));
      expect(await color(plain, 'civic-alert-description')).toBe(await tokenColor(plain, '--civic-color-muted-foreground'));
      expect(await color(danger, ':scope')).toBe(await tokenColor(plain, '--civic-color-destructive'));
      expect(await color(danger, 'civic-alert-description')).toBe(await tokenColor(plain, '--civic-color-destructive'));
      expect(await plain.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(plain, '--civic-color-card'));
    });
  }

  test('the title is medium weight and is never truncated', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    await page.locator('civic-alert-title').evaluate((el) => (el.textContent = 'A very long title that would not fit on one line of a narrow alert at all, so it wraps'));
    expect(await css(page, 'civic-alert-title', ['font-weight', 'text-overflow', 'white-space'])).toEqual({ 'font-weight': '500', 'text-overflow': 'clip', 'white-space': 'normal' });
    expect((await page.locator('civic-alert-title').boundingBox())!.height).toBeGreaterThan(25);
  });

  test('has no axe violations', async ({ page }) => {
    for (const id of ['default', 'danger', 'without-icon', 'with-action', 'with-action-no-icon', 'title-only', 'variants']) {
      await gotoStory(page, `components-alert--${id}`, TAG);
      expect(await axeViolations(page, TAG, ['civic-button'])).toEqual([]);
    }
  });
});

// Banner layout amendment (2026-12-08): layout is presentation-only; the banner is a single-row
// strip in the solid feedback surface, with the action dropping below at ~40em.
test.describe('Alert banner', () => {
  test('layout reflects, defaults to inline, and switching it never changes the role', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const seen = await page.evaluate(async () => {
      const el = document.createElement('civic-alert');
      el.textContent = 'Saved';
      document.body.append(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const role = el.getAttribute('role');
      const initial = el.getAttribute('layout');
      el.setAttribute('layout', 'banner');
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const asBanner = el.getAttribute('layout');
      el.setAttribute('layout', 'inline');
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return { role, initial, asBanner, final: el.getAttribute('role'), reflected: el.hasAttribute('layout') };
    });
    expect(seen.initial).toBe('inline');
    expect(seen.asBanner).toBe('banner');
    expect(seen.role).toBe('status');
    expect(seen.final).toBe('status');
    expect(seen.reflected).toBe(true);
  });

  test('banner danger is still an assertive alert, banner neutral a polite status', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('role', 'alert');
    await gotoStory(page, 'components-alert--banner-neutral', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('role', 'status');
  });

  test('a banner is a single row: icon, title and description inline, action at the end', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    const boxes = await Promise.all(
      [page.locator(TAG), page.locator('svg[slot="icon"]'), page.locator('civic-alert-title'), page.locator('civic-alert-description'), page.locator('civic-alert-action')].map((l) => l.boundingBox()),
    );
    const [host, icon, title, description, action] = boxes;
    const tops = [icon!.y, title!.y, description!.y, action!.y];
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(12);
    expect(action!.x + action!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
    expect(title!.x).toBeGreaterThan(icon!.x);
    expect(description!.x).toBeGreaterThan(title!.x);
    expect(action!.x).toBeGreaterThan(description!.x);
    // icon / [title description] / action, with the banner inline gap between title and description
    const [padX, inlineGap] = await alertPx(page, ['--civic-alert-padding-x', '--civic-alert-banner-inline-gap']);
    expect(Math.abs(icon!.x - (host!.x + padX))).toBeLessThanOrEqual(1);
    expect(description!.x - (title!.x + title!.width)).toBeGreaterThanOrEqual(inlineGap - 1);
  });

  test('below 40em the action drops below, and the banner wraps safely at 320px', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    await page.setViewportSize({ width: 320, height: 600 });
    const [host, title, description, action] = await Promise.all(
      [page.locator(TAG), page.locator('civic-alert-title'), page.locator('civic-alert-description'), page.locator('civic-alert-action')].map((l) => l.boundingBox()),
    );
    expect(action!.y).toBeGreaterThan(title!.y + title!.height);
    // nothing spills outside the banner
    expect(action!.x).toBeGreaterThanOrEqual(host!.x - 1);
    expect(action!.x + action!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
    expect(description!.x + description!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
    // the wrapped action stays flush to the text edge: indented by the icon column + gap
    const [padX, iconSize, inlineGap] = await alertPx(page, ['--civic-alert-padding-x', '--civic-alert-icon-size', '--civic-alert-banner-inline-gap']);
    expect(action!.x).toBeCloseTo(host!.x + padX + iconSize + inlineGap, 0);
  });

  test('the neutral banner drops the action the same way when the row runs out', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-neutral', TAG);
    await page.setViewportSize({ width: 320, height: 600 });
    const [host, action] = await Promise.all([page.locator(TAG), page.locator('civic-alert-action')].map((l) => l.boundingBox()));
    expect(action!.y).toBeGreaterThan(host!.y + host!.height / 2);
    expect(action!.x).toBeGreaterThanOrEqual(host!.x - 1);
    expect(action!.x + action!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
    // no horizontal overflow at 320px
    const alert = page.locator(TAG);
    expect(await alert.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(await alert.evaluate((el) => el.clientWidth) + 1);
  });

  test('near the breakpoint both banners stay inside the row without overflow', async ({ page }) => {
    for (const id of ['banner-danger', 'banner-neutral']) {
      await gotoStory(page, `components-alert--${id}`, TAG);
      await page.setViewportSize({ width: 620, height: 600 });
      const host = await page.locator(TAG).boundingBox();
      const action = await page.locator('civic-alert-action').boundingBox();
      expect(action!.x).toBeGreaterThanOrEqual(host!.x - 1);
      expect(action!.x + action!.width).toBeLessThanOrEqual(host!.x + host!.width + 1);
    }
  });

  test('a banner without an icon puts the title at the padding edge', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    await page.evaluate(() => document.querySelector('civic-alert [slot="icon"]')?.remove());
    await page.waitForTimeout(50);
    const [host, title] = await Promise.all([page.locator(TAG), page.locator('civic-alert-title')].map((l) => l.boundingBox()));
    const padX = (await alertPx(page, ['--civic-alert-padding-x']))[0];
    expect(title!.x).toBeCloseTo(host!.x + padX, 0);
  });

  test('banner surfaces follow feedback: solid pair, no border, radius none, description not muted', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    const danger = page.locator(TAG);
    expect(await danger.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(danger, '--civic-alert-banner-bg'));
    expect(await danger.evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(danger, '--civic-alert-banner-fg'));
    expect(await danger.locator('civic-alert-description').evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(danger, '--civic-alert-banner-fg'));
    expect(await danger.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe('0px');
    expect(await danger.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe(await tokenLength(danger, '--civic-alert-banner-radius'));
    await gotoStory(page, 'components-alert--banner-neutral', TAG);
    const neutral = page.locator(TAG);
    expect(await neutral.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(neutral, '--civic-alert-banner-neutral-bg'));
    expect(await neutral.evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(neutral, '--civic-alert-banner-neutral-fg'));
    expect(await neutral.locator('civic-alert-description').evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(neutral, '--civic-alert-banner-neutral-fg'));
    expect(await neutral.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe('0px');
    expect(await neutral.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe(await tokenLength(neutral, '--civic-alert-banner-radius'));
  });

  for (const mode of ['light', 'dark']) {
    test(`banner contrast pairs hold in ${mode} mode`, async ({ page }) => {
      await gotoStory(page, 'components-alert--banner-danger', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      const danger = page.locator(TAG);
      expect(await danger.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(danger, '--civic-alert-banner-bg'));
      expect(await danger.evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(danger, '--civic-alert-banner-fg'));
      await gotoStory(page, 'components-alert--banner-neutral', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      const neutral = page.locator(TAG);
      expect(await neutral.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(neutral, '--civic-alert-banner-neutral-bg'));
      expect(await neutral.evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(neutral, '--civic-alert-banner-neutral-fg'));
    });
  }

  test('a banner in a narrow column on a wide viewport wraps by its own width, not the viewport', async ({ page }) => {
    await gotoStory(page, 'components-alert--banner-danger', TAG);
    await page.setViewportSize({ width: 1000, height: 600 });
    await page.evaluate(() => {
      const alert = document.querySelector('civic-alert')!;
      const box = document.createElement('div');
      box.style.inlineSize = '300px';
      alert.replaceWith(box);
      box.append(alert);
    });
    await page.waitForTimeout(50);
    // the wrap rules key off the banner's own width (container query), so the wrapped
    // action carries the text-edge indent even though the viewport is wide
    const [iconSize, inlineGap] = await alertPx(page, ['--civic-alert-icon-size', '--civic-alert-banner-inline-gap']);
    const indent = await page.locator('civic-alert-action').evaluate((el) => getComputedStyle(el).marginLeft);
    expect(indent).toBe(`${iconSize + inlineGap}px`);
  });

  test('has no axe violations on the banner stories', async ({ page }) => {
    for (const id of ['banner-neutral', 'banner-danger']) {
      await gotoStory(page, `components-alert--${id}`, TAG);
      expect(await axeViolations(page, TAG, ['civic-button'])).toEqual([]);
    }
  });
});

// SB-0137 one-time enter (amendment 2026-12-07, Q3).
test.describe('Alert enter', () => {
  // Appends a new alert (or re-appends an existing one) and reads its state one frame later.
  const insert = (page: Page, reuse = false) =>
    page.evaluate(async (again) => {
      let el = document.querySelector<HTMLElement>('#inserted');
      if (!again || !el) {
        el = document.createElement('civic-alert');
        el.id = 'inserted';
        el.innerHTML = '<civic-alert-title>Saved</civic-alert-title>';
      } else el.remove();
      document.body.append(el);
      await (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
      await new Promise((r) => requestAnimationFrame(r));
      const s = getComputedStyle(el);
      return { enter: el.hasAttribute('data-enter'), name: s.animationName, duration: s.animationDuration, opacity: Number(s.opacity), role: el.getAttribute('role') };
    }, reuse);

  test('an alert present when the story loads does not animate', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const host = page.locator(TAG).first();
    await expect(host).not.toHaveAttribute('data-enter');
    expect(await host.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('an alert inserted later plays one enter over the enter duration, with its role from the start', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    const state = await insert(page);
    expect(state.enter).toBe(true);
    expect(state.name).not.toBe('none');
    expect(parseFloat(state.duration)).toBeCloseTo(await tokenSeconds(page.locator(TAG).first(), '--civic-alert-enter-duration'), 3);
    expect(state.opacity).toBeLessThan(1);
    expect(state.role).toBe('status');
    await expect(page.locator('#inserted')).not.toHaveAttribute('data-enter');
    expect(await page.locator('#inserted').evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('moving an alert that has appeared does not replay the enter', async ({ page }) => {
    await gotoStory(page, 'components-alert--default', TAG);
    await insert(page);
    await expect(page.locator('#inserted')).not.toHaveAttribute('data-enter');
    const again = await insert(page, true);
    expect(again.enter).toBe(false);
    expect(again.name).toBe('none');
  });

  test('with reduced motion an inserted alert appears at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-alert--default', TAG);
    const state = await insert(page);
    expect(state.name).toBe('none');
    expect(state.opacity).toBe(1);
  });
});
