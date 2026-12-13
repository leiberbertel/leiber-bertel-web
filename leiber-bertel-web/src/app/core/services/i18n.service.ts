import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, map, take } from 'rxjs';
import { DEFAULT_LANG, Lang, SUPPORTED_LANGS } from '../i18n/langs';

/**
 * The active language. It comes from the route (`/{lang}/...`), never from storage
 * or the browser: the route resolvers call `use()` before a page renders.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<Lang>(DEFAULT_LANG);

  readonly lang = this.current.asReadonly();

  constructor() {
    this.translate.addLangs([...SUPPORTED_LANGS]);
  }

  /** Switches the UI strings and `html[lang]`; emits once the strings are loaded. */
  use(lang: Lang): Observable<Lang> {
    this.current.set(lang);
    this.document.documentElement.setAttribute('lang', lang);
    return this.translate.use(lang).pipe(take(1), map(() => lang));
  }
}
