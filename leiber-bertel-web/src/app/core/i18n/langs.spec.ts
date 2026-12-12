import {
  DEFAULT_LANG,
  isLang,
  langFromUrl,
  resolvePreferredLang,
  switchLangUrl,
} from './langs';

describe('langs', () => {
  describe('isLang', () => {
    it('accepts only the four route languages', () => {
      for (const lang of ['es', 'en', 'pt', 'fr']) expect(isLang(lang)).withContext(lang).toBeTrue();
      for (const value of ['de', 'ES', 'es-CO', '', null, undefined, 1]) {
        expect(isLang(value)).withContext(String(value)).toBeFalse();
      }
    });
  });

  describe('resolvePreferredLang', () => {
    it('takes the first supported language, matching the primary subtag', () => {
      expect(resolvePreferredLang(['pt-BR', 'en-US'])).toBe('pt');
      expect(resolvePreferredLang(['de-DE', 'fr-CA', 'en'])).toBe('fr');
      expect(resolvePreferredLang(['EN-gb'])).toBe('en');
    });

    it('sends regional Spanish (es-419, es-CO) to Spanish, not to a later language', () => {
      expect(resolvePreferredLang(['es-419', 'es', 'en'])).toBe('es');
      expect(resolvePreferredLang(['es-CO', 'es'])).toBe('es');
      expect(resolvePreferredLang(['es-419', 'pt-BR'])).toBe('es');
    });

    it('falls back to Spanish when nothing matches or there are no preferences', () => {
      expect(DEFAULT_LANG).toBe('es');
      expect(resolvePreferredLang(['de', 'it'])).toBe('es');
      expect(resolvePreferredLang([])).toBe('es');
      expect(resolvePreferredLang(null)).toBe('es');
      expect(resolvePreferredLang(undefined)).toBe('es');
    });
  });

  describe('langFromUrl', () => {
    it('reads the language from the first path segment', () => {
      expect(langFromUrl('/en')).toBe('en');
      expect(langFromUrl('/pt/work/appdocku')).toBe('pt');
      expect(langFromUrl('/fr?x=1#top')).toBe('fr');
    });

    it('returns null when the first segment is not a language', () => {
      expect(langFromUrl('/')).toBeNull();
      expect(langFromUrl('/de/work/x')).toBeNull();
      expect(langFromUrl('/esx')).toBeNull();
    });
  });

  describe('switchLangUrl', () => {
    it('keeps the page, query and fragment', () => {
      expect(switchLangUrl('/es', 'en')).toBe('/en');
      expect(switchLangUrl('/es/work/factu-web', 'fr')).toBe('/fr/work/factu-web');
      expect(switchLangUrl('/es/contact/sent?a=1#top', 'pt')).toBe('/pt/contact/sent?a=1#top');
      expect(switchLangUrl('/es#about', 'en')).toBe('/en#about');
    });

    it('goes to the home of the language from a URL without one', () => {
      expect(switchLangUrl('/', 'en')).toBe('/en');
      expect(switchLangUrl('/de/whatever', 'pt')).toBe('/pt');
    });
  });
});
