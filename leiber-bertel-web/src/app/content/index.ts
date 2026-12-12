import { Lang } from '../core/i18n/langs';
import { CONTENT_ES } from './content.es';
import { CaseStudy, PortfolioContent } from './content.model';

/**
 * Content per route language. EN, PT and FR reuse the Spanish content until phase 6
 * adds `content.{lang}.ts`; those routes are `noindex` meanwhile (see `INDEXABLE_LANGS`).
 * Case slugs are shared by every language, so `/{lang}/work/{slug}` exists for all of them.
 */
const CONTENT: Readonly<Record<Lang, PortfolioContent>> = {
  es: CONTENT_ES,
  en: CONTENT_ES,
  pt: CONTENT_ES,
  fr: CONTENT_ES,
};

export function getContent(lang: Lang): PortfolioContent {
  return CONTENT[lang];
}

export function findCase(lang: Lang, slug: string | null | undefined): CaseStudy | undefined {
  return getContent(lang).cases.find((c) => c.slug === slug);
}
