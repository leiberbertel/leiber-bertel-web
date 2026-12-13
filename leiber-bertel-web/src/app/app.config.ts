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
      // Safety net: a key missing from EN, PT or FR shows the Spanish string (i18n-files.spec.ts catches it first).
      fallbackLang: DEFAULT_LANG,
    }),
  ],
};
