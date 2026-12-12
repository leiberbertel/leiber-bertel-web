import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocial {
  href: string;
  icon: IconName;
  label: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <footer class="footer">
      <div class="footer__bg">
        <div class="footer__container container grid">
          <div>
            <h1 class="footer__title">{{ title }}</h1>
            <span class="footer__subtitle">{{ subtitle }}</span>
          </div>

          <ul class="footer__links">
            @for (link of links; track link) {
              <li>
                <a [href]="link.href" class="footer__link">{{ link.label | translate }}</a>
              </li>
            }
          </ul>

          <div class="footer__socials">
            @for (social of socials; track social) {
              <a
                [href]="social.href"
                target="_blank"
                rel="noopener"
                class="footer__social"
                [attr.aria-label]="social.label"
                >
                <app-icon [name]="social.icon" />
              </a>
            }
          </div>
        </div>

        <p class="footer__copy">
          &#169; {{ title }}. {{ 'FOOTER.COPY' | translate }}
        </p>
      </div>
    </footer>
    `,
  styles: `
    :host {
      display: block;
      padding-inline: var(--gutter);
    }
  `,
})
export class FooterComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() links: FooterLink[] = [];
  @Input() socials: FooterSocial[] = [];
}
