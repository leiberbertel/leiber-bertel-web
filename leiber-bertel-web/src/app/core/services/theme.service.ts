import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/** Same key and colors as the inline script in index.html. */
const STORAGE_KEY = 'selected-theme';
const THEME_COLOR: Record<Theme, string> = {
  light: '#E7E9EE',
  dark: '#0D0E12',
};

/**
 * Owns `data-theme` on `<html>`. The inline script in index.html sets it
 * before the first paint; this service reads it, toggles it, persists the
 * choice and keeps `theme-color` in step. Until the visitor picks a theme,
 * it follows `prefers-color-scheme`. During prerender it leaves the DOM alone,
 * so the inline script stays the only thing that sets the theme before paint.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly root = this.document.documentElement;
  private readonly media = this.document.defaultView?.matchMedia?.(
    '(prefers-color-scheme: dark)',
  );

  private readonly current = signal<Theme>(this.initialTheme());
  readonly theme = this.current.asReadonly();
  readonly isDark = computed(() => this.current() === 'dark');

  constructor() {
    this.apply(this.current());
    this.media?.addEventListener?.('change', (event) => {
      if (!this.stored()) {
        this.set(event.matches ? 'dark' : 'light', false);
      }
    });
  }

  toggle() {
    this.set(this.isDark() ? 'light' : 'dark');
  }

  set(theme: Theme, persist = true) {
    this.current.set(theme);
    this.apply(theme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Storage can be unavailable (private mode); the choice lasts the visit.
      }
    }
  }

  private initialTheme(): Theme {
    if (!this.isBrowser) return 'light';
    const fromDom = this.root.dataset['theme'];
    if (fromDom === 'light' || fromDom === 'dark') return fromDom;
    return this.stored() ?? (this.media?.matches ? 'dark' : 'light');
  }

  private stored(): Theme | null {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private apply(theme: Theme) {
    if (!this.isBrowser) return;
    this.root.dataset['theme'] = theme;
    this.document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => (meta.content = THEME_COLOR[theme]));
  }
}
