import EN_I18N from '../../../public/assets/i18n/en.json';
import ES_I18N from '../../../public/assets/i18n/es.json';
import FR_I18N from '../../../public/assets/i18n/fr.json';
import PT_I18N from '../../../public/assets/i18n/pt.json';
import { CONTENT_EN } from './content.en';
import { CONTENT_ES } from './content.es';
import { CONTENT_FR } from './content.fr';
import { CONTENT_PT } from './content.pt';
import {
  CONFIDENTIALITY_NOTE_KEYS,
  LINK_LABEL_KEYS,
  Metric,
  OWN_PROJECT_LABEL_KEY,
  PortfolioContent,
} from './content.model';

const CONTENTS: Record<string, { content: PortfolioContent; i18n: unknown }> = {
  es: { content: CONTENT_ES, i18n: ES_I18N },
  en: { content: CONTENT_EN, i18n: EN_I18N },
  pt: { content: CONTENT_PT, i18n: PT_I18N },
  fr: { content: CONTENT_FR, i18n: FR_I18N },
};
const URL_SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UI_LABEL_KEYS = [
  ...Object.values(LINK_LABEL_KEYS),
  ...Object.values(CONFIDENTIALITY_NOTE_KEYS),
  OWN_PROJECT_LABEL_KEY,
];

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

/** The figures of a metric value, so "3 → 1 semanas" and "3 → 1 weeks" compare equal. */
function figures(value: string): string[] {
  return value.match(/[−<]?\d+/g) ?? [];
}

/** Everything a translation must keep from the Spanish content: only prose may differ. */
function invariants(content: PortfolioContent) {
  const metric = (m: Metric | undefined) => m && { figures: figures(m.value), source: m.source };
  return {
    profile: {
      name: content.profile.name,
      fullName: content.profile.fullName,
      role: content.profile.role,
      heroStack: content.profile.heroStack,
      currentCompany: content.profile.currentCompany,
      location: content.profile.location,
      links: content.profile.links,
      contactChannels: content.profile.contactChannels,
    },
    heroMetrics: content.heroMetrics.map(metric),
    cases: content.cases.map((c) => ({
      slug: c.slug,
      company: c.company,
      origin: c.origin,
      featured: c.featured,
      public: c.public,
      confidentiality: c.public ? null : c.confidentiality,
      decisions: c.decisions.length,
      hasResult: c.result !== null,
      metric: metric(c.metric),
      links: c.links,
      screenshotsAllowed: c.screenshotsAllowed,
      screenshots: c.screenshots.map((s) => s.src),
    })),
    experience: content.experience.map((e) => ({
      start: e.start,
      end: e.end,
      highlights: e.highlights.length,
      metric: metric(e.metric),
    })),
    stack: content.stack.map((g) => g.items.length),
    teaching: content.teaching.map((t) => t.organization),
  };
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

for (const [lang, { content }] of Object.entries(CONTENTS).filter(([lang]) => lang !== 'es')) {
  describe(`content (${lang}) parity with es`, () => {
    it('keeps slugs, featured cases, links, metric figures and sources; only prose differs', () => {
      expect(invariants(content)).toEqual(invariants(CONTENT_ES));
    });

    it('translates the prose', () => {
      expect(content.profile.valuePhrase).not.toBe(CONTENT_ES.profile.valuePhrase);
      expect(content.profile.availability).not.toBe(CONTENT_ES.profile.availability);
      content.cases.forEach((c, i) => {
        expect(c.context).withContext(`${c.slug} context`).not.toBe(CONTENT_ES.cases[i].context);
        expect(c.role).withContext(`${c.slug} role`).not.toBe(CONTENT_ES.cases[i].role);
      });
    });
  });
}
