import { Injectable } from '@angular/core';

/** Formspree form that delivers contact messages to the owner's inbox (spec ADR-3: Formspree stays). */
export const CONTACT_ENDPOINT = 'https://formspree.io/f/mzbqzaad';

/**
 * Formspree's honeypot field: a submission with it filled in is accepted but dropped,
 * so bots get no signal. Real visitors never see or fill it.
 */
export const HONEYPOT_FIELD = '_gotcha';

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly reason: string;
  readonly message: string;
  /** Honeypot value; empty for real visitors. */
  readonly [HONEYPOT_FIELD]: string;
}

/** Sends the contact form. Rejects when the message did not reach the backend. */
@Injectable({ providedIn: 'root' })
export class ContactService {
  async send(message: ContactMessage): Promise<void> {
    const body = new FormData();
    for (const [key, value] of Object.entries(message)) body.append(key, value);

    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    });
    if (!res.ok) throw new Error(`Contact form rejected with HTTP ${res.status}`);
  }
}
