import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lang } from '../../core/i18n/langs';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { NavComponent } from './nav.component';

describe('NavComponent', () => {
  let fixture: ComponentFixture<NavComponent>;
  let el: HTMLElement;

  function render(options: { dark?: boolean; language?: Lang } = {}) {
    fixture = TestBed.createComponent(NavComponent);
    fixture.componentRef.setInput('dark', options.dark ?? false);
    fixture.componentRef.setInput('language', options.language ?? 'es');
    fixture.componentRef.setInput('languages', [
      { code: 'es', label: 'Español' },
      { code: 'en', label: 'English' },
    ]);
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  const menuButton = () => el.querySelector('[aria-controls="nav-panel"]') as HTMLButtonElement;
  const panel = () => el.querySelector('#nav-panel') as HTMLElement;
  const links = () => Array.from(el.querySelectorAll<HTMLAnchorElement>('.nav__link'));

  function pressEscape(target: Element) {
    target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  describe('theme toggle', () => {
    it('keeps a constant label and reflects the theme with aria-pressed', () => {
      render({ dark: false });
      const light = el.querySelector('#theme-button') as HTMLButtonElement;
      expect(light.textContent!.trim()).toBe('Tema oscuro');
      expect(light.getAttribute('aria-pressed')).toBe('false');

      render({ dark: true });
      const dark = el.querySelector('#theme-button') as HTMLButtonElement;
      expect(dark.textContent!.trim()).toBe('Tema oscuro');
      expect(dark.getAttribute('aria-pressed')).toBe('true');
    });
  });

  describe('links', () => {
    it('point the name at the home page of the current language', () => {
      render({ language: 'en' });
      const name = el.querySelector('.nav__name') as HTMLAnchorElement;
      expect(name.getAttribute('href')).toBe('/en');
    });

    it('resolve every section to /{lang}#section, so they work from any page', () => {
      render({ language: 'fr' });
      expect(links().map((a) => a.getAttribute('href'))).toEqual([
        '/fr#work',
        '/fr#experience',
        '/fr#stack',
        '/fr#contact',
      ]);
    });

    it('takes the labels from i18n', () => {
      render();
      expect(links().map((a) => a.textContent!.trim())).toEqual([
        'Trabajo',
        'Experiencia',
        'Stack',
        'Contacto',
      ]);
    });
  });

  describe('mobile menu', () => {
    beforeEach(() => render());

    it('starts closed, with the button controlling the panel', () => {
      expect(menuButton().getAttribute('aria-expanded')).toBe('false');
      expect(menuButton().getAttribute('aria-controls')).toBe(panel().id);
      expect(panel().classList).not.toContain('is-open');
    });

    it('toggles open and closed and reflects it in aria-expanded', () => {
      menuButton().click();
      fixture.detectChanges();
      expect(menuButton().getAttribute('aria-expanded')).toBe('true');
      expect(panel().classList).toContain('is-open');

      menuButton().click();
      fixture.detectChanges();
      expect(menuButton().getAttribute('aria-expanded')).toBe('false');
      expect(panel().classList).not.toContain('is-open');
    });

    it('closes on Escape and returns focus to the menu button', () => {
      document.body.appendChild(el);
      menuButton().click();
      fixture.detectChanges();
      links()[2].focus();

      pressEscape(links()[2]);

      expect(menuButton().getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(menuButton());
      el.remove();
    });

    it('closes when a section link is followed', () => {
      menuButton().click();
      fixture.detectChanges();
      links()[0].addEventListener('click', (e) => e.preventDefault());

      links()[0].click();
      fixture.detectChanges();

      expect(menuButton().getAttribute('aria-expanded')).toBe('false');
    });

    it('leaves Escape alone when nothing is open', () => {
      pressEscape(menuButton());
      expect(menuButton().getAttribute('aria-expanded')).toBe('false');
    });
  });

  describe('language switcher', () => {
    const langButton = () => el.querySelector('[aria-controls="lang-menu"]') as HTMLButtonElement;

    beforeEach(() => render());

    it('names the button with its visible language code', () => {
      expect(langButton().textContent!.replace(/\s+/g, ' ').trim()).toBe('Cambiar idioma: ES');
    });

    it('marks the current language and emits the chosen one', () => {
      const chosen: string[] = [];
      fixture.componentInstance.languageChange.subscribe((code) => chosen.push(code));
      langButton().click();
      fixture.detectChanges();

      const options = Array.from(el.querySelectorAll<HTMLButtonElement>('#lang-menu button'));
      expect(options.map((b) => b.getAttribute('aria-current'))).toEqual(['true', null]);
      expect(options[1].getAttribute('lang')).toBe('en');

      options[1].click();
      fixture.detectChanges();
      expect(chosen).toEqual(['en']);
      expect(el.querySelector('#lang-menu')).toBeNull();
    });

    it('closes on Escape before the menu does, focusing its own button', () => {
      document.body.appendChild(el);
      menuButton().click();
      fixture.detectChanges();
      langButton().click();
      fixture.detectChanges();

      pressEscape(el.querySelector('#lang-menu button')!);

      expect(el.querySelector('#lang-menu')).toBeNull();
      expect(document.activeElement).toBe(langButton());
      expect(menuButton().getAttribute('aria-expanded')).toBe('true');
      el.remove();
    });
  });
});
