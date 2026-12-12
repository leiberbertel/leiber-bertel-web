import { Routes } from '@angular/router';
import { CasePage } from './pages/case/case.page';
import { ContactSentPage } from './pages/contact-sent/contact-sent.page';
import { HomePage } from './pages/home/home.page';
import { NotFoundPage } from './pages/not-found/not-found.page';
import {
  caseSeo,
  caseSlugMatch,
  contactSentSeo,
  homeSeo,
  langMatch,
  notFoundSeo,
  rootSeo,
} from './pages/page-seo.resolvers';
import { RootPage } from './pages/root/root.page';

/**
 * One route tree per language (spec ADR-1, §4). Every route is prerendered;
 * see `app.routes.server.ts` for the generated params.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', component: RootPage, resolve: { lang: rootSeo } },
  {
    path: ':lang',
    canMatch: [langMatch],
    children: [
      { path: '', pathMatch: 'full', component: HomePage, resolve: { lang: homeSeo } },
      {
        path: 'work/:slug',
        canMatch: [caseSlugMatch],
        component: CasePage,
        resolve: { lang: caseSeo },
      },
      { path: 'contact/sent', component: ContactSentPage, resolve: { lang: contactSentSeo } },
    ],
  },
  /** Only reached by prerender, to produce `404.html` (see scripts/postbuild.mjs). */
  { path: '404', component: NotFoundPage, resolve: { lang: notFoundSeo } },
  { path: '**', component: NotFoundPage, resolve: { lang: notFoundSeo } },
];
