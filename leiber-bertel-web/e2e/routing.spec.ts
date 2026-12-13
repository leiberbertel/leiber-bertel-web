import { expect, test } from '@playwright/test';
import { LANGS, t, waitForApp } from './support';

test.describe('root redirect by browser language', () => {
  for (const [locale, lang] of [
    ['es-CO', 'es'],
    ['en-US', 'en'],
  ] as const) {
    test.describe(locale, () => {
      test.use({ locale });

      test(`/ goes to /${lang}`, async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(`/${lang}`);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
      });
    });
  }
});

test('an unknown path shows the 404 page and stays there', async ({ page }) => {
  const response = await page.goto('/en/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('en', 'NOT_FOUND.TITLE'));
  await expect(page).toHaveURL('/en/this-page-does-not-exist');
});

for (const lang of LANGS) {
  test.describe(`home (${lang})`, () => {
    test('has one H1 and the work section', async ({ page }) => {
      await page.goto(`/${lang}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(2);
      await expect(page.getByRole('region', { name: t(lang, 'WORK.TITLE') })).toBeVisible();
    });

    test('a case tile opens its case page', async ({ page }) => {
      await page.goto(`/${lang}`);
      await waitForApp(page);
      const link = page
        .getByRole('region', { name: t(lang, 'WORK.TITLE') })
        .getByRole('link', { name: t(lang, 'WORK.READ_CASE') })
        .first();
      const href = await link.getAttribute('href');
      expect(href).toMatch(new RegExp(`^/${lang}/work/[a-z0-9-]+$`));

      await link.click();
      await expect(page).toHaveURL(href!);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    });
  });
}

test('the language switcher keeps the same page', async ({ page }) => {
  await page.goto('/es');
  await waitForApp(page);
  const href = await page.getByRole('link', { name: t('es', 'WORK.READ_CASE') }).first().getAttribute('href');
  const slug = href!.split('/').pop();
  await page.goto(href!);
  await waitForApp(page);

  await page.getByRole('button', { name: t('es', 'NAV.LANGUAGE') }).click();
  await page.getByRole('button', { name: 'English' }).click();

  await expect(page).toHaveURL(`/en/work/${slug}`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: t('en', 'NAV.WORK'), exact: true })).toBeVisible();
});
