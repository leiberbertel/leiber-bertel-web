import { CONTENT_ES } from './content.es';
import { Metric, PortfolioContent } from './content.model';

const CONTENTS: Record<string, PortfolioContent> = { es: CONTENT_ES };
const URL_SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function allMetrics(content: PortfolioContent): Metric[] {
  return [
    ...content.heroMetrics,
    ...content.cases.flatMap((c) => (c.metric ? [c.metric] : [])),
    ...content.experience.flatMap((e) => (e.metric ? [e.metric] : [])),
  ];
}

for (const [lang, content] of Object.entries(CONTENTS)) {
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

    it('contains no email address', () => {
      expect(JSON.stringify(content)).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
      expect(content.profile.contactChannels).toEqual(['linkedin', 'form']);
    });
  });
}
