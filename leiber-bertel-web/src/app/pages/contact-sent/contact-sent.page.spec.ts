import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/services/i18n.service';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { ContactSentPage } from './contact-sent.page';

describe('ContactSentPage', () => {
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ContactSentPage],
      providers: [provideTestTranslations(), { provide: I18nService, useValue: { lang: signal('fr') } }],
    });
    useSpanish();
    const fixture = TestBed.createComponent(ContactSentPage);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('renders exactly one H1 with the confirmation', () => {
    const h1s = el.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toBe('Mensaje enviado');
    expect(el.querySelector('.text')?.textContent).toBe('Gracias por escribir. Te responderé pronto.');
  });

  it('links back to the home page of the current language', () => {
    const back = el.querySelector('a')!;
    expect(back.getAttribute('href')).toBe('/fr');
    expect(back.textContent).toBe('Volver al inicio');
  });
});
