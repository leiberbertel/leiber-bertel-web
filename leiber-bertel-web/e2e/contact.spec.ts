import { Page, Route, expect, test } from '@playwright/test';
import { LANGS, Lang, t, waitForApp } from './support';

const FORMSPREE = 'https://formspree.io/**';

/** Every test answers Formspree itself; the real endpoint is never reached. */
async function mockFormspree(page: Page, status: number): Promise<{ posts: number }> {
  const calls = { posts: 0 };
  await page.route(FORMSPREE, async (route: Route) => {
    if (route.request().method() === 'POST') calls.posts++;
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(status < 400 ? { ok: true } : { errors: [{ message: 'mocked failure' }] }),
    });
  });
  return calls;
}

function field(page: Page, lang: Lang, key: string) {
  return page.getByRole('textbox', { name: t(lang, `CONTACT.FORM.${key}`), exact: true });
}

async function fillForm(page: Page, lang: Lang) {
  await field(page, lang, 'NAME').fill('Ada Lovelace');
  await field(page, lang, 'EMAIL').fill('ada@example.com');
  await field(page, lang, 'REASON').fill('Analytical engine');
  await field(page, lang, 'MESSAGE').fill('A test message from the E2E suite.');
}

const submit = (page: Page, lang: Lang) =>
  page.getByRole('button', { name: t(lang, 'CONTACT.FORM.SUBMIT') });

for (const lang of LANGS) {
  test.describe(`contact form (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${lang}#contact`);
      await waitForApp(page);
    });

    test('shows a message per invalid field and focuses the first one', async ({ page }) => {
      const calls = await mockFormspree(page, 200);
      await submit(page, lang).click();

      for (const key of ['NAME_REQUIRED', 'EMAIL_REQUIRED', 'REASON_REQUIRED', 'MESSAGE_REQUIRED']) {
        await expect(page.getByText(t(lang, `CONTACT.ERRORS.${key}`))).toBeVisible();
      }
      await expect(field(page, lang, 'NAME')).toBeFocused();
      await expect(field(page, lang, 'NAME')).toHaveAttribute('aria-invalid', 'true');

      await field(page, lang, 'EMAIL').fill('not-an-email');
      await field(page, lang, 'EMAIL').blur();
      await expect(page.getByText(t(lang, 'CONTACT.ERRORS.EMAIL_INVALID'))).toBeVisible();
      expect(calls.posts).toBe(0);
    });

    test('the send button fits its content, with the icon next to the label', async ({ page }) => {
      for (const width of [375, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const gap = await submit(page, lang).evaluate((button) => {
          const label = document.createRange();
          label.selectNodeContents(button.firstChild!);
          return button.querySelector('app-icon')!.getBoundingClientRect().left - label.getBoundingClientRect().right;
        });
        expect(gap, `gap at ${width}px`).toBeCloseTo(8, 0);
      }
    });

    test('a successful submit goes to the sent page', async ({ page }) => {
      const calls = await mockFormspree(page, 200);
      await fillForm(page, lang);
      await submit(page, lang).click();

      await expect(page).toHaveURL(`/${lang}/contact/sent`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t(lang, 'CONTACT_SENT.TITLE'));
      expect(calls.posts).toBe(1);
    });

    test('a failed submit keeps the data and shows the error', async ({ page }) => {
      const calls = await mockFormspree(page, 500);
      await fillForm(page, lang);
      await submit(page, lang).click();

      await expect(page.getByText(t(lang, 'CONTACT.SEND_ERROR'))).toBeVisible();
      await expect(page).toHaveURL(`/${lang}#contact`);
      await expect(field(page, lang, 'NAME')).toHaveValue('Ada Lovelace');
      await expect(field(page, lang, 'EMAIL')).toHaveValue('ada@example.com');
      await expect(field(page, lang, 'MESSAGE')).toHaveValue('A test message from the E2E suite.');
      await expect(submit(page, lang)).toBeEnabled();
      expect(calls.posts).toBe(1);
    });
  });
}
