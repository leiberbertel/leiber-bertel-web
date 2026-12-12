import { isPlatformServer } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, from, map, of, tap } from 'rxjs';
import { DEFAULT_LANG, Lang, isLang } from './langs';

type TranslationModule = { default: TranslationObject };

/** One lazy chunk per language; no HTTP, so it also works during prerender. */
const TRANSLATIONS: Readonly<Record<Lang, () => Promise<TranslationModule>>> = {
  es: () => import('../../../../public/assets/i18n/es.json'),
  en: () => import('../../../../public/assets/i18n/en.json'),
  pt: () => import('../../../../public/assets/i18n/pt.json'),
  fr: () => import('../../../../public/assets/i18n/fr.json'),
};

export const translationStateKey = (lang: Lang) =>
  makeStateKey<TranslationObject>(`i18n.${lang}`);

/**
 * Loads the UI strings for a language. During prerender the strings are written to
 * TransferState, so the browser hydrates with them synchronously (no flash of keys,
 * no extra request for the first language).
 */
@Injectable()
export class AppTranslateLoader implements TranslateLoader {
  private readonly state = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  getTranslation(lang: string): Observable<TranslationObject> {
    const code = isLang(lang) ? lang : DEFAULT_LANG;
    const key = translationStateKey(code);
    const transferred = this.state.get(key, null);
    if (transferred) return of(transferred);

    return from(TRANSLATIONS[code]()).pipe(
      map((module) => module.default),
      tap((translation) => {
        if (this.isServer) this.state.set(key, translation);
      }),
    );
  }
}
