import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { LANGS, THEME_KEY, waitForApp } from './support';

/** One case page is enough: every case shares the same template. Taken from the build. */
const CASE_SLUG = readdirSync('dist/leiber-bertel-web/browser/es/work').sort()[0];

const PAGES = [
  { name: 'home', path: '' },
  { name: 'case', path: `/work/${CASE_SLUG}` },
  { name: 'contact sent', path: '/contact/sent' },
  { name: '404', path: '/this-page-does-not-exist' },
];
const THEMES = ['light', 'dark'] as const;
/** Spec AC-A1: these fail the build; everything else is reported. */
const BLOCKING = new Set(['serious', 'critical']);

for (const lang of LANGS) {
  for (const theme of THEMES) {
    for (const { name, path } of PAGES) {
      test(`axe: ${name} (${lang}, ${theme})`, async ({ page }, testInfo) => {
        await page.emulateMedia({ colorScheme: theme });
        await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [THEME_KEY, theme]);
        await page.goto(`/${lang}${path}`);
        await waitForApp(page);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();

        const summary = results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.map((n) => n.target.join(' ')),
        }));
        await testInfo.attach('axe-violations.json', {
          body: JSON.stringify(summary, null, 2),
          contentType: 'application/json',
        });
        for (const v of summary.filter((v) => !BLOCKING.has(v.impact ?? ''))) {
          testInfo.annotations.push({ type: `axe ${v.impact}`, description: `${v.id}: ${v.help} (${v.nodes.length})` });
        }

        expect(summary.filter((v) => BLOCKING.has(v.impact ?? ''))).toEqual([]);
      });
    }
  }
}
