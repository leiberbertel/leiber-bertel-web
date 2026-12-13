import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { CONTENT_FR } from '../../content/content.fr';
import { PageSeo, SeoService } from './seo.service';
import { SITE_URL } from './site';

describe('SeoService', () => {
  const head = document.head;
  let seo: SeoService;

  const content = (selector: string) => head.querySelector(selector)?.getAttribute('content');
  const href = (selector: string) => head.querySelector(selector)?.getAttribute('href');
  const hreflangs = () =>
    Array.from(head.querySelectorAll('link[rel="alternate"][hreflang]')).map((l) => [
      l.getAttribute('hreflang'),
      l.getAttribute('href'),
    ]);
  const jsonLd = () =>
    JSON.parse(head.querySelector('script[type="application/ld+json"]')?.textContent ?? 'null');

  const casePage: PageSeo = {
    lang: 'es',
    path: '/work/factu-web',
    title: 'Factu Web — Leiber Bertel',
    description: 'Facturación multiempresa.',
    type: 'article',
  };

  function cleanHead() {
    head
      .querySelectorAll('[data-seo], meta[name^="twitter:"], meta[property^="og:"], meta[name="robots"], meta[name="description"]')
      .forEach((el) => el.remove());
  }

  beforeEach(() => {
    cleanHead();
    seo = TestBed.inject(SeoService);
  });

  afterEach(cleanHead);

  it('writes title, description, canonical and an indexable robots tag for Spanish', () => {
    seo.update(casePage);

    expect(document.title).toBe('Factu Web — Leiber Bertel');
    expect(content('meta[name="description"]')).toBe('Facturación multiempresa.');
    expect(content('meta[name="robots"]')).toBe('index, follow');
    expect(href('link[rel="canonical"]')).toBe(`${SITE_URL}/es/work/factu-web`);
  });

  it('links the four languages and x-default (Spanish) for the same page', () => {
    seo.update(casePage);

    expect(hreflangs()).toEqual([
      ['es', `${SITE_URL}/es/work/factu-web`],
      ['en', `${SITE_URL}/en/work/factu-web`],
      ['pt', `${SITE_URL}/pt/work/factu-web`],
      ['fr', `${SITE_URL}/fr/work/factu-web`],
      ['x-default', `${SITE_URL}/es/work/factu-web`],
    ]);
  });

  it('makes EN, PT and FR indexable, each with its own canonical', () => {
    for (const lang of ['en', 'pt', 'fr'] as const) {
      seo.update({ ...casePage, lang });
      expect(content('meta[name="robots"]')).withContext(lang).toBe('index, follow');
      expect(href('link[rel="canonical"]')).withContext(lang).toBe(`${SITE_URL}/${lang}/work/factu-web`);
    }
  });

  it('honours indexable: false in every language', () => {
    for (const lang of ['es', 'en', 'pt', 'fr'] as const) {
      seo.update({ ...casePage, lang, indexable: false });
      expect(content('meta[name="robots"]')).withContext(lang).toBe('noindex, follow');
    }
  });

  it('writes Open Graph and the Twitter card', () => {
    seo.update({ ...casePage, lang: 'pt' });

    expect(content('meta[property="og:type"]')).toBe('article');
    expect(content('meta[property="og:title"]')).toBe(casePage.title);
    expect(content('meta[property="og:description"]')).toBe(casePage.description);
    expect(content('meta[property="og:url"]')).toBe(`${SITE_URL}/pt/work/factu-web`);
    expect(content('meta[property="og:image"]')).toMatch(/^https:\/\//);
    expect(content('meta[property="og:locale"]')).toBe('pt_BR');
    const alternates = Array.from(head.querySelectorAll('meta[property="og:locale:alternate"]')).map((m) =>
      m.getAttribute('content'),
    );
    expect(alternates).toEqual(['es_CO', 'en_US', 'fr_FR']);
    expect(content('meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(content('meta[name="twitter:title"]')).toBe(casePage.title);
    expect(content('meta[name="twitter:site"]')).toBe('@BertelLeiber');
  });

  it('describes the person in JSON-LD with sameAs from the content links (not the CV)', () => {
    seo.update(casePage);
    const person = jsonLd();
    const profileUrls = CONTENT_ES.profile.links.filter((l) => l.kind !== 'cv').map((l) => l.url);

    expect(person['@type']).toBe('Person');
    expect(person.name).toBe(CONTENT_ES.profile.fullName);
    expect(person.jobTitle).toBe(CONTENT_ES.profile.role);
    expect(person.description).toBe(CONTENT_ES.profile.valuePhrase);
    expect(person.url).toBe(`${SITE_URL}/es`);
    expect(person.sameAs).toEqual(profileUrls);
    expect(person.sameAs.length).toBe(4);
  });

  it('writes the JSON-LD in the page language', () => {
    seo.update({ ...casePage, lang: 'fr' });
    const person = jsonLd();

    expect(person.description).toBe(CONTENT_FR.profile.valuePhrase);
    expect(person.url).toBe(`${SITE_URL}/fr`);
  });

  it('replaces its tags on every update instead of piling them up', () => {
    seo.update(casePage);
    seo.update({ ...casePage, lang: 'en', path: '' });

    expect(head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    expect(head.querySelectorAll('link[rel="alternate"][hreflang]').length).toBe(5);
    expect(head.querySelectorAll('meta[property="og:locale:alternate"]').length).toBe(3);
    expect(head.querySelectorAll('meta[name="description"]').length).toBe(1);
    expect(head.querySelectorAll('script[type="application/ld+json"]').length).toBe(1);
    expect(href('link[rel="canonical"]')).toBe(`${SITE_URL}/en`);
  });

  it('omits canonical, hreflang and og:url for pages without a URL of their own', () => {
    seo.update(casePage);
    seo.update({ ...casePage, alternates: false, indexable: false });

    expect(head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(hreflangs()).toEqual([]);
    expect(head.querySelector('meta[property="og:url"]')).toBeNull();
  });
});
