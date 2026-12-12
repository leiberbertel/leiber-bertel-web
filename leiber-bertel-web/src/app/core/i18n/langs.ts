/**
 * Languages served as routes (`/{lang}/...`, spec ADR-1).
 * Keep `SUPPORTED_LANGS`, `DEFAULT_LANG` and `resolvePreferredLang` in sync with the root
 * redirect script in scripts/root-redirect.mjs (the build checks that script's choices).
 */
export const SUPPORTED_LANGS = ['es', 'en', 'pt', 'fr'] as const;

export type Lang = (typeof SUPPORTED_LANGS)[number];

export const DEFAULT_LANG: Lang = 'es';

/**
 * Languages search engines may index. EN, PT and FR still show the Spanish content
 * until phase 6 translates it, so they are `noindex` and left out of the sitemap.
 */
export const INDEXABLE_LANGS: readonly Lang[] = ['es'];

export const LANG_LABELS: Readonly<Record<Lang, string>> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  fr: 'Français',
};

/** BCP 47 → Open Graph locale. */
export const OG_LOCALES: Readonly<Record<Lang, string>> = {
  es: 'es_CO',
  en: 'en_US',
  pt: 'pt_BR',
  fr: 'fr_FR',
};

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

/**
 * First supported language in the visitor's preference list (`navigator.languages`),
 * matching on the primary subtag (`pt-BR` → `pt`). Falls back to `DEFAULT_LANG`.
 */
export function resolvePreferredLang(preferred: readonly string[] | null | undefined): Lang {
  for (const tag of preferred ?? []) {
    const primary = tag?.split('-')[0]?.toLowerCase();
    if (isLang(primary)) return primary;
  }
  return DEFAULT_LANG;
}

/** The language in the first path segment of `url`, or `null`. */
export function langFromUrl(url: string): Lang | null {
  const first = url.replace(/^\/+/, '').split(/[/?#]/)[0];
  return isLang(first) ? first : null;
}

/**
 * The same page in another language: swaps the leading `/{lang}` segment and keeps
 * the rest of the path, query and fragment. A URL with no language goes to the home of `lang`.
 */
export function switchLangUrl(url: string, lang: Lang): string {
  if (!langFromUrl(url)) return `/${lang}`;
  return url.replace(/^\/*[^/?#]+/, `/${lang}`);
}
