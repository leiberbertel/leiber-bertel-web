import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { I18nService } from '../../core/services/i18n.service';

/**
 * `/{lang}/contact/sent`: where the contact form lands after a successful submission,
 * so page views measure it (spec AC-O1). A static thank-you page: prerendered, `noindex`
 * and out of the sitemap (see `contactSentSeo`), so a direct visit is harmless.
 */
@Component({
  selector: 'app-contact-sent-page',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sent" aria-labelledby="sent-title">
      <div class="tile">
        <h1 id="sent-title">{{ 'CONTACT_SENT.TITLE' | translate }}</h1>
        <p class="text">{{ 'CONTACT_SENT.TEXT' | translate }}</p>
        <a class="btn btn-primary" [href]="'/' + lang()">{{ 'CONTACT_SENT.BACK' | translate }}</a>
      </div>
    </section>
  `,
  styles: `
    .sent {
      padding-block: var(--space-3) var(--section-space);
    }
    .tile {
      display: grid;
      align-content: end;
      justify-items: start;
      gap: var(--space-4);
      min-height: clamp(14rem, 26vw, 20rem);
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }
    h1 {
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-4);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .text {
      max-width: 40ch;
      font-size: var(--step-1);
      line-height: 1.4;
      color: var(--text-muted);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      min-height: var(--control-h);
      padding: 0 var(--space-4);
      border: 1px solid var(--ink);
      border-radius: var(--radius-m);
      background: var(--ink);
      color: var(--on-ink);
      font-weight: 600;
      text-decoration: none;
    }
    .btn:hover {
      text-decoration: underline;
    }
  `,
})
export class ContactSentPage {
  readonly lang = inject(I18nService).lang;
}
