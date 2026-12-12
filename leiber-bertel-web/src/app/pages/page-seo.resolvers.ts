import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanMatchFn, ResolveFn } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, map } from 'rxjs';
import { findCase, getContent } from '../content';
import { DEFAULT_LANG, Lang, isLang, langFromUrl } from '../core/i18n/langs';
import { PageSeo, SeoService } from '../core/seo/seo.service';
import { I18nService } from '../core/services/i18n.service';

/** `/:lang` only matches a supported language; anything else falls through to the 404 page. */
export const langMatch: CanMatchFn = (_route, segments) => isLang(segments[0]?.path);

/** `work/:slug` only matches a case that exists (slugs are shared by every language). */
export const caseSlugMatch: CanMatchFn = (_route, segments) =>
  !!findCase(DEFAULT_LANG, segments[1]?.path);

function routeLang(route: ActivatedRouteSnapshot): Lang {
  const lang = route.paramMap.get('lang');
  return isLang(lang) ? lang : DEFAULT_LANG;
}

interface SeoContext {
  readonly lang: Lang;
  readonly route: ActivatedRouteSnapshot;
  readonly translate: TranslateService;
}

/**
 * Loads the language's UI strings, then writes the page metadata. Every page route
 * uses one of these, so the language is ready before the page renders, also in prerender.
 */
function seoResolver(build: (ctx: SeoContext) => PageSeo): ResolveFn<Lang> {
  return (route, state): Observable<Lang> => {
    const seo = inject(SeoService);
    const translate = inject(TranslateService);
    const lang = route.paramMap.has('lang') ? routeLang(route) : (langFromUrl(state.url) ?? DEFAULT_LANG);
    return inject(I18nService)
      .use(lang)
      .pipe(map(() => (seo.update(build({ lang, route, translate })), lang)));
  };
}

export const homeSeo = seoResolver(({ lang }) => {
  const { profile } = getContent(lang);
  return { lang, path: '', title: `${profile.name} — ${profile.role}`, description: profile.valuePhrase };
});

export const caseSeo = seoResolver(({ lang, route }) => {
  const { profile } = getContent(lang);
  const study = findCase(lang, route.paramMap.get('slug'))!;
  return {
    lang,
    path: `/work/${study.slug}`,
    title: `${study.title} — ${profile.name}`,
    description: study.context,
    type: 'article',
  };
});

export const contactSentSeo = seoResolver(({ lang, translate }) => ({
  lang,
  path: '/contact/sent',
  title: `${translate.instant('CONTACT_SENT.TITLE')} — ${getContent(lang).profile.name}`,
  description: translate.instant('CONTACT_SENT.TEXT'),
  indexable: false,
}));

export const notFoundSeo = seoResolver(({ lang, translate }) => ({
  lang,
  path: '',
  title: `${translate.instant('NOT_FOUND.TITLE')} — ${getContent(lang).profile.name}`,
  description: translate.instant('NOT_FOUND.TEXT'),
  indexable: false,
  alternates: false,
}));

/**
 * `/` has no content of its own. Its redirect (inline script by `navigator.languages`, plus a
 * `<noscript>` meta refresh to `/es`) is added to the prerendered `/index.html` only, by
 * scripts/postbuild.mjs, so no other page (least of all 404.html) can ever redirect.
 * Its canonical and metadata are those of `/es`.
 */
export const rootSeo: ResolveFn<Lang> = homeSeo;
