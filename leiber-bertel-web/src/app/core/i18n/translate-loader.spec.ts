import { PLATFORM_ID, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslationObject } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import ES from '../../../../public/assets/i18n/es.json';
import { AppTranslateLoader, translationStateKey } from './translate-loader';

describe('AppTranslateLoader', () => {
  function setup(platform: 'browser' | 'server') {
    TestBed.configureTestingModule({
      providers: [AppTranslateLoader, { provide: PLATFORM_ID, useValue: platform }],
    });
    return { loader: TestBed.inject(AppTranslateLoader), state: TestBed.inject(TransferState) };
  }

  it('uses the strings transferred from prerender without loading them again', async () => {
    const { loader, state } = setup('browser');
    const transferred: TranslationObject = { NAV: { HOME: 'from-state' } };
    state.set(translationStateKey('en'), transferred);
    expect(await firstValueFrom(loader.getTranslation('en'))).toBe(transferred);
  });

  it('loads the bundled JSON and hands it to the browser when prerendering', async () => {
    const { loader, state } = setup('server');
    const strings = await firstValueFrom(loader.getTranslation('es'));
    expect(strings).toEqual(ES);
    expect(state.get(translationStateKey('es'), null)).toEqual(ES);
  });

  it('does not write TransferState in the browser', async () => {
    const { loader, state } = setup('browser');
    await firstValueFrom(loader.getTranslation('es'));
    expect(state.hasKey(translationStateKey('es'))).toBeFalse();
  });

  it('falls back to Spanish for an unknown language', async () => {
    const { loader } = setup('browser');
    expect(await firstValueFrom(loader.getTranslation('de'))).toEqual(ES);
  });
});
