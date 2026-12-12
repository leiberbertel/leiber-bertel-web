import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { Profile } from '../../content/content.model';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { HeroComponent } from './hero.component';

describe('HeroComponent', () => {
  let el: HTMLElement;

  function render(profile: Profile = CONTENT_ES.profile) {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.componentRef.setInput('profile', profile);
    fixture.componentRef.setInput('metric', CONTENT_ES.heroMetrics[0]);
    fixture.componentRef.setInput('workHref', '#work');
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  const text = (selector: string) => el.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HeroComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  it('renders exactly one H1 with the name and the role', () => {
    render();
    const h1s = el.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(text('.h1-name')).toBe('Leiber Bertel');
    expect(text('.h1-role')).toBe(CONTENT_ES.profile.role);
  });

  it('only uses H2 below the H1', () => {
    render();
    expect(el.querySelectorAll('h3, h4, h5, h6').length).toBe(0);
    expect(el.querySelectorAll('h2').length).toBeGreaterThan(0);
  });

  it('renders the value phrase and the hero metric from content', () => {
    render();
    expect(text('.value')).toBe(CONTENT_ES.profile.valuePhrase);
    expect(text('.num')).toBe(CONTENT_ES.heroMetrics[0].value);
    expect(text('.sentence')).toBe(CONTENT_ES.heroMetrics[0].label);
  });

  it('renders the facts: company and start date, location and availability', () => {
    render();
    const dts = Array.from(el.querySelectorAll('dt')).map((dt) => dt.textContent!.trim());
    expect(dts).toEqual(['Hoy', 'Base', 'Disponibilidad']);
    const dds = Array.from(el.querySelectorAll('dd')).map((dd) => dd.textContent!.replace(/\s+/g, ' ').trim());
    expect(dds).toEqual(['Bizagi, desde nov. 2026', 'Medellín, Colombia', 'Remoto o híbrido']);
    expect(el.querySelector('dd time')?.getAttribute('datetime')).toBe('2026-11');
    expect(el.querySelector('dd [translate="no"]')?.textContent).toBe('Bizagi');
  });

  it('shows at most 4 hero stack chips', () => {
    render({ ...CONTENT_ES.profile, heroStack: ['A', 'B', 'C', 'D', 'E'] });
    const chips = Array.from(el.querySelectorAll('.chips li')).map((li) => li.textContent);
    expect(chips).toEqual(['A', 'B', 'C', 'D']);
  });

  it('links "Ver trabajo" to the work section and offers the CV', () => {
    render();
    const primary = el.querySelector<HTMLAnchorElement>('.btn-primary')!;
    expect(primary.textContent!.trim()).toBe('Ver trabajo');
    expect(primary.getAttribute('href')).toBe('#work');

    const cv = CONTENT_ES.profile.links.find((l) => l.kind === 'cv')!;
    const cvLink = el.querySelector<HTMLAnchorElement>(`a[href="${cv.url}"]`)!;
    expect(cvLink.textContent!.trim()).toBe('Descargar CV');
    expect(cvLink.hasAttribute('download')).toBeTrue();
  });

  it('renders every profile link with an accessible name from i18n', () => {
    render();
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.btn-row a'));
    expect(links.map((a) => a.textContent!.trim())).toEqual(['LinkedIn', 'GitHub', 'Twitter / X', 'Platzi']);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(
      CONTENT_ES.profile.links.filter((l) => l.kind !== 'cv').map((l) => l.url),
    );
  });

  it('gives every link an accessible name and hides the icons', () => {
    render();
    for (const a of Array.from(el.querySelectorAll('a'))) {
      expect(a.textContent!.trim().length).withContext(a.outerHTML).toBeGreaterThan(0);
    }
    for (const icon of Array.from(el.querySelectorAll('app-icon'))) {
      expect(icon.getAttribute('aria-hidden')).toBe('true');
    }
  });
});
