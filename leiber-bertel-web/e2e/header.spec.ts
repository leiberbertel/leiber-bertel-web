import { expect, test } from '@playwright/test';
import { THEME_KEY, t, waitForApp } from './support';

test.describe('header menu on mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('opens, closes with Escape and returns focus to the menu button', async ({ page }) => {
    await page.goto('/en');
    await waitForApp(page);
    const menu = page.getByRole('button', { name: t('en', 'NAV.MENU') });
    const workLink = page.getByRole('link', { name: t('en', 'NAV.WORK'), exact: true });

    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(workLink).toBeHidden();

    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(workLink).toBeVisible();

    await workLink.focus();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(workLink).toBeHidden();
    await expect(menu).toBeFocused();
  });
});

test.describe('theme toggle', () => {
  // The system prefers light, so a dark page after reload can only come from the stored choice.
  test.use({ colorScheme: 'light' });

  test('persists across reload with no flash of the wrong theme', async ({ page }) => {
    // Records every value of `data-theme` and its value when <body> first exists,
    // which is before anything can be painted.
    await page.addInitScript(() => {
      const w = window as unknown as { __themes: string[]; __themeAtBody?: string };
      w.__themes = [];
      new MutationObserver(() => {
        const theme = document.documentElement?.dataset['theme'] ?? '';
        if (w.__themes.at(-1) !== theme) w.__themes.push(theme);
        if (w.__themeAtBody === undefined && document.body) w.__themeAtBody = theme;
      }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-theme'] });
    });

    await page.goto('/es');
    await waitForApp(page);
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');

    const toggle = page.getByRole('button', { name: t('es', 'NAV.THEME_DARK') });
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate((key) => localStorage.getItem(key), THEME_KEY)).toBe('dark');

    await page.reload();
    await waitForApp(page);
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    const seen = await page.evaluate(() => {
      const w = window as unknown as { __themes: string[]; __themeAtBody?: string };
      return { themes: w.__themes, atBody: w.__themeAtBody };
    });
    expect(seen.atBody).toBe('dark');
    expect(seen.themes.filter(Boolean)).toEqual(['dark']);
  });
});
