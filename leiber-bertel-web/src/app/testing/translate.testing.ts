import { TestBed } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import ES_I18N from '../../../public/assets/i18n/es.json';

/** Translate providers for specs, loaded with the real Spanish UI strings. */
export const provideTestTranslations = () => provideTranslateService();

/** Call after `configureTestingModule`, before creating the component. */
export function useSpanish() {
  const translate = TestBed.inject(TranslateService);
  translate.setTranslation('es', ES_I18N);
  translate.use('es');
}
