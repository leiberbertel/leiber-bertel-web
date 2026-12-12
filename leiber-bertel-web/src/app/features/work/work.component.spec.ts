import { TestBed } from '@angular/core/testing';
import { featuredCases } from '../../content';
import { CONTENT_ES } from '../../content/content.es';
import { CaseStudy } from '../../content/content.model';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { WorkComponent } from './work.component';

describe('WorkComponent', () => {
  let el: HTMLElement;
  const featured = featuredCases('es');

  function render(cases: readonly CaseStudy[] = featured) {
    const fixture = TestBed.createComponent(WorkComponent);
    fixture.componentRef.setInput('cases', cases);
    fixture.componentRef.setInput('lang', 'es');
    fixture.componentRef.setInput('heroMetrics', CONTENT_ES.heroMetrics);
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  const text = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ').trim();
  const tileFor = (slug: string) => el.querySelector(`article[aria-labelledby="case-${slug}"]`);

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [WorkComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  it('renders the section title as an H2 and every case title as an H3', () => {
    render();
    expect(text(el.querySelector('h2'))).toBe('Trabajo seleccionado');
    const titles = Array.from(el.querySelectorAll('h3')).map((h) => text(h));
    expect(titles).toEqual(featured.map((c) => c.title));
    expect(el.querySelectorAll('h1, h4').length).toBe(0);
  });

  it('shows the featured CGI case as the vitrina, with its metric pinned to the drawn phone', () => {
    render();
    const vitrina = el.querySelector('.vitrina')!;
    expect(el.querySelectorAll('.vitrina').length).toBe(1);
    expect(vitrina.getAttribute('aria-labelledby')).toBe('case-cgi-servicios-digitales');
    expect(text(vitrina.querySelector('h3'))).toBe('CGI Servicios Digitales');

    const phone = vitrina.querySelector('.phone')!;
    expect(phone.getAttribute('aria-hidden')).toBe('true');
    const tag = vitrina.querySelector('.tag')!;
    expect(phone.contains(tag)).toBeFalse();
    expect(text(tag)).toBe('−40 % en tiempos de espera');

    const links = Array.from(vitrina.querySelectorAll<HTMLAnchorElement>('.links a'));
    expect(links.map((a) => text(a))).toEqual(['Leer el caso', 'App Store', 'Google Play']);
    expect(links[0].getAttribute('href')).toBe('/es/work/cgi-servicios-digitales');
  });

  it('renders the other featured cases as tiles from content, in order', () => {
    render();
    const tiles = Array.from(el.querySelectorAll('.case'));
    expect(tiles.map((t) => t.getAttribute('aria-labelledby'))).toEqual(
      featured.slice(1).map((c) => `case-${c.slug}`),
    );
    for (const study of featured.slice(1)) {
      const tile = tileFor(study.slug)!;
      expect(text(tile.querySelector('.ctx'))).toBe(study.context);
      expect(Array.from(tile.querySelectorAll('.chips li')).map((li) => text(li))).toEqual([...study.stack]);
      const read = tile.querySelector<HTMLAnchorElement>('.links a')!;
      expect(text(read)).toBe('Leer el caso');
      expect(read.getAttribute('href')).toBe(`/es/work/${study.slug}`);
      expect(read.getAttribute('aria-describedby')).toBe(`case-${study.slug}`);
    }
  });

  it('renders the Patios y Grúas migration estimate as its proof metric', () => {
    render();
    const metric = tileFor('patios-y-gruas')!.querySelector('.metric')!;
    expect(text(metric.querySelector('strong'))).toBe('3 → 1 semanas');
    expect(text(metric)).toBe('3 → 1 semanas en el tiempo estimado de la migración');
  });

  it('does not repeat the hero proof number: that case shows its result sentence instead', () => {
    render();
    const metric = tileFor('multiagentes-sdd')!.querySelector('.metric')!;
    expect(metric.querySelector('strong')).toBeNull();
    expect(text(metric)).toBe('Los tiempos de entrega de versiones bajaron un 60 %.');
  });

  it('shows no metric block for cases without a metric', () => {
    render();
    expect(tileFor('foodscan')!.querySelector('.metric')).toBeNull();
    expect(tileFor('factu-web')!.querySelector('.metric')).toBeNull();
  });

  it('labels own projects instead of a company name', () => {
    render();
    expect(text(tileFor('factu-web')!.querySelector('.org'))).toBe('Proyecto propio');
    expect(text(tileFor('foodscan')!.querySelector('.org'))).toBe('Proyecto propio');
    const quipux = tileFor('patios-y-gruas')!.querySelector('.org [translate="no"]');
    expect(text(quipux)).toBe('Quipux');
  });

  it('shows external links only when the content has them', () => {
    render();
    const factu = Array.from(tileFor('factu-web')!.querySelectorAll<HTMLAnchorElement>('.links a'));
    expect(factu.map((a) => text(a))).toEqual(['Leer el caso', 'Demo']);
    expect(factu[1].getAttribute('href')).toBe('https://factu-web.vercel.app/login');

    const foodscan = Array.from(tileFor('foodscan')!.querySelectorAll('.links a'));
    expect(foodscan.map((a) => text(a))).toEqual(['Leer el caso']);
  });

  it('never renders images: the vitrina is a drawing, not a screenshot', () => {
    render();
    expect(el.querySelectorAll('img').length).toBe(0);
  });

  it('gives every link an accessible name', () => {
    render();
    for (const a of Array.from(el.querySelectorAll('a'))) {
      expect(text(a)?.length).withContext(a.outerHTML).toBeGreaterThan(0);
    }
  });
});
