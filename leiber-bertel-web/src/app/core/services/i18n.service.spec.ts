import { TestBed } from '@angular/core/testing';
import { TranslateService, provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { AppTranslateLoader } from '../i18n/translate-loader';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  const root = document.documentElement;
  let initialLang: string;

  beforeEach(() => {
    initialLang = root.lang;
    TestBed.configureTestingModule({
      providers: [provideTranslateService({ loader: provideTranslateLoader(AppTranslateLoader) })],
    });
  });

  afterEach(() => (root.lang = initialLang));

  it('starts in Spanish', () => {
    expect(TestBed.inject(I18nService).lang()).toBe('es');
  });

  it('switches the strings, the signal and html[lang] to the route language', async () => {
    const i18n = TestBed.inject(I18nService);
    const translate = TestBed.inject(TranslateService);

    expect(await firstValueFrom(i18n.use('fr'))).toBe('fr');

    expect(i18n.lang()).toBe('fr');
    expect(root.getAttribute('lang')).toBe('fr');
    expect(translate.getCurrentLang()).toBe('fr');
    expect(translate.instant('CASE.PROBLEM')).toBe('Problème');
  });
});
