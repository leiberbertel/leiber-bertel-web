import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import ES_I18N from '../../../../public/assets/i18n/es.json';
import { routes } from '../../app.routes';
import { findCase } from '../../content';
import { CONTENT_ES } from '../../content/content.es';
import { PublicCaseStudy } from '../../content/content.model';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { CasePage, visibleScreenshots } from './case.page';

const text = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ').trim();

describe('CasePage', () => {
  let el: HTMLElement;

  function render(slug: string) {
    const fixture = TestBed.createComponent(CasePage);
    fixture.componentRef.setInput('slug', slug);
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CasePage],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  it('renders the case of the slug, with its title as the only H1', () => {
    render('patios-y-gruas');
    const study = findCase('es', 'patios-y-gruas')!;
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(text(el.querySelector('h1'))).toBe(study.title);
    expect(text(el.querySelector('.lead'))).toBe(study.context);
    expect(text(el.querySelector('.org'))).toBe('Quipux');
    expect(el.textContent).toContain(study.problem);
    expect(el.textContent).toContain(study.role);
    for (const decision of study.decisions) expect(el.textContent).toContain(decision);
    expect(Array.from(el.querySelectorAll('.chips li')).map((li) => text(li))).toEqual([...study.stack]);
  });

  it('only uses H2 below the H1', () => {
    render('cgi-servicios-digitales');
    const levels = Array.from(el.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => h.tagName);
    expect(levels[0]).toBe('H1');
    expect(levels.slice(1).every((tag) => tag === 'H2')).toBeTrue();
  });

  it('shows the proof metric with its source', () => {
    render('patios-y-gruas');
    expect(text(el.querySelector('.t-proof .num'))).toBe('3 → 1 semanas');
    expect(text(el.querySelector('.t-proof .sentence'))).toBe('en el tiempo estimado de la migración');
    expect(text(el.querySelector('.t-proof .source'))).toBe('Fuente: dato propio');

    render('modernizacion-plataforma');
    expect(text(el.querySelector('.t-proof .source'))).toBe('Fuente: CV');
  });

  it('keeps the vitrina stage for the featured CGI case and shows its store links', () => {
    render('cgi-servicios-digitales');
    expect(el.querySelector('.t-proof')).toBeNull();
    expect(el.querySelector('.phone')?.getAttribute('aria-hidden')).toBe('true');
    expect(text(el.querySelector('.tag'))).toBe('−40 % en tiempos de espera');
    expect(text(el.querySelector('.t-visual .source'))).toBe('Fuente: CV');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.links a'));
    expect(links.map((a) => text(a))).toEqual(['App Store', 'Google Play']);
  });

  it('shows no metric, result or links block when the content has none', () => {
    render('foodscan');
    expect(el.querySelector('.t-proof, .t-visual')).toBeNull();
    expect(el.querySelector('#case-result')).toBeNull();
    expect(el.querySelector('#case-links')).toBeNull();
    expect(text(el.querySelector('.org'))).toBe('Proyecto propio');
  });

  it('shows the confidentiality note of confidential cases, and none on public ones', () => {
    render('multiagentes-sdd');
    expect(text(el.querySelector('.note'))).toBe(ES_I18N.CASE.CONFIDENTIALITY.INTERNAL);
    render('patios-y-gruas');
    expect(text(el.querySelector('.note'))).toBe(ES_I18N.CASE.CONFIDENTIALITY.APK);
    render('cgi-servicios-digitales');
    expect(el.querySelector('.note')).toBeNull();
  });

  it('renders no images for any case in the content (no placeholders)', () => {
    for (const { slug } of CONTENT_ES.cases) {
      render(slug);
      expect(el.querySelectorAll('img').length).withContext(slug).toBe(0);
    }
  });

  it('links back to the work section and to the previous and next case', () => {
    render('multiagentes-sdd');
    const back = el.querySelector<HTMLAnchorElement>('.back a')!;
    expect(text(back)).toBe('Volver a Trabajo seleccionado');
    expect(back.getAttribute('href')).toBe('/es#work');

    const pager = Array.from(el.querySelectorAll<HTMLAnchorElement>('.more a'));
    expect(pager.map((a) => a.getAttribute('href'))).toEqual([
      '/es/work/modernizacion-plataforma',
      '/es/work/patios-y-gruas',
    ]);
    expect(text(pager[0])).toBe('Caso anterior Modernización de la plataforma');
    expect(text(pager[1])).toBe('Caso siguiente Patios y Grúas (Fourrière)');
  });

  it('has no previous link on the first case and no next link on the last', () => {
    const cases = CONTENT_ES.cases;
    render(cases[0].slug);
    expect(Array.from(el.querySelectorAll('.pager-label')).map((s) => text(s))).toEqual(['Caso siguiente']);
    render(cases[cases.length - 1].slug);
    expect(Array.from(el.querySelectorAll('.pager-label')).map((s) => text(s))).toEqual(['Caso anterior']);
  });
});

describe('visibleScreenshots', () => {
  const cgi = findCase('es', 'cgi-servicios-digitales') as PublicCaseStudy;
  const shots = [{ src: '/a.webp', alt: 'Pantalla de pagos' }];

  it('shows screenshots only when the owner allowed them', () => {
    expect(visibleScreenshots({ ...cgi, screenshotsAllowed: true, screenshots: shots })).toEqual(shots);
    expect(visibleScreenshots({ ...cgi, screenshotsAllowed: false, screenshots: shots })).toEqual([]);
    expect(visibleScreenshots(undefined)).toEqual([]);
  });

  it('only allows them for the CGI case in the content', () => {
    expect(CONTENT_ES.cases.filter((c) => c.screenshotsAllowed).map((c) => c.slug)).toEqual([
      'cgi-servicios-digitales',
    ]);
  });
});

describe('case route', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTestTranslations(),
        provideRouter(routes, withComponentInputBinding(), withRouterConfig({ paramsInheritanceStrategy: 'always' })),
      ],
    });
    useSpanish();
  });

  it('renders the case that matches the slug', async () => {
    const harness = await RouterTestingHarness.create('/es/work/foodscan');
    expect(text(harness.routeNativeElement?.querySelector('h1'))).toBe('Foodscan');
  });

  it('renders the 404 page for an unknown slug', async () => {
    const harness = await RouterTestingHarness.create('/es/work/no-existe');
    expect(harness.routeNativeElement?.tagName.toLowerCase()).toBe('app-not-found-page');
    expect(text(harness.routeNativeElement?.querySelector('h1'))).toBe('Página no encontrada');
  });
});
