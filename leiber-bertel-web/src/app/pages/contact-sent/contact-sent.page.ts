import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { I18nService } from '../../core/services/i18n.service';

/**
 * `/{lang}/contact/sent`: where the contact form lands after a successful submission,
 * so page views measure it (spec AC-O1). The form starts navigating here in phase 5c.
 */
@Component({
  selector: 'app-contact-sent-page',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section class="section">
      <h1>{{ 'CONTACT_SENT.TITLE' | translate }}</h1>
      <p>{{ 'CONTACT_SENT.TEXT' | translate }}</p>
      <p>
        <a [href]="'/' + lang()">{{ 'CONTACT_SENT.BACK' | translate }}</a>
      </p>
    </section>
  `,
})
export class ContactSentPage {
  readonly lang = inject(I18nService).lang;
}
