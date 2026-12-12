import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withRouterConfig,
} from '@angular/router';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';

import { routes } from './app.routes';
import { DEFAULT_LANG } from './core/i18n/langs';
import { AppTranslateLoader } from './core/i18n/translate-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      // The first render waits for the route's language, so hydration never shows raw keys.
      withEnabledBlockingInitialNavigation(),
      withComponentInputBinding(),
      // Child routes see `:lang`, and their resolvers re-run when only the language changes.
      withRouterConfig({ paramsInheritanceStrategy: 'always' }),
    ),
    provideClientHydration(withEventReplay()),
    provideTranslateService({
      loader: provideTranslateLoader(AppTranslateLoader),
      // Keys that EN, PT and FR do not have yet (phase 6) show the Spanish string.
      fallbackLang: DEFAULT_LANG,
    }),
  ],
};
