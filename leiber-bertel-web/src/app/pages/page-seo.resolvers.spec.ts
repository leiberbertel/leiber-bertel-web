import { Route, UrlSegment } from '@angular/router';
import { CONTENT_ES } from '../content/content.es';
import { caseSlugMatch, langMatch } from './page-seo.resolvers';

const segments = (...paths: string[]) => paths.map((p) => new UrlSegment(p, {}));

describe('route matchers', () => {
  it('match only supported languages, so anything else reaches the 404 page', () => {
    for (const lang of ['es', 'en', 'pt', 'fr']) {
      expect(langMatch({} as Route, segments(lang))).withContext(lang).toBeTrue();
    }
    for (const other of ['de', 'ES', 'work']) {
      expect(langMatch({} as Route, segments(other))).withContext(other).toBeFalse();
    }
  });

  it('match only case slugs that exist in the content', () => {
    for (const { slug } of CONTENT_ES.cases) {
      expect(caseSlugMatch({} as Route, segments('work', slug))).withContext(slug).toBeTrue();
    }
    expect(caseSlugMatch({} as Route, segments('work', 'nope'))).toBeFalse();
  });
});
