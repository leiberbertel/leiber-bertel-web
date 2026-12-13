import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { I18nService } from '../../core/services/i18n.service';

/** Any URL that is not a supported language, case or page. Prerendered as `404.html`. */
@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section class="section">
      <h1>{{ 'NOT_FOUND.TITLE' | translate }}</h1>
      <p>{{ 'NOT_FOUND.TEXT' | translate }}</p>
      <img src="/assets/probe.png" width="1" height="1" />
      <p>
        <a [href]="'/' + lang()">{{ 'NOT_FOUND.BACK' | translate }}</a>
      </p>
    </section>
  `,
})
export class NotFoundPage {
  readonly lang = inject(I18nService).lang;
}
