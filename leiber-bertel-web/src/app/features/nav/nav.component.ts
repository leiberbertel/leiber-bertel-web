import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

export interface NavLink {
  id: string;
  href: string;
  label: string;
  icon: IconName;
}

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <header class="header" id="header" [class.scroll-header]="showHeaderShadow">
      <nav class="nav container">
        <a [href]="homeHref" class="nav__logo">Leiber Bertel</a>

        <div class="nav__menu" id="nav-menu" [class.show-menu]="navMenuOpen">
          <ul class="nav__list grid">
            @for (link of links; track link) {
              <li class="nav__item">
                <a
                  [href]="link.href"
                  class="nav__link"
                  [class.active-link]="activeSection === link.id"
                  (click)="handleLinkClick()"
                  >
                  <app-icon class="nav__icon" [name]="link.icon" />{{
                  link.label | translate
                  }}
                </a>
              </li>
            }
          </ul>
          <button
            type="button"
            class="nav__close"
            id="nav-close"
            [attr.aria-label]="'NAV.MENU_CLOSE' | translate"
            (click)="closeMenu()"
            >
            <app-icon name="x" />
          </button>
        </div>

        <div class="nav__btns">
          @if (!navMenuOpen) {
            <div
              class="nav__lang"
              style="position: relative;"
              (click)="$event.stopPropagation()"
              >
              <button
                type="button"
                class="nav__lang-trigger lang-btn"
                [attr.aria-label]="'NAV.LANGUAGE' | translate"
                [attr.aria-expanded]="langMenuOpen"
                (click)="toggleLangMenu()"
                >
                <app-icon name="globe" />
              </button>
              @if (langMenuOpen) {
                <ul class="nav__lang-menu animate">
                  @for (lang of languages; track lang) {
                    <li class="lang-options">
                      <button
                        type="button"
                        (click)="selectLanguage(lang.code)"
                  style="
                    width: 100%;
                    text-align: left;
                    background: transparent;
                    border: none;
                    padding: 0.5rem 0.75rem;
                    cursor: pointer;
                  "
                        [style.fontWeight]="language === lang.code ? '600' : '400'"
                        >
                        {{ lang.label }}
                      </button>
                    </li>
                  }
                </ul>
              }
            </div>
          }
          <button
            type="button"
            class="change-theme"
            id="theme-button"
            [attr.aria-pressed]="dark"
            (click)="toggleTheme.emit()"
            >
            <app-icon name="moon" />
            <!-- Constant label; aria-pressed carries the state (on = dark). -->
            <span>{{ 'NAV.THEME_DARK' | translate }}</span>
          </button>
          @if (!navMenuOpen) {
            <button
              type="button"
              class="nav__toggle"
              id="nav-toggle"
              [attr.aria-label]="'NAV.MENU_OPEN' | translate"
              [attr.aria-expanded]="navMenuOpen"
              (click)="toggleMenu($event)"
              >
              <app-icon name="menu" />
            </button>
          }
        </div>
      </nav>
    </header>
    `,
  styleUrl: './nav.component.css',
})
export class NavComponent {
  @Input() dark = false;
  @Input() showHeaderShadow = false;
  @Input() activeSection = 'home';
  @Input() links: NavLink[] = [];
  @Input() homeHref = '/';
  @Input() language = 'es';
  @Input() languages: { code: string; label: string }[] = [];
  @Output() toggleTheme = new EventEmitter<void>();
  @Output() languageChange = new EventEmitter<string>();

  langMenuOpen = false;
  navMenuOpen = false;

  @HostListener('document:click')
  closeLangMenu() {
    this.langMenuOpen = false;
  }

  toggleLangMenu() {
    this.langMenuOpen = !this.langMenuOpen;
  }

  selectLanguage(code: string) {
    this.languageChange.emit(code);
    this.langMenuOpen = false;
  }

  toggleMenu(event?: MouseEvent) {
    this.navMenuOpen = !this.navMenuOpen;
    this.langMenuOpen = false;
    event?.stopPropagation();
  }

  closeMenu() {
    this.navMenuOpen = false;
    this.langMenuOpen = false;
  }

  handleLinkClick() {
    this.closeMenu();
  }
}
