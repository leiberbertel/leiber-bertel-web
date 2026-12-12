import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [FooterComponent], providers: [provideTestTranslations()] });
    useSpanish();
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.componentRef.setInput('profile', CONTENT_ES.profile);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('shows the name and role, with no heading', () => {
    expect(el.querySelector('.name')?.textContent).toBe('Leiber Bertel');
    expect(el.querySelector('.role')?.textContent).toBe(CONTENT_ES.profile.role);
    expect(el.querySelectorAll('h1, h2, h3, h4, h5, h6').length).toBe(0);
  });

  it('lists every profile link from content with its i18n label', () => {
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual(CONTENT_ES.profile.links.map((l) => l.url));
    expect(links.map((a) => a.textContent)).toEqual(['LinkedIn', 'GitHub', 'Twitter / X', 'Platzi', 'Descargar CV']);
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Perfiles');
  });

  it('marks the CV link as a download', () => {
    const cv = CONTENT_ES.profile.links.find((l) => l.kind === 'cv')!;
    expect(el.querySelector(`a[href="${cv.url}"]`)?.hasAttribute('download')).toBeTrue();
  });

  it('contains no email address and no mailto link', () => {
    expect(el.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(el.textContent).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
  });
});
