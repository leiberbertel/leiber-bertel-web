import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import EN_I18N from '../../../../public/assets/i18n/en.json';
import ES_I18N from '../../../../public/assets/i18n/es.json';
import FR_I18N from '../../../../public/assets/i18n/fr.json';
import PT_I18N from '../../../../public/assets/i18n/pt.json';
import { CONTENT_ES } from '../../content/content.es';
import { Profile } from '../../content/content.model';
import { ContactMessage, ContactService, HONEYPOT_FIELD } from '../../core/contact/contact.service';
import { I18nService } from '../../core/services/i18n.service';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { ContactComponent } from './contact.component';

const EMAIL_PATTERN = /[\w.+-]+@[\w-]+\.[\w.]+/;

/** A promise the test settles by hand, to observe the `submitting` state. */
function deferred() {
  let resolve!: () => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<void>((res, rej) => ((resolve = res), (reject = rej)));
  return { promise, resolve, reject };
}

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let el: HTMLElement;
  let send: jasmine.Spy<(message: ContactMessage) => Promise<void>>;
  let router: jasmine.SpyObj<Router>;

  const valid = { name: 'Ada', email: 'ada@example.org', reason: 'Puesto backend', message: 'Hola, hablemos.' };

  function render(profile: Profile = CONTENT_ES.profile) {
    fixture = TestBed.createComponent(ContactComponent);
    fixture.componentRef.setInput('profile', profile);
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  const field = (name: string) => el.querySelector<HTMLInputElement>(`#contact-${name}`)!;
  const button = () => el.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const text = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();

  function type(name: string, value: string) {
    const input = field(name);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
  }

  function fillValid() {
    for (const [name, value] of Object.entries(valid)) type(name, value);
    fixture.detectChanges();
  }

  async function submit() {
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  beforeEach(() => {
    send = jasmine.createSpy('send');
    router = jasmine.createSpyObj<Router>('Router', ['navigateByUrl']);
    router.navigateByUrl.and.resolveTo(true);

    TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [
        provideTestTranslations(),
        // The backend is always mocked: a test never reaches Formspree.
        { provide: ContactService, useValue: { send } },
        { provide: Router, useValue: router },
        { provide: I18nService, useValue: { lang: signal('pt') } },
      ],
    });
    useSpanish();
  });

  describe('layout and labels', () => {
    beforeEach(() => render());

    it('renders the section title as an H2 and no H1', () => {
      expect(el.querySelectorAll('h1').length).toBe(0);
      expect(text(el.querySelector('h2'))).toBe('Hablemos');
    });

    it('links to LinkedIn from content', () => {
      const linkedin = CONTENT_ES.profile.links.find((l) => l.kind === 'linkedin')!.url;
      const link = el.querySelector<HTMLAnchorElement>(`a[href="${linkedin}"]`);
      expect(text(link)).toBe('Escríbeme por LinkedIn');
    });

    it('gives every field a visible label, a required marker and autocomplete', () => {
      for (const name of ['name', 'email', 'reason', 'message']) {
        const control = field(name);
        const label = el.querySelector(`label[for="contact-${name}"]`);
        expect(label).withContext(name).not.toBeNull();
        expect(label!.querySelector('.mark')?.getAttribute('aria-hidden')).toBe('true');
        expect(control.required).withContext(name).toBeTrue();
        expect(control.getAttribute('autocomplete')).withContext(name).toBeTruthy();
      }
      expect(field('email').type).toBe('email');
      expect(field('name').getAttribute('autocomplete')).toBe('name');
      expect(field('email').getAttribute('autocomplete')).toBe('email');
    });

    it('explains the required marker, with its asterisk styled and hidden from assistive tech', () => {
      const note = el.querySelector('.note');
      expect(text(note)).toBe('Los campos con * son obligatorios.');
      expect(note!.querySelector('.mark')?.textContent).toBe('*');
      expect(note!.getAttribute('aria-hidden')).toBe('true');
    });

    it('keeps the honeypot out of the tab order and hidden from assistive tech', () => {
      const trap = el.querySelector<HTMLInputElement>('#contact-trap')!;
      expect(trap.tabIndex).toBe(-1);
      expect(trap.closest('[aria-hidden="true"]')).not.toBeNull();
    });

    it('starts idle: button enabled, not busy, no messages', () => {
      expect(fixture.componentInstance.status()).toBe('idle');
      expect(button().disabled).toBeFalse();
      expect(el.querySelector('form')!.getAttribute('aria-busy')).toBe('false');
      expect(el.querySelectorAll('.field-error').length).toBe(0);
      expect(text(el.querySelector('[aria-live]'))).toBe('');
    });
  });

  describe('validation', () => {
    beforeEach(() => render());

    it('shows every required error on an empty submit, focuses the first field and sends nothing', async () => {
      await submit();
      expect(send).not.toHaveBeenCalled();
      expect(el.querySelectorAll('.field-error').length).toBe(4);
      expect(document.activeElement).toBe(field('name'));
      expect(fixture.componentInstance.status()).toBe('idle');
    });

    it('links each error to its field with aria-describedby and marks it aria-invalid', async () => {
      await submit();
      for (const name of ['name', 'email', 'reason', 'message']) {
        const control = field(name);
        const id = control.getAttribute('aria-describedby');
        expect(id).withContext(name).toBe(`contact-${name}-error`);
        expect(control.getAttribute('aria-invalid')).toBe('true');
        expect(el.querySelector(`#${id}`)?.textContent?.trim()).toBeTruthy();
      }
      expect(text(el.querySelector('#contact-email-error'))).toBe('Escribe tu correo para poder responderte.');
    });

    it('shows a field error once the field is left, not before', () => {
      expect(el.querySelector('#contact-name-error')).toBeNull();
      type('name', '');
      fixture.detectChanges();
      expect(text(el.querySelector('#contact-name-error'))).toBe('Escribe tu nombre.');
    });

    it('rejects an invalid email with a specific message', () => {
      type('email', 'ada@');
      fixture.detectChanges();
      expect(text(el.querySelector('#contact-email-error'))).toBe('Revisa tu correo: parece incompleto.');
    });

    it('treats a blank-only value as missing', () => {
      type('message', '    ');
      fixture.detectChanges();
      expect(text(el.querySelector('#contact-message-error'))).toBe('Escribe tu mensaje.');
    });

    it('limits the length with the maximum in the message', () => {
      type('name', 'x'.repeat(101));
      fixture.detectChanges();
      expect(text(el.querySelector('#contact-name-error'))).toBe('Usa como máximo 100 caracteres.');
    });

    it('clears the error and aria-describedby once the value is fixed', () => {
      type('name', '');
      fixture.detectChanges();
      type('name', 'Ada');
      fixture.detectChanges();
      expect(el.querySelector('#contact-name-error')).toBeNull();
      expect(field('name').hasAttribute('aria-describedby')).toBeFalse();
      expect(field('name').getAttribute('aria-invalid')).toBe('false');
    });
  });

  describe('submitting', () => {
    it('disables the button, shows busy text and marks the form aria-busy', async () => {
      const pending = deferred();
      send.and.returnValue(pending.promise);
      render();
      fillValid();

      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();

      expect(fixture.componentInstance.status()).toBe('submitting');
      expect(button().disabled).toBeTrue();
      expect(text(button())).toBe('Enviando…');
      expect(el.querySelector('form')!.getAttribute('aria-busy')).toBe('true');
      expect(text(el.querySelector('[aria-live]'))).toBe('Enviando…');

      pending.resolve();
      await fixture.whenStable();
    });

    it('sends the typed values plus the empty honeypot', async () => {
      send.and.resolveTo();
      render();
      fillValid();
      await submit();
      expect(send).toHaveBeenCalledOnceWith({ ...valid, [HONEYPOT_FIELD]: '' });
    });

    it('ignores a second submit while one is in flight', async () => {
      const pending = deferred();
      send.and.returnValue(pending.promise);
      render();
      fillValid();
      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      expect(send).toHaveBeenCalledTimes(1);
      pending.resolve();
      await fixture.whenStable();
    });
  });

  describe('success', () => {
    it('navigates to the sent page in the current language', async () => {
      send.and.resolveTo();
      render();
      fillValid();
      await submit();
      expect(fixture.componentInstance.status()).toBe('success');
      expect(router.navigateByUrl).toHaveBeenCalledOnceWith('/pt/contact/sent');
    });
  });

  describe('error', () => {
    beforeEach(async () => {
      send.and.rejectWith(new Error('HTTP 500'));
      render();
      fillValid();
      await submit();
    });

    it('stays on the page with the data kept and the error in the live region', () => {
      expect(fixture.componentInstance.status()).toBe('error');
      expect(router.navigateByUrl).not.toHaveBeenCalled();
      for (const [name, value] of Object.entries(valid)) {
        expect(field(name).value).withContext(name).toBe(value);
      }
      const live = el.querySelector('[aria-live="polite"]');
      expect(text(live)).toContain('No se pudo enviar el mensaje.');
      expect(button().disabled).toBeFalse();
      expect(text(button())).toBe('Enviar mensaje');
    });

    it('lets the visitor retry, and a successful retry navigates', async () => {
      send.and.resolveTo();
      await submit();
      expect(send).toHaveBeenCalledTimes(2);
      expect(router.navigateByUrl).toHaveBeenCalledOnceWith('/pt/contact/sent');
    });
  });

  describe('no email anywhere', () => {
    it('renders no email address and no mailto link', async () => {
      render();
      await submit();
      expect(el.querySelector('a[href^="mailto:"]')).toBeNull();
      expect(el.textContent).not.toMatch(EMAIL_PATTERN);
    });

    it('has no email address or mailto in any UI strings', () => {
      for (const [lang, strings] of Object.entries({ es: ES_I18N, en: EN_I18N, pt: PT_I18N, fr: FR_I18N })) {
        const json = JSON.stringify(strings);
        expect(json).withContext(lang).not.toMatch(EMAIL_PATTERN);
        expect(json).withContext(lang).not.toContain('mailto:');
      }
    });

    it('hides LinkedIn when it is not a contact channel', () => {
      render({ ...CONTENT_ES.profile, contactChannels: ['form'] });
      expect(el.querySelector('a[href*="linkedin"]')).toBeNull();
    });
  });
});
