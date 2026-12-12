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

/** Cases shown in "Selected work", in content order. The first one is the showcase (vitrina). */
export function featuredCases(lang: Lang): readonly CaseStudy[] {
  return getContent(lang).cases.filter((c) => c.featured);
}

/** The featured case shown as the vitrina (DESIGN.md §9): the first featured case. */
export function isShowcase(lang: Lang, slug: string): boolean {
  return featuredCases(lang)[0]?.slug === slug;
}

/** Page path of a case, `/{lang}/work/{slug}`. */
export function casePath(lang: Lang, slug: string): string {
  return `/${lang}/work/${slug}`;
}

/** Previous and next case in content order, for the case page navigation (no wrap-around). */
export function adjacentCases(
  lang: Lang,
  slug: string,
): { readonly previous?: CaseStudy; readonly next?: CaseStudy } {
  const cases = getContent(lang).cases;
  const i = cases.findIndex((c) => c.slug === slug);
  if (i < 0) return {};
  return { previous: cases[i - 1], next: cases[i + 1] };
}
