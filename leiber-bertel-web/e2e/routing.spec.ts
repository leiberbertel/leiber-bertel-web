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

test.describe('unknown paths answer HTTP 404 with a noindex not-found page', () => {
  for (const [path, lang] of [
    ['/es/no-existe', 'es'],
    ['/en/foo', 'en'],
    ['/xyz', 'es'],
    ['/es/work/unknown-slug', 'es'],
  ] as const) {
    test(path, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      expect(await response?.text()).toMatch(/<meta name="robots" content="noindex[^"]*">/);
      await waitForApp(page);
      await expect(page).toHaveTitle(new RegExp(`^${t(lang, 'NOT_FOUND.TITLE')} — `));
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page).toHaveURL(path);
    });
  }
});

const GOOGLE_VERIFICATION = 'google3c95d9fec209bff8.html';

test('pages, sitemap.xml, robots.txt and root files answer 200', async ({ request }) => {
  for (const path of ['/es', '/en/contact/sent', '/sitemap.xml', '/robots.txt', '/404.html', `/${GOOGLE_VERIFICATION}`]) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(200);
  }
  const google = await request.get(`/${GOOGLE_VERIFICATION}`, { maxRedirects: 0 });
  expect(await google.text()).toBe(`google-site-verification: ${GOOGLE_VERIFICATION}`);
});

for (const lang of LANGS) {
  test.describe(`home (${lang})`, () => {
    test('has the page title, also in Open Graph and the Twitter card', async ({ page }) => {
      const title = 'Leiber Bertel — Software Engineer';
      await page.goto(`/${lang}`);
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
    });

    test('has one H1 and the work section', async ({ page }) => {
      await page.goto(`/${lang}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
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
