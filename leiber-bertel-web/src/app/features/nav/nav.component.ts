import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Lang } from '../../core/i18n/langs';
import { IconComponent } from '../../shared/icons/icon.component';

/** Home sections the header links to, in page order. */
const SECTIONS = [
  { id: 'work', label: 'NAV.WORK' },
  { id: 'experience', label: 'NAV.EXPERIENCE' },
  { id: 'stack', label: 'NAV.STACK' },
  { id: 'contact', label: 'NAV.CONTACT' },
] as const;

/**
 * Site header: name, section links, language switcher and theme toggle.
 * Below `lg` the links and controls sit in a disclosure panel opened by the menu
 * button; from `lg` they are inline and the button is hidden. The header is not
 * sticky (DESIGN.md §5).
 */
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'langMenuOpen.set(false)',
  },
  template: `
    <header class="header">
      <nav class="nav" [attr.aria-label]="'NAV.LABEL' | translate" (keydown.escape)="onEscape()">
        <a class="nav__name" [href]="homeHref()">Leiber Bertel</a>

        <button
          #menuButton
          type="button"
          class="nav__toggle pill"
          aria-controls="nav-panel"
          [attr.aria-expanded]="menuOpen()"
          (click)="toggleMenu()"
        >
          <app-icon [name]="menuOpen() ? 'x' : 'menu'" />
          <span>{{ 'NAV.MENU' | translate }}</span>
        </button>

        <div class="nav__panel" id="nav-panel" [class.is-open]="menuOpen()">
          <ul class="nav__links">
            @for (link of links(); track link.id) {
              <li>
                <a class="nav__link" [href]="link.href" (click)="closeMenu()">{{
                  link.label | translate
                }}</a>
              </li>
            }
          </ul>

          <div class="nav__controls">
            <div class="lang" (click)="$event.stopPropagation()">
              <button
                #langButton
                type="button"
                class="pill"
                aria-controls="lang-menu"
                [attr.aria-expanded]="langMenuOpen()"
                (click)="langMenuOpen.set(!langMenuOpen())"
              >
                <app-icon name="globe" />
                <span class="sr-only">{{ 'NAV.LANGUAGE' | translate }}: </span>
                <span class="lang__code">{{ language().toUpperCase() }}</span>
              </button>
              @if (langMenuOpen()) {
                <ul class="lang__menu" id="lang-menu">
                  @for (option of languages(); track option.code) {
                    <li>
                      <button
                        type="button"
                        class="lang__option"
                        [attr.lang]="option.code"
                        [attr.aria-current]="option.code === language() ? 'true' : null"
                        (click)="selectLanguage(option.code)"
                      >
                        {{ option.label }}
                      </button>
                    </li>
                  }
                </ul>
              }
            </div>

            <button
              type="button"
              class="pill"
              id="theme-button"
              [attr.aria-pressed]="dark()"
              (click)="toggleTheme.emit()"
            >
              <app-icon name="moon" />
              <!-- Constant label; aria-pressed carries the state (on = dark). -->
              <span>{{ 'NAV.THEME_DARK' | translate }}</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  `,
  styleUrl: './nav.component.css',
})
export class NavComponent {
  readonly dark = input(false);
  readonly language = input.required<Lang>();
  readonly languages = input<{ code: string; label: string }[]>([]);
  readonly toggleTheme = output<void>();
  readonly languageChange = output<string>();

  readonly menuOpen = signal(false);
  readonly langMenuOpen = signal(false);

  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly langButton = viewChild<ElementRef<HTMLButtonElement>>('langButton');

  readonly homeHref = computed(() => `/${this.language()}`);

  /**
   * Section links always point at the home page of the current language, so they
   * work from any page. A bare `#stack` would resolve against `<base href="/">`.
   */
  readonly links = computed(() =>
    SECTIONS.map((section) => ({ ...section, href: `${this.homeHref()}#${section.id}` })),
  );

  toggleMenu() {
    this.menuOpen.update((open) => !open);
    this.langMenuOpen.set(false);
  }

  closeMenu() {
    this.menuOpen.set(false);
    this.langMenuOpen.set(false);
  }

  selectLanguage(code: string) {
    this.languageChange.emit(code);
    this.closeMenu();
  }

  /** Escape closes the innermost open layer and returns focus to the button that opened it. */
  onEscape() {
    if (this.langMenuOpen()) {
      this.langMenuOpen.set(false);
      this.langButton()?.nativeElement.focus();
    } else if (this.menuOpen()) {
      this.menuOpen.set(false);
      this.menuButton().nativeElement.focus();
    }
  }
}
