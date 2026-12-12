import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { getContent } from '../../content';
import { ProfileLinkKind } from '../../content/content.model';
import {
  DEFAULT_LANG,
  INDEXABLE_LANGS,
  Lang,
  OG_LOCALES,
  SUPPORTED_LANGS,
} from '../i18n/langs';
import { OG_IMAGE, PROFILE_IMAGE, SITE_NAME, SITE_URL } from './site';

export interface PageSeo {
  readonly lang: Lang;
  /** Path after `/{lang}`: `''` for home, `/work/{slug}` for a case. */
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly type?: 'website' | 'article';
  /** `false` adds `noindex` regardless of the language (e.g. the "message sent" page). */
  readonly indexable?: boolean;
  /** `false` omits canonical and hreflang, for pages with no URL of their own (404). */
  readonly alternates?: boolean;
}

/** Profile links that identify the person elsewhere (JSON-LD `sameAs`); the CV is a file, not a profile. */
const SAME_AS_KINDS: readonly ProfileLinkKind[] = ['linkedin', 'github', 'twitter', 'platzi'];

/** Marks the head elements this service owns, so each update replaces them. */
const OWNED = 'data-seo';

export function pageUrl(lang: Lang, path: string): string {
  return `${SITE_URL}/${lang}${path}`;
}

/**
 * Writes the per-route metadata (spec AC-S2): title, description, robots, canonical,
 * hreflang + x-default, Open Graph, Twitter card and JSON-LD `Person`.
 * Runs during prerender and again in the browser on every navigation.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update(page: PageSeo) {
    const url = pageUrl(page.lang, page.path);
    const indexable = page.indexable !== false && INDEXABLE_LANGS.includes(page.lang);
    const profile = getContent(page.lang).profile;
    const twitter = profile.links.find((l) => l.kind === 'twitter');
    const handle = twitter ? '@' + twitter.url.replace(/\/+$/, '').split('/').pop() : null;

    this.title.setTitle(page.title);
    this.setName('description', page.description);
    this.setName('robots', indexable ? 'index, follow' : 'noindex, follow');

    this.setProperty('og:type', page.type ?? 'website');
    this.setProperty('og:site_name', SITE_NAME);
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:image', OG_IMAGE);
    this.setProperty('og:locale', OG_LOCALES[page.lang]);
    this.removeAll('meta[property="og:locale:alternate"]');
    for (const lang of SUPPORTED_LANGS.filter((l) => l !== page.lang)) {
      this.meta.addTag({ property: 'og:locale:alternate', content: OG_LOCALES[lang] });
    }

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', OG_IMAGE);
    if (handle) {
      this.setName('twitter:site', handle);
      this.setName('twitter:creator', handle);
    }

    this.removeAll(`link[${OWNED}]`);
    this.removeAll('meta[property="og:url"]');
    if (page.alternates !== false) {
      this.setProperty('og:url', url);
      this.addLink({ rel: 'canonical', href: url });
      for (const lang of SUPPORTED_LANGS) {
        this.addLink({ rel: 'alternate', hreflang: lang, href: pageUrl(lang, page.path) });
      }
      this.addLink({ rel: 'alternate', hreflang: 'x-default', href: pageUrl(DEFAULT_LANG, page.path) });
    }

    this.setJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.fullName,
      alternateName: profile.name,
      jobTitle: profile.role,
      url: pageUrl(page.lang, ''),
      image: PROFILE_IMAGE,
      worksFor: { '@type': 'Organization', name: profile.currentCompany.name },
      address: { '@type': 'PostalAddress', addressLocality: profile.location },
      sameAs: profile.links.filter((l) => SAME_AS_KINDS.includes(l.kind)).map((l) => l.url),
    });
  }

  private setName(name: string, content: string) {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string) {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private addLink(attrs: Record<string, string>) {
    const link = this.document.createElement('link');
    for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
    link.setAttribute(OWNED, '');
    this.document.head.appendChild(link);
  }

  private setJsonLd(data: object) {
    const head = this.document.head;
    let script = head.querySelector<HTMLScriptElement>(`script[type="application/ld+json"][${OWNED}]`);
    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute(OWNED, '');
      head.appendChild(script);
    }
    // `<` is escaped so the JSON can never close the script element.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }

  private removeAll(selector: string) {
    this.document.head.querySelectorAll(selector).forEach((el) => el.remove());
  }
}
