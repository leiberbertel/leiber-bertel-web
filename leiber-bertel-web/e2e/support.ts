import { readFileSync } from 'node:fs';
import { Page, expect } from '@playwright/test';

export type Lang = 'es' | 'en';
export const LANGS: readonly Lang[] = ['es', 'en'];

type Strings = Record<string, any>;
const i18n: Record<Lang, Strings> = {
  es: JSON.parse(readFileSync('public/assets/i18n/es.json', 'utf8')),
  en: JSON.parse(readFileSync('public/assets/i18n/en.json', 'utf8')),
};

/** UI string for `key` (`'NAV.MENU'`), from the same JSON files the app uses. */
export function t(lang: Lang, key: string): string {
  const value = key.split('.').reduce<any>((node, part) => node?.[part], i18n[lang]);
  if (typeof value !== 'string') throw new Error(`Missing i18n key ${lang}:${key}`);
  return value;
}

/** Same storage key as ThemeService and the inline theme script in index.html. */
export const THEME_KEY = 'selected-theme';

/**
 * Waits until Angular has hydrated the prerendered page: hydration removes the `ngh` attribute
 * from `<app-root>`. Typing into the form before that would leave the form model out of step.
 */
export async function waitForApp(page: Page): Promise<void> {
  const root = page.locator('app-root');
  await expect(root).toHaveAttribute('ng-version', /\d/);
  await expect(root).not.toHaveAttribute('ngh');
}
