import ES_I18N from '../../../public/assets/i18n/es.json';
import { CONTENT_ES } from './content.es';
import { LINK_LABEL_KEYS, Metric, OWN_PROJECT_LABEL_KEY, PortfolioContent } from './content.model';

const CONTENTS: Record<string, { content: PortfolioContent; i18n: unknown }> = {
  es: { content: CONTENT_ES, i18n: ES_I18N },
};
const URL_SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UI_LABEL_KEYS = [...Object.values(LINK_LABEL_KEYS), OWN_PROJECT_LABEL_KEY];

/** Resolves a dotted i18n key such as `LINKS.CV`. */
function translate(i18n: unknown, key: string): unknown {
  return key
    .split('.')
    .reduce<unknown>((node, part) => (typeof node === 'object' && node ? (node as Record<string, unknown>)[part] : undefined), i18n);
}

function allStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (typeof value === 'object' && value) return Object.values(value).flatMap(allStrings);
  return [];
}

function allMetrics(content: PortfolioContent): Metric[] {
  return [
    ...content.heroMetrics,
    ...content.cases.flatMap((c) => (c.metric ? [c.metric] : [])),
    ...content.experience.flatMap((e) => (e.metric ? [e.metric] : [])),
  ];
}

for (const [lang, { content, i18n }] of Object.entries(CONTENTS)) {
  describe(`content (${lang})`, () => {
    it('has unique, URL-safe case slugs', () => {
      const slugs = content.cases.map((c) => c.slug);
      expect(new Set(slugs).size).withContext('duplicate slug').toBe(slugs.length);
      for (const slug of slugs) {
        expect(URL_SAFE_SLUG.test(slug)).withContext(slug).toBeTrue();
      }
    });

    it('gives every metric a source', () => {
      const metrics = allMetrics(content);
      expect(metrics.length).toBeGreaterThan(0);
      for (const metric of metrics) {
        expect(['cv', 'owner']).withContext(metric.label).toContain(metric.source);
      }
    });

    it('has no links or screenshots in non-public cases', () => {
      for (const c of content.cases.filter((c) => !c.public)) {
        expect(c.links.length).withContext(`${c.slug} links`).toBe(0);
        expect(c.screenshots.length).withContext(`${c.slug} screenshots`).toBe(0);
        expect(c.confidentialityNote).withContext(`${c.slug} note`).toBeTruthy();
      }
    });

    it('only has screenshots where the owner allowed them', () => {
      for (const c of content.cases.filter((c) => !c.screenshotsAllowed)) {
        expect(c.screenshots.length).withContext(`${c.slug} screenshots`).toBe(0);
      }
    });

    it('features 4 to 6 cases on the home page (spec §4)', () => {
      const featured = content.cases.filter((c) => c.featured).length;
      expect(featured).toBeGreaterThanOrEqual(4);
      expect(featured).toBeLessThanOrEqual(6);
    });

    it('contains no email address', () => {
      expect(JSON.stringify(content)).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
      expect(content.profile.contactChannels).toEqual(['linkedin', 'form']);
    });

    it('keeps UI labels in the i18n file, not in content', () => {
      const labels = UI_LABEL_KEYS.map((key) => translate(i18n, key));
      for (const [i, label] of labels.entries()) {
        expect(typeof label).withContext(`missing i18n key ${UI_LABEL_KEYS[i]}`).toBe('string');
      }
      for (const text of allStrings(content)) {
        expect(labels).withContext(`UI label in content: "${text}"`).not.toContain(text);
      }
    });
  });
}
