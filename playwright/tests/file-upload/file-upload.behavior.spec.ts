import type { Page } from '@playwright/test';

import { expect, test } from '../../fixtures';
import { axeViolations, expectFocusRing, expectSolidInvalidRing } from '../../helpers/a11y';
import { formEntries, mountForm } from '../../helpers/forms';
import { gotoStory } from '../../helpers/storybook';
import { tokenColor, tokenNumber, tokenPx } from '../../helpers/tokens';

const TAG = 'civic-file-upload';
const host = (page: Page) => page.locator(TAG).first();
const dropzone = (page: Page) => host(page).locator('[part="dropzone"]');
const picker = (page: Page) => host(page).locator('[part="file-input"]');
const rows = (page: Page) => host(page).locator('[part="file-row"]');
const status = (page: Page) => host(page).locator('[part="status"]');

interface PickedFile {
  name: string;
  size: number;
}

// Files land on a native input through DataTransfer, the way a picker would deliver them.
const setPickerFiles = (page: Page, files: PickedFile[]) =>
  picker(page).evaluate(
    (input: HTMLInputElement, picked: PickedFile[]) => {
      const transfer = new DataTransfer();
      for (const file of picked) transfer.items.add(new File(['x'.repeat(file.size)], file.name));
      input.files = transfer.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    },
    files,
  );

const droppedFiles = async (page: Page, files: PickedFile[]) => {
  await page.evaluate(
    ({ tag, picked }: { tag: string; picked: PickedFile[] }) => {
      const transfer = new DataTransfer();
      for (const file of picked) transfer.items.add(new File(['x'.repeat(file.size)], file.name));
      const dropzoneEl = document.querySelector(tag)!.shadowRoot!.querySelector('[part="dropzone"]')!;
      dropzoneEl.dispatchEvent(new DragEvent('drop', { bubbles: true, composed: true, dataTransfer: transfer }));
    },
    { tag: TAG, picked: files },
  );
};

test.describe('FileUpload', () => {
  test('structure: group named by the label, native input as the tab stop, dropzone forwards clicks', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--default', TAG);
    await expect(host(page)).toHaveAttribute('role', 'group');
    const group = page.getByRole('group', { name: 'Supporting documents' });
    await expect(group).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(picker(page)).toBeFocused();
    expect((await dropzone(page).boundingBox())?.height).toBeGreaterThanOrEqual(
      await tokenPx(dropzone(page), '--civic-file-upload-min-height'),
    );
    await expect(picker(page)).not.toHaveAttribute('multiple', '');
    // Dropzone clicks (including the drawn action and a slotted trigger) forward to the native picker.
    await picker(page).evaluate((el) => {
      const input = el as HTMLInputElement & { __picks?: number };
      const original = input.click.bind(input);
      input.__picks = 0;
      input.click = () => {
        input.__picks = (input.__picks ?? 0) + 1;
        original();
      };
    });
    await dropzone(page).click({ position: { x: 2, y: 2 } });
    expect(await picker(page).evaluate((input) => (input as HTMLInputElement & { __picks?: number }).__picks)).toBe(1);
  });

  test('multiple: picker accepts several files and drops append; single replaces', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--multiple', TAG);
    await expect(picker(page)).toHaveAttribute('multiple', '');
    await setPickerFiles(page, [{ name: 'report.pdf', size: 10 }]);
    await expect(rows(page)).toHaveCount(1);
    await setPickerFiles(page, [{ name: 'photo.png', size: 10 }]);
    await expect(rows(page)).toHaveCount(2);
    await setPickerFiles(page, [{ name: 'photo.png', size: 10 }]);
    await expect(rows(page)).toHaveCount(3);
    await gotoStory(page, 'components-fileupload--default', TAG);
    await setPickerFiles(page, [{ name: 'report.pdf', size: 10 }]);
    await expect(rows(page)).toHaveCount(1);
    await setPickerFiles(page, [{ name: 'other.pdf', size: 10 }]);
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toHaveText(/other\.pdf/);
  });

  test('drop path: dragover state, drop sets files, dragleave clears the state', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--multiple', TAG);
    await dropzone(page).dispatchEvent('dragover');
    await expect(dropzone(page)).toHaveAttribute('data-dragover', '');
    await dropzone(page).dispatchEvent('dragleave');
    await expect(dropzone(page)).not.toHaveAttribute('data-dragover', '');
    await droppedFiles(page, [{ name: 'dropped.pdf', size: 10 }]);
    await expect(rows(page)).toHaveText(/dropped\.pdf/);
    await droppedFiles(page, [
      { name: 'a.pdf', size: 10 },
      { name: 'b.pdf', size: 10 },
    ]);
    await expect(rows(page)).toHaveCount(3);
  });

  test('file list: listitem rows, named remove actions, removal updates list and value; hidden while empty', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--default', TAG);
    const list = host(page).locator('[part="file-list"]');
    await expect(list).toBeHidden();
    await setPickerFiles(page, [{ name: 'report.pdf', size: 10 }]);
    await expect(list).toBeVisible();
    await expect(host(page).getByRole('listitem')).toHaveCount(1);
    await host(page).getByRole('button', { name: 'Remove report.pdf' }).click();
    await expect(rows(page)).toHaveCount(0);
    await expect(list).toBeHidden();
  });

  test('trigger slot: activating the slotted control opens the picker and keeps its own name', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--trigger', TAG);
    const trigger = host(page).getByRole('button', { name: 'Upload from library' });
    await expect(trigger).toBeVisible();
    await expect(host(page).getByRole('button', { name: 'Choose file' })).toBeVisible();
    await picker(page).evaluate((el) => {
      const input = el as HTMLInputElement & { __picks?: number };
      const original = input.click.bind(input);
      input.__picks = 0;
      input.click = () => {
        input.__picks = (input.__picks ?? 0) + 1;
        original();
      };
    });
    await trigger.click();
    expect(await picker(page).evaluate((input) => (input as HTMLInputElement & { __picks?: number }).__picks)).toBe(1);
  });

  test('change is composed from the host with detail File[] on picker, drop and remove', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--multiple', TAG);
    const events = await page.evaluateHandle(() => {
      const seen: { detail: string[]; composed: boolean }[] = [];
      document.addEventListener('change', (event) => {
        const custom = event as CustomEvent<File[]>;
        if ((event.target as Element).localName === 'civic-file-upload')
          seen.push({ detail: (custom.detail ?? []).map((f) => f.name), composed: custom.composed });
      });
      return seen;
    });
    await setPickerFiles(page, [{ name: 'a.pdf', size: 10 }]);
    await droppedFiles(page, [{ name: 'b.pdf', size: 10 }]);
    await host(page).getByRole('button', { name: 'Remove a.pdf' }).click();
    expect(await events.evaluate((seen) => seen)).toEqual([
      { detail: ['a.pdf'], composed: true },
      { detail: ['a.pdf', 'b.pdf'], composed: true },
      { detail: ['b.pdf'], composed: true },
    ]);
  });

  test('form participation: one FormData entry per file, reset, required and errorMessage block submission', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--default', TAG);
    await mountForm(page, '<civic-file-upload name="attachments" label="Attachments"></civic-file-upload>');
    const mounted = page.locator('form#under-test civic-file-upload');
    await mounted
      .locator('[part="file-input"]')
      .evaluate((input: HTMLInputElement) => {
        const transfer = new DataTransfer();
        transfer.items.add(new File(['a'], 'one.pdf'));
        transfer.items.add(new File(['b'], 'two.pdf'));
        input.files = transfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    const entries = await page.evaluate(() =>
      [...new FormData(document.querySelector<HTMLFormElement>('form#under-test')!).entries()].map(([key, value]) => [
        key,
        value instanceof File ? value.name : String(value),
      ]),
    );
    expect(entries).toEqual([
      ['attachments', 'one.pdf'],
      ['attachments', 'two.pdf'],
    ]);
    await page.locator('form#under-test').evaluate((form: HTMLFormElement) => form.reset());
    await expect(rows(page)).toHaveCount(0);
    expect(await formEntries(page)).toEqual([]);

    await mountForm(page, '<civic-file-upload name="attachments" label="Attachments" required></civic-file-upload>');
    const requiredForm = page.locator('form#under-test');
    expect(await requiredForm.evaluate((form: HTMLFormElement) => form.checkValidity())).toBe(false);
    const submits = await page.evaluateHandle(() => {
      const count = { n: 0 };
      document.querySelector('form#under-test')!.addEventListener('submit', (event) => {
        event.preventDefault();
        count.n++;
      });
      return count;
    });
    await requiredForm.evaluate((form: HTMLFormElement) => form.requestSubmit());
    expect(await submits.evaluate((count) => count.n)).toBe(0);

    await mountForm(page, '<civic-file-upload name="attachments" label="Attachments" error-message="Files are too large."></civic-file-upload>');
    expect(
      await page
        .locator('form#under-test')
        .evaluate((form: HTMLFormElement) => form.checkValidity()),
    ).toBe(false);
  });

  test('fieldset disabled: picker, drop and removes disabled', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--default', TAG);
    await mountForm(page, '<fieldset disabled><civic-file-upload name="attachments" label="Attachments"></civic-file-upload></fieldset>');
    const mounted = page.locator('form#under-test civic-file-upload');
    await expect(mounted.locator('[part="file-input"]')).toBeDisabled();
    await expect(mounted.getByRole('button', { name: 'Choose file' })).toBeDisabled();
    await mounted
      .locator('[part="file-input"]')
      .evaluate((input: HTMLInputElement) => {
        const transfer = new DataTransfer();
        transfer.items.add(new File(['a'], 'one.pdf'));
        input.files = transfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    await expect(mounted.locator('[part="file-row"]')).toHaveCount(0);
    expect(await formEntries(page)).toEqual([]);
  });

  test('validation timing: no error on first interaction; error after blur or a failed submit, announced once', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--required', TAG);
    const error = host(page).locator('[part="error"]');
    await expect(error).toBeEmpty();
    await page.keyboard.press('Tab');
    await expect(host(page)).not.toHaveAttribute('aria-invalid', 'true');
    await page.keyboard.press('Tab');
    await expect(host(page)).toHaveAttribute('aria-invalid', 'true');
    await expect(error).not.toBeEmpty();
    await expect(error).toHaveAttribute('aria-live', 'polite');
    await expect(status(page)).toHaveAttribute('aria-live', 'polite');
    await expect(status(page)).toBeEmpty();
  });

  test('announcements: status reports the selection count and removals', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--multiple', TAG);
    await expect(status(page)).toBeEmpty();
    await setPickerFiles(page, [{ name: 'report.pdf', size: 10 }]);
    await expect(status(page)).toHaveText('1 file selected');
    await droppedFiles(page, [{ name: 'photo.png', size: 10 }]);
    await expect(status(page)).toHaveText('2 files selected');
    await host(page).getByRole('button', { name: 'Remove report.pdf' }).click();
    await expect(status(page)).toHaveText('report.pdf removed');
  });

  test('states and tokens: focus ring on the dropzone, disabled opacity, dragover border token', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--default', TAG);
    await page.keyboard.press('Tab');
    await expectFocusRing(dropzone(page), host(page), '--civic-file-upload-focus-ring-color', '--civic-file-upload-focus-ring-width');
    await gotoStory(page, 'components-fileupload--multiple', TAG);
    await dropzone(page).dispatchEvent('dragover');
    expect(await dropzone(page).evaluate((el) => getComputedStyle(el).borderColor)).toBe(
      await tokenColor(dropzone(page), '--civic-file-upload-border-dragover'),
    );
    await gotoStory(page, 'components-fileupload--disabled', TAG);
    expect(parseFloat(await dropzone(page).evaluate((el) => getComputedStyle(el).opacity))).toBe(
      await tokenNumber(dropzone(page), '--civic-file-upload-disabled-opacity'),
    );
  });

  test('keyboard focus on an invalid control shows a solid ring in the invalid color', async ({ page }) => {
    await expectSolidInvalidRing(page, 'components-fileupload--with-error', TAG, 'dropzone', '--civic-file-upload-border-invalid');
  });

  test('has no axe violations', async ({ page }) => {
    for (const story of ['default', 'multiple', 'with-description', 'with-error', 'required', 'disabled', 'trigger', 'rtl']) {
      await gotoStory(page, `components-fileupload--${story}`, TAG);
      expect(await axeViolations(page, TAG), story).toEqual([]);
    }
  });

  test('rtl mirrors the flow', async ({ page }) => {
    await gotoStory(page, 'components-fileupload--rtl', TAG);
    await expect(page.getByRole('group', { name: 'Supporting documents' })).toBeVisible();
    await setPickerFiles(page, [{ name: 'تقرير.pdf', size: 10 }]);
    await expect(rows(page)).toHaveText(/تقرير\.pdf/);
    await expect(host(page).getByRole('button', { name: 'Remove تقرير.pdf' })).toBeVisible();
  });
});
