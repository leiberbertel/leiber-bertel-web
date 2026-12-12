import EN from '../../../../public/assets/i18n/en.json';
import ES from '../../../../public/assets/i18n/es.json';
import FR from '../../../../public/assets/i18n/fr.json';
import PT from '../../../../public/assets/i18n/pt.json';

/** `{ A: { B: 'x' } }` → `[['A.B', 'x']]`. */
function entries(node: unknown, prefix = ''): [string, unknown][] {
  if (typeof node !== 'object' || node === null) return [[prefix, node]];
  return Object.entries(node).flatMap(([key, value]) => entries(value, prefix ? `${prefix}.${key}` : key));
}

const ES_ENTRIES = new Map(entries(ES));
const TRANSLATIONS = { en: EN, pt: PT, fr: FR };

/** Spec §6: key parity across the four UI string files, and no HTML inside translations. */
describe('i18n files', () => {
  it('es.json has only non-empty, HTML-free strings', () => {
    for (const [key, value] of ES_ENTRIES) {
      expect(typeof value).withContext(key).toBe('string');
      expect((value as string).trim()).withContext(key).not.toBe('');
      expect(value).withContext(key).not.toMatch(/<[a-z/]/i);
    }
  });

  for (const [lang, file] of Object.entries(TRANSLATIONS)) {
    describe(`${lang}.json`, () => {
      const translated = new Map(entries(file));

      it('has every key of es.json, with a non-empty string', () => {
        for (const key of ES_ENTRIES.keys()) {
          const value = translated.get(key);
          expect(typeof value).withContext(`missing ${lang}.json key ${key}`).toBe('string');
          expect(String(value ?? '').trim()).withContext(`empty ${lang}.json key ${key}`).not.toBe('');
        }
      });

      it('has no key that es.json lacks', () => {
        const extra = [...translated.keys()].filter((key) => !ES_ENTRIES.has(key));
        expect(extra).toEqual([]);
      });

      it('has no HTML and keeps the interpolation placeholders', () => {
        for (const [key, value] of translated) {
          expect(value).withContext(key).not.toMatch(/<[a-z/]/i);
          const placeholders = (v: unknown) => String(v).match(/\{\{\s*\w+\s*\}\}/g)?.sort() ?? [];
          expect(placeholders(value)).withContext(key).toEqual(placeholders(ES_ENTRIES.get(key)));
        }
      });
    });
  }
});
