import { TestBed } from '@angular/core/testing';
import { CONTACT_ENDPOINT, ContactService, HONEYPOT_FIELD } from './contact.service';

describe('ContactService', () => {
  const message = { name: 'Ada', email: 'ada@example.org', reason: 'Hola', message: 'Texto', [HONEYPOT_FIELD]: '' };
  let fetchSpy: jasmine.Spy<typeof fetch>;

  beforeEach(() => {
    // Never reaches Formspree: fetch is replaced for every test.
    fetchSpy = spyOn(window, 'fetch');
  });

  it('posts the form fields, honeypot included, to Formspree as JSON-accepting FormData', async () => {
    fetchSpy.and.resolveTo(new Response('{}', { status: 200 }));
    await TestBed.inject(ContactService).send(message);

    const [url, init] = fetchSpy.calls.mostRecent().args;
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({ Accept: 'application/json' });
    const body = init?.body as FormData;
    for (const [key, value] of Object.entries(message)) expect(body.get(key)).withContext(key).toBe(value);
  });

  it('rejects when the backend answers with an error status', async () => {
    fetchSpy.and.resolveTo(new Response('{}', { status: 422 }));
    await expectAsync(TestBed.inject(ContactService).send(message)).toBeRejected();
  });

  it('rejects when the network fails', async () => {
    fetchSpy.and.rejectWith(new TypeError('Failed to fetch'));
    await expectAsync(TestBed.inject(ContactService).send(message)).toBeRejected();
  });
});
