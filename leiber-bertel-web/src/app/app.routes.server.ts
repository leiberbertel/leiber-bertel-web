import { RenderMode, ServerRoute } from '@angular/ssr';
import { getContent } from './content';
import { SUPPORTED_LANGS } from './core/i18n/langs';

/** Static prerender (SSG) of every route: 4 languages × (home + each case + contact sent). */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: ':lang',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SUPPORTED_LANGS.map((lang) => ({ lang })),
  },
  {
    path: ':lang/work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      SUPPORTED_LANGS.flatMap((lang) =>
        getContent(lang).cases.map(({ slug }) => ({ lang, slug })),
      ),
  },
  {
    path: ':lang/contact/sent',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SUPPORTED_LANGS.map((lang) => ({ lang })),
  },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
