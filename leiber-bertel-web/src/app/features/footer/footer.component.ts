import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LINK_LABEL_KEYS, Profile } from '../../content/content.model';

/**
 * Site footer: name, role and the profile links from content, labelled from i18n.
 * There is deliberately no email. Theme and language live in the header.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="wrap">
        <div class="who">
          <p class="name">{{ profile().name }}</p>
          <p class="role" lang="en">{{ profile().role }}</p>
        </div>

        <nav [attr.aria-label]="'FOOTER.PROFILES' | translate">
          <ul class="links">
            @for (link of profile().links; track link.kind) {
              <li>
                @if (link.kind === 'cv') {
                  <a [href]="link.url" download>{{ labelKeys.cv | translate }}</a>
                } @else {
                  <a [href]="link.url" rel="me">{{ labelKeys[link.kind] | translate }}</a>
                }
              </li>
            }
          </ul>
        </nav>

        <p class="copy">© {{ profile().name }}</p>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .wrap {
      display: grid;
      gap: var(--space-4);
      max-width: var(--max);
      margin-inline: auto;
      padding: var(--space-6) var(--gutter) var(--space-5);
    }
    .name {
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-1);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .role {
      margin-top: var(--space-1);
      font-size: var(--step--1);
      font-weight: 500;
      color: var(--text-muted);
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0 var(--space-5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .links a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 44px;
      min-height: 44px;
      font-weight: 600;
    }
    .copy {
      font-size: var(--step--1);
      color: var(--text-muted);
    }

    @media (min-width: 768px) {
      .wrap {
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
      }
      .links {
        justify-content: flex-end;
      }
      .copy {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class FooterComponent {
  readonly profile = input.required<Profile>();

  protected readonly labelKeys = LINK_LABEL_KEYS;
}
