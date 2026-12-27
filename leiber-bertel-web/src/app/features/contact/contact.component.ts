import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactService, HONEYPOT_FIELD } from '../../core/contact/contact.service';
import { I18nService } from '../../core/services/i18n.service';
import { Profile } from '../../content/content.model';
import { IconComponent } from '../../shared/icons/icon.component';

/** `idle` → `submitting` → `success` (navigates to the sent page) or `error` (data kept, retry). */
export type ContactStatus = 'idle' | 'submitting' | 'error' | 'success';

type FieldName = 'name' | 'email' | 'reason' | 'message';

interface FieldConfig {
  readonly name: FieldName;
  readonly type: 'text' | 'email' | 'textarea';
  readonly autocomplete: string;
  readonly max: number;
}

const FIELDS: readonly FieldConfig[] = [
  { name: 'name', type: 'text', autocomplete: 'name', max: 100 },
  { name: 'email', type: 'email', autocomplete: 'email', max: 254 },
  { name: 'reason', type: 'text', autocomplete: 'off', max: 150 },
  { name: 'message', type: 'textarea', autocomplete: 'off', max: 5000 },
];

/** Rejects values made only of spaces, which `Validators.required` lets through. */
const notBlank = Validators.pattern(/\S/);

/**
 * Contact section: LinkedIn plus the form (spec §4, AC-C1, AC-C2).
 * On success it navigates to `/{lang}/contact/sent`, whose page views measure
 * successful contacts (AC-O1). There is deliberately no email channel.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{{ 'CONTACT.TITLE' | translate }}</h2>

      <div class="grid">
        <div class="tile intro">
          <p class="lead">{{ 'CONTACT.INTRO' | translate }}</p>
          @if (linkedin(); as url) {
            <a class="btn" [href]="url" rel="me">
              {{ 'CONTACT.LINKEDIN' | translate }}
              <app-icon name="linkedin" />
            </a>
          }
        </div>

        <form
          class="tile form"
          novalidate
          aria-labelledby="contact-form-title"
          [formGroup]="form"
          [attr.aria-busy]="status() === 'submitting'"
          (ngSubmit)="submit()"
        >
          <h3 id="contact-form-title">{{ 'CONTACT.FORM.TITLE' | translate }}</h3>
          <!-- Hidden from assistive tech: the sentence is about the visual mark; the inputs carry the required attribute. -->
          @let note = ('CONTACT.FORM.REQUIRED_NOTE' | translate).split('*');
          <p class="note" aria-hidden="true">{{ note[0] }}<span class="mark">*</span>{{ note[1] }}</p>

          <div class="fields">
            @for (field of fields; track field.name) {
              <div class="field" [class.field--wide]="field.type === 'textarea'">
                <label [for]="'contact-' + field.name">
                  {{ 'CONTACT.FORM.' + field.name.toUpperCase() | translate }}
                  <span class="mark" aria-hidden="true">*</span>
                </label>
                @if (field.type === 'textarea') {
                  <textarea
                    rows="6"
                    [id]="'contact-' + field.name"
                    [formControlName]="field.name"
                    [attr.autocomplete]="field.autocomplete"
                    [attr.aria-invalid]="showError(field.name)"
                    [attr.aria-describedby]="showError(field.name) ? 'contact-' + field.name + '-error' : null"
                    required
                  ></textarea>
                } @else {
                  <input
                    [type]="field.type"
                    [id]="'contact-' + field.name"
                    [formControlName]="field.name"
                    [attr.autocomplete]="field.autocomplete"
                    [attr.spellcheck]="field.type === 'email' ? 'false' : null"
                    [attr.aria-invalid]="showError(field.name)"
                    [attr.aria-describedby]="showError(field.name) ? 'contact-' + field.name + '-error' : null"
                    required
                  />
                }
                @if (showError(field.name)) {
                  <p class="field-error" [id]="'contact-' + field.name + '-error'">
                    <app-icon name="alert-circle" />
                    <span>{{ errorKey(field.name) | translate: { max: field.max } }}</span>
                  </p>
                }
              </div>
            }
          </div>

          <!-- Honeypot: off-screen and out of the tab order; Formspree drops submissions that fill it. -->
          <div class="trap" aria-hidden="true">
            <label for="contact-trap">{{ 'CONTACT.FORM.TRAP' | translate }}</label>
            <input id="contact-trap" type="text" tabindex="-1" autocomplete="off" [formControlName]="honeypot" />
          </div>

          <div class="status" aria-live="polite">
            @switch (status()) {
              @case ('submitting') {
                <p class="sr-only">{{ 'CONTACT.FORM.SUBMITTING' | translate }}</p>
              }
              @case ('error') {
                <p class="send-error">
                  <app-icon name="alert-circle" />
                  <span>{{ 'CONTACT.SEND_ERROR' | translate }}</span>
                </p>
              }
            }
          </div>

          <button class="btn btn-primary" type="submit" [disabled]="busy()">
            {{ (busy() ? 'CONTACT.FORM.SUBMITTING' : 'CONTACT.FORM.SUBMIT') | translate }}
            <app-icon name="send" />
          </button>
        </form>
      </div>
    </section>
  `,
  styles: `
    .contact {
      padding-block: var(--section-space);
    }
    h2 {
      margin-bottom: var(--space-4);
      font-weight: 700;
      font-size: var(--step-3);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .grid {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
    }
    .tile {
      min-width: 0;
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }

    .intro {
      display: grid;
      align-content: start;
      gap: var(--space-4);
    }
    .lead {
      max-width: 40ch;
      font-size: var(--step-1);
      line-height: 1.4;
      color: var(--text-muted);
    }

    .form {
      display: grid;
      gap: var(--space-4);
    }
    h3 {
      font-weight: 600;
      font-size: var(--step-1);
      letter-spacing: -0.01em;
    }
    .note {
      margin-top: calc(var(--space-3) * -1);
      font-size: var(--step--1);
      color: var(--text-muted);
    }
    .fields {
      display: grid;
      gap: var(--space-3) var(--space-4);
      grid-template-columns: minmax(0, 1fr);
    }
    .field {
      display: grid;
      gap: var(--space-2);
      align-content: start;
    }
    label {
      font-weight: 600;
    }
    .mark {
      color: var(--required);
    }
    input,
    textarea {
      inline-size: 100%;
      min-height: var(--control-h);
      padding: var(--space-3) var(--space-4);
      border: 1px solid var(--border);
      border-radius: var(--radius-m);
      background: var(--surface-2);
      color: var(--text);
    }
    textarea {
      min-height: 8rem;
    }
    /* Errors never rely on color (--required is only for the asterisks): an invalid field gets a heavier edge, an icon and a message. */
    [aria-invalid='true'] {
      border: 2px solid var(--text);
    }
    .field-error,
    .send-error {
      display: flex;
      align-items: flex-start;
      gap: var(--space-2);
      font-weight: 600;
    }
    .field-error {
      font-size: var(--step--1);
    }
    .field-error app-icon,
    .send-error app-icon {
      margin-top: 0.1em;
    }
    .send-error {
      padding: var(--space-3) var(--space-4);
      border: 2px solid var(--text);
      border-radius: var(--radius-m);
    }
    /* Out of the grid flow (no extra gap) until it shows the error, yet always in the a11y tree. */
    .status:not(:has(.send-error)) {
      position: absolute;
    }

    .trap {
      position: absolute;
      inset-inline-start: -100vw;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
    }

    .btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      min-height: var(--control-h);
      padding: 0 var(--space-4);
      border: 1px solid var(--border);
      border-radius: var(--radius-m);
      background: transparent;
      color: var(--text);
      font-weight: 600;
      text-decoration: none;
      transition: background-color var(--dur-fast) var(--ease);
    }
    /* The send button fits its content, so the label and the icon read as one piece. */
    .form .btn {
      display: inline-flex;
      justify-self: start;
      gap: var(--space-2);
    }
    .btn:hover {
      background: var(--surface);
    }
    .btn-primary {
      border-color: var(--ink);
      background: var(--ink);
      color: var(--on-ink);
    }
    .btn-primary:hover {
      background: var(--ink);
      text-decoration: underline;
    }
    .btn:disabled {
      cursor: progress;
    }
    .btn-primary:disabled:hover {
      text-decoration: none;
    }

    @media (min-width: 768px) {
      .fields {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .field:nth-child(n + 3) {
        grid-column: 1 / -1;
      }
    }
    @media (min-width: 1100px) {
      .grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }
      .intro {
        grid-column: 1 / span 4;
      }
      .form {
        grid-column: 5 / span 8;
      }
    }
  `,
})
export class ContactComponent {
  readonly profile = input.required<Profile>();

  private readonly contact = inject(ContactService);
  private readonly router = inject(Router);
  private readonly lang = inject(I18nService).lang;
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  protected readonly fields = FIELDS;
  protected readonly honeypot = HONEYPOT_FIELD;

  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, notBlank, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    reason: ['', [Validators.required, notBlank, Validators.maxLength(150)]],
    message: ['', [Validators.required, notBlank, Validators.maxLength(5000)]],
    [HONEYPOT_FIELD]: [''],
  });

  readonly status = signal<ContactStatus>('idle');
  /** Whether a submit was attempted, so untouched empty fields show their errors too. */
  private readonly attempted = signal(false);

  protected readonly busy = computed(() => this.status() === 'submitting' || this.status() === 'success');

  /** LinkedIn is shown only while it is a contact channel in content. */
  protected readonly linkedin = computed(() => {
    const profile = this.profile();
    if (!profile.contactChannels.includes('linkedin')) return null;
    return profile.links.find((link) => link.kind === 'linkedin')?.url ?? null;
  });

  showError(name: FieldName): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.attempted());
  }

  /** i18n key of the first error of a field. */
  errorKey(name: FieldName): string {
    const errors: ValidationErrors = this.form.controls[name].errors ?? {};
    if (errors['required'] || errors['pattern']) return `CONTACT.ERRORS.${name.toUpperCase()}_REQUIRED`;
    if (errors['email']) return 'CONTACT.ERRORS.EMAIL_INVALID';
    return 'CONTACT.ERRORS.TOO_LONG';
  }

  async submit(): Promise<void> {
    if (this.busy()) return;
    if (this.form.invalid) {
      this.attempted.set(true);
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    this.status.set('submitting');
    try {
      await this.contact.send(this.form.getRawValue());
    } catch {
      this.status.set('error');
      return;
    }
    this.status.set('success');
    await this.router.navigateByUrl(`/${this.lang()}/contact/sent`);
  }

  private focusFirstInvalid(): void {
    const first = FIELDS.find((field) => this.form.controls[field.name].invalid);
    if (first) this.host.nativeElement.querySelector<HTMLElement>(`#contact-${first.name}`)?.focus();
  }
}
