import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations } from '../../helpers/a11y';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenLength, tokenLineHeight, tokenNumber, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-card';
const TAGS = [TAG, 'civic-card-header', 'civic-card-title', 'civic-card-description', 'civic-card-action', 'civic-card-content', 'civic-card-footer'];

const style = (page: Page, selector: string, props: string[]) =>
  page.locator(selector).first().evaluate((el, names) => {
    const s = getComputedStyle(el);
    return Object.fromEntries(names.map((n) => [n, s.getPropertyValue(n)]));
  }, props);

test.describe('Card', () => {
  test('registers every element of the family', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    for (const tag of TAGS) expect(await page.evaluate((t) => !!customElements.get(t), tag)).toBe(true);
  });

  test('is a bordered surface with token radius, padding and gap', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    expect(await style(page, TAG, ['border-top-width', 'border-top-left-radius', 'padding-top', 'padding-bottom', 'row-gap', 'display', 'flex-direction'])).toEqual({
      'border-top-width': await tokenLength(page.locator(TAG).first(), '--civic-card-border-width'),
      'border-top-left-radius': await tokenLength(page.locator(TAG).first(), '--civic-card-radius'),
      'padding-top': await tokenLength(page.locator(TAG).first(), '--civic-card-padding'),
      'padding-bottom': await tokenLength(page.locator(TAG).first(), '--civic-card-padding'),
      'row-gap': await tokenLength(page.locator(TAG).first(), '--civic-card-gap'),
      display: 'flex',
      'flex-direction': 'column',
    });
  });

  test('size reflects and small tightens padding, gap and the inset of every part', async ({ page }) => {
    await gotoStory(page, 'components-card--small', TAG);
    await expect(page.locator(TAG)).toHaveAttribute('size', 'small');
    const small = await tokenLength(page.locator(TAG), '--civic-card-padding-sm');
    expect(await style(page, TAG, ['padding-top', 'row-gap'])).toEqual({ 'padding-top': small, 'row-gap': await tokenLength(page.locator(TAG), '--civic-card-gap-sm') });
    for (const part of ['civic-card-header', 'civic-card-content', 'civic-card-footer']) expect((await style(page, part, ['padding-left']))['padding-left']).toBe(small);
    await page.locator(TAG).evaluate((el) => ((el as HTMLElement & { size: string }).size = 'medium'));
    await expect(page.locator(TAG)).toHaveAttribute('size', 'medium');
    const regular = await tokenLength(page.locator(TAG), '--civic-card-padding');
    for (const part of ['civic-card-header', 'civic-card-content', 'civic-card-footer']) expect((await style(page, part, ['padding-left']))['padding-left']).toBe(regular);
  });

  test('parts inset by the default padding outside a card', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    const padding = await page.evaluate(() => {
      const el = document.createElement('civic-card-content');
      document.body.append(el);
      return getComputedStyle(el).paddingLeft;
    });
    expect(padding).toBe(await tokenLength(page.locator(TAG), '--civic-card-padding'));
  });

  for (const mode of ['light', 'dark']) {
    test(`uses the card colors in ${mode} mode`, async ({ page }) => {
      await gotoStory(page, 'components-card--default', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      const host = page.locator(TAG);
      expect((await style(page, TAG, ['background-color']))['background-color']).toBe(await tokenColor(host, '--civic-color-card'));
      expect((await style(page, TAG, ['color']))['color']).toBe(await tokenColor(host, '--civic-color-card-foreground'));
      expect((await style(page, TAG, ['border-top-color']))['border-top-color']).toBe(await tokenColor(host, '--civic-color-border'));
      expect((await style(page, 'civic-card-description', ['color']))['color']).toBe(await tokenColor(host, '--civic-color-muted-foreground'));
    });
  }

  test('title and description take their token type', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    const title = page.locator('civic-card-title').first();
    expect(await style(page, 'civic-card-title', ['font-size', 'font-weight', 'line-height'])).toEqual({
      'font-size': await tokenLength(title, '--civic-card-title-font-size'),
      'font-weight': String(await tokenNumber(title, '--civic-card-title-font-weight')),
      'line-height': await tokenLineHeight(title, '--civic-card-title-line-height', '--civic-card-title-font-size'),
    });
    expect((await style(page, 'civic-card-description', ['font-size']))['font-size']).toBe(await tokenLength(title, '--civic-card-description-font-size'));
  });

  test('header without an action has no data-has-action and keeps one column', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    await expect(page.locator('civic-card-header')).not.toHaveAttribute('data-has-action', /.*/);
  });

  test('header with an action puts it at the end, spanning both rows', async ({ page }) => {
    await gotoStory(page, 'components-card--with-action', TAG);
    const header = page.locator('civic-card-header');
    await expect(header).toHaveAttribute('data-has-action', '');
    const [h, title, description, action] = await Promise.all(
      [header, page.locator('civic-card-title'), page.locator('civic-card-description'), page.locator('civic-card-action')].map((l) => l.boundingBox()),
    );
    const inset = await tokenPx(header, '--civic-card-padding');
    expect(Math.abs(title!.x - h!.x - inset)).toBeLessThanOrEqual(1);
    expect(Math.abs(h!.x + h!.width - inset - (action!.x + action!.width))).toBeLessThanOrEqual(1);
    expect(action!.y).toBeLessThanOrEqual(title!.y + 1);
    // Its own height depends on the control size, so spanning is read from the grid placement: a row-gap bigger than the action would otherwise end above the description.
    expect(await page.locator('civic-card-action').evaluate((el) => getComputedStyle(el).gridRowEnd)).toBe('span 2');
    expect(description!.y).toBeGreaterThan(title!.y);
    expect(title!.x + title!.width).toBeLessThanOrEqual(action!.x + 1);
  });

  test('data-has-action follows an action added and removed later', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    const header = page.locator('civic-card-header');
    await header.evaluate((el) => el.append(document.createElement('civic-card-action')));
    await expect(header).toHaveAttribute('data-has-action', '');
    await header.evaluate((el) => el.querySelector('civic-card-action')!.remove());
    await expect(header).not.toHaveAttribute('data-has-action', /.*/);
  });

  test('adds no roles or ARIA to any part', async ({ page }) => {
    await gotoStory(page, 'components-card--with-action', TAG);
    const found = await page.evaluate((tags) => tags.flatMap((t) => [...document.querySelectorAll(t)].flatMap((el) => el.getAttributeNames().filter((a) => a === 'role' || a.startsWith('aria-')))), TAGS);
    expect(found).toEqual([]);
  });

  test('renders content in reading order', async ({ page }) => {
    await gotoStory(page, 'components-card--with-action', TAG);
    expect(await page.locator(TAG).innerText()).toBe('Weekly summary\nActivity from the last seven days.\nRefresh\nTotals and trends appear here.\nView report');
  });

  test('has no axe violations', async ({ page }) => {
    for (const id of ['components-card--default', 'components-card--with-action', 'components-card--small', 'components-card--content-only']) {
      await gotoStory(page, id, TAG);
      expect(await axeViolations(page, TAG, ['civic-button'])).toEqual([]);
    }
  });
});

// civic-card-media (SB-0139): full-bleed photo, illustration or motif tile at the top of the card, with an optional credit.
const MEDIA = 'civic-card-media';

// A part inside the media's shadow root, located for boxes and computed style.
const mediaPart = (page: Page, part: string, index = 0) => page.locator(MEDIA).nth(index).locator(`[part~="${part}"]`);

// A tiny local image so the tests never reach the network: a 4:3 SVG drawn as a data URL.
const LOCAL_IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="#5b7a99"/></svg>')}`;

const slotImage = (page: Page, mode: 'append' | 'replace') =>
  page.locator(MEDIA).evaluate(
    (el, [src, how]) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      if (how === 'append') el.append(img);
      else el.replaceChildren(img);
    },
    [LOCAL_IMG, mode] as [string, string],
  );

test.describe('Card media', () => {
  test('registers civic-card-media with a ratio that reflects and defaults to 4/3', async ({ page }) => {
    await gotoStory(page, 'components-card--motif-fallback', TAG);
    expect(await page.evaluate((t) => !!customElements.get(t), MEDIA)).toBe(true);
    const media = page.locator(MEDIA);
    await expect(media).toHaveAttribute('ratio', '4/3');
    expect(await mediaPart(page, 'frame').evaluate((el) => getComputedStyle(el).aspectRatio)).toBe('4 / 3');
    await media.evaluate((el) => ((el as HTMLElement & { ratio: string }).ratio = '16/9'));
    await expect(media).toHaveAttribute('ratio', '16/9');
    expect(await mediaPart(page, 'frame').evaluate((el) => getComputedStyle(el).aspectRatio)).toBe('16 / 9');
    const frame = (await mediaPart(page, 'frame').boundingBox())!;
    expect(Math.abs(frame.width / frame.height - 16 / 9)).toBeLessThan(0.02);
  });

  test('exposes the frame, motif and credit parts', async ({ page }) => {
    await gotoStory(page, 'components-card--wide-photo', TAG);
    await expect(page.locator(MEDIA)).toHaveAttribute('ratio', '16/9');
    await expect(mediaPart(page, 'frame')).toHaveCount(1);
    await expect(mediaPart(page, 'credit')).toHaveCount(1);
    await gotoStory(page, 'components-card--motif-fallback', TAG);
    await expect(mediaPart(page, 'motif')).toHaveCount(1);
  });

  test('is full-bleed: the card sets data-has-media, drops its top padding and the frame meets the border', async ({ page }) => {
    await gotoStory(page, 'components-card--with-photo', TAG);
    const card = page.locator(TAG);
    await expect(card).toHaveAttribute('data-has-media', '');
    expect((await style(page, TAG, ['padding-top']))['padding-top']).toBe('0px');
    const border = await tokenPx(card, '--civic-card-border-width');
    const [c, frame] = await Promise.all([card.boundingBox(), mediaPart(page, 'frame').boundingBox()]);
    expect(Math.abs(frame!.y - c!.y - border)).toBeLessThanOrEqual(1);
    expect(Math.abs(frame!.x - c!.x - border)).toBeLessThanOrEqual(1);
    expect(Math.abs(frame!.width - (c!.width - 2 * border))).toBeLessThanOrEqual(1);
    // The top corners follow the card radius inside the border; the bottom corners are square.
    const radius = (await tokenPx(card, '--civic-card-radius')) - border;
    const corners = await mediaPart(page, 'frame').evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomLeftRadius, s.borderBottomRightRadius];
    });
    expect(corners).toEqual([`${radius}px`, `${radius}px`, '0px', '0px']);
  });

  test('data-has-media follows the media added and removed, and only when it comes first', async ({ page }) => {
    await gotoStory(page, 'components-card--default', TAG);
    const card = page.locator(TAG);
    await expect(card).not.toHaveAttribute('data-has-media', /.*/);
    await card.evaluate((el) => el.prepend(document.createElement('civic-card-media')));
    await expect(card).toHaveAttribute('data-has-media', '');
    expect((await style(page, TAG, ['padding-top']))['padding-top']).toBe('0px');
    await card.evaluate((el) => el.querySelector('civic-card-media')!.remove());
    await expect(card).not.toHaveAttribute('data-has-media', /.*/);
    expect((await style(page, TAG, ['padding-top']))['padding-top']).toBe(await tokenLength(card, '--civic-card-padding'));
    await card.evaluate((el) => el.append(document.createElement('civic-card-media')));
    await expect(card).not.toHaveAttribute('data-has-media', /.*/);
  });

  for (const mode of ['light', 'dark']) {
    test(`binds the ground, motif and credit tokens in ${mode} mode`, async ({ page }) => {
      await gotoStory(page, 'components-card--motif-fallback', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      let card = page.locator(TAG);
      const frame = await mediaPart(page, 'frame').evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(frame).toBe(await tokenColor(card, '--civic-card-media-bg'));
      expect(frame).toBe(await tokenColor(card, '--civic-illustration-surface'));
      const motif = await mediaPart(page, 'motif').evaluate((el) => getComputedStyle(el).color);
      expect(motif).toBe(await tokenColor(card, '--civic-card-media-motif'));
      expect(motif).toBe(await tokenColor(card, '--civic-color-band-motif'));

      await gotoStory(page, 'components-card--wide-photo', TAG);
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      card = page.locator(TAG);
      const s = await mediaPart(page, 'credit').evaluate((el) => {
        const c = getComputedStyle(el);
        return { color: c.color, fontSize: c.fontSize, lineHeight: c.lineHeight };
      });
      expect(s.color).toBe(await tokenColor(card, '--civic-card-media-credit-fg'));
      expect(s.color).toBe(await tokenColor(card, '--civic-color-muted-foreground'));
      expect(s.fontSize).toBe(await tokenLength(card, '--civic-card-media-credit-font-size'));
      expect(s.lineHeight).toBe(await tokenLineHeight(card, '--civic-card-media-credit-line-height', '--civic-card-media-credit-font-size'));
    });
  }

  test('puts the credit under the frame at the credit gap, inset like the header', async ({ page }) => {
    await gotoStory(page, 'components-card--wide-photo', TAG);
    const card = page.locator(TAG);
    const [frame, credit, title] = await Promise.all([mediaPart(page, 'frame').boundingBox(), page.locator('[slot="credit"]').boundingBox(), page.locator('civic-card-title').boundingBox()]);
    expect(Math.abs(credit!.y - (frame!.y + frame!.height) - (await tokenPx(card, '--civic-card-media-credit-gap')))).toBeLessThanOrEqual(1);
    expect(Math.abs(credit!.x - title!.x)).toBeLessThanOrEqual(1);
    expect(title!.y).toBeGreaterThan(credit!.y);
  });

  test('hides the credit part when the slot is empty', async ({ page }) => {
    await gotoStory(page, 'components-card--motif-fallback', TAG);
    expect(await mediaPart(page, 'credit').evaluate((el) => getComputedStyle(el).display)).toBe('none');
  });

  test('desaturates a slotted photo with the saturation token and covers the frame', async ({ page }) => {
    await gotoStory(page, 'components-card--wide-photo', TAG);
    const card = page.locator(TAG);
    const factor = await tokenNumber(card, '--civic-card-media-saturation');
    expect(factor).toBe(await tokenNumber(card, '--civic-imagery-saturation'));
    expect(await page.locator(`${MEDIA} > picture`).evaluate((el) => getComputedStyle(el).filter)).toBe(`saturate(${factor})`);

    // A plain img (the documented default) is filtered too and fills the frame with object-fit: cover.
    await slotImage(page, 'replace');
    const img = page.locator(`${MEDIA} > img`);
    expect(await img.evaluate((el) => ({ filter: getComputedStyle(el).filter, fit: getComputedStyle(el).objectFit }))).toEqual({ filter: `saturate(${factor})`, fit: 'cover' });
    const [box, frame] = await Promise.all([img.boundingBox(), mediaPart(page, 'frame').boundingBox()]);
    expect(Math.abs(box!.width - frame!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(box!.height - frame!.height)).toBeLessThanOrEqual(1);
  });

  test('draws the motif tile, aria-hidden, only when no media is slotted', async ({ page }) => {
    await gotoStory(page, 'components-card--motif-fallback', TAG);
    const motif = mediaPart(page, 'motif');
    await expect(motif).toBeVisible();
    await expect(motif).toHaveAttribute('aria-hidden', 'true');
    await slotImage(page, 'append');
    await expect(motif).toHaveCount(0);
    await gotoStory(page, 'components-card--with-photo', TAG);
    await expect(mediaPart(page, 'motif')).toHaveCount(0);
  });

  test('a decorative photo with alt="" stays out of the accessibility tree', async ({ page }) => {
    await gotoStory(page, 'components-card--with-photo', TAG);
    await slotImage(page, 'replace');
    await expect(page.locator(`${MEDIA} > img`)).toHaveAttribute('alt', '');
    await expect(page.getByRole('img')).toHaveCount(0);
    expect(await axeViolations(page, TAG)).toEqual([]);
  });

  test('keeps the photo alt text and reads media, credit, header in order', async ({ page }) => {
    await gotoStory(page, 'components-card--wide-photo', TAG);
    await expect(page.getByRole('img')).toHaveAccessibleName(/narrow lane between old rubble-stone houses/);
    const text = await page.locator(TAG).innerText();
    const credit = text.indexOf('Photo:');
    expect(credit).toBeGreaterThanOrEqual(0);
    expect(credit).toBeLessThan(text.indexOf(await page.locator('civic-card-title').innerText()));
  });

  test('adds no roles or ARIA to civic-card-media', async ({ page }) => {
    for (const id of ['with-photo', 'wide-photo', 'motif-fallback']) {
      await gotoStory(page, `components-card--${id}`, TAG);
      expect(await page.locator(MEDIA).evaluate((el) => el.getAttributeNames().filter((a) => a === 'role' || a.startsWith('aria-')))).toEqual([]);
    }
  });

  test('has no axe violations with media, in light and dark', async ({ page }) => {
    for (const id of ['with-photo', 'wide-photo', 'motif-fallback']) {
      for (const mode of ['light', 'dark']) {
        await gotoStory(page, `components-card--${id}`, TAG);
        await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
        expect(await axeViolations(page, TAG, ['civic-button'])).toEqual([]);
      }
    }
  });
});
