import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;
  let meta: HTMLMetaElement;

  beforeEach(() => {
    localStorage.removeItem('selected-theme');
    delete root.dataset['theme'];
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  });

  afterEach(() => {
    meta.remove();
    localStorage.removeItem('selected-theme');
    delete root.dataset['theme'];
  });

  it('starts from the theme the inline script already set', () => {
    root.dataset['theme'] = 'dark';
    const service = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBeTrue();
  });

  it('falls back to prefers-color-scheme when nothing is set or stored', () => {
    const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
    const service = TestBed.inject(ThemeService);
    expect(service.isDark()).toBe(prefersDark);
  });

  it('toggles, persists the choice and updates data-theme and theme-color', () => {
    root.dataset['theme'] = 'light';
    const service = TestBed.inject(ThemeService);

    service.toggle();

    expect(service.theme()).toBe('dark');
    expect(root.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('selected-theme')).toBe('dark');
    expect(meta.content).toBe('#0D0E12');

    service.toggle();

    expect(root.dataset['theme']).toBe('light');
    expect(localStorage.getItem('selected-theme')).toBe('light');
    expect(meta.content).toBe('#E7E9EE');
  });
});
