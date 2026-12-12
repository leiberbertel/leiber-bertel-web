import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  HostListener,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map } from 'rxjs';
import { LANG_LABELS, SUPPORTED_LANGS, isLang, switchLangUrl } from './core/i18n/langs';
import { I18nService } from './core/services/i18n.service';
import { ThemeService } from './core/services/theme.service';
import { AppShellComponent } from './layout/app-shell.component';
import { IconComponent } from './shared/icons/icon.component';
import {
  FooterComponent,
  FooterLink,
  FooterSocial,
} from './features/footer/footer.component';
import { NavComponent, NavLink } from './features/nav/nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AppShellComponent,
    RouterOutlet,
    NavComponent,
    TranslatePipe,
    FooterComponent,
    IconComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  readonly language = inject(I18nService).lang;
  activeSection = 'home';
  showHeaderShadow = false;
  showScrollUp = false;

  languages = SUPPORTED_LANGS.map((code) => ({ code, label: LANG_LABELS[code] }));

  /** Current path without query or fragment, the base for in-page links (see `withPath`). */
  readonly path = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split(/[?#]/)[0]),
    ),
    { initialValue: '/' },
  );

  /** Section links point at the home page of the current language, from any page. */
  readonly navLinksForLang = computed(() => withPath(this.navLinks, `/${this.language()}`));
  readonly footerLinksForLang = computed(() => withPath(this.footerLinks, `/${this.language()}`));

  private readonly navLinks: NavLink[] = [
    { id: 'home', href: '#home', label: 'NAV.HOME', icon: 'home' },
    { id: 'about', href: '#about', label: 'NAV.ABOUT', icon: 'user' },
    {
      id: 'skills',
      href: '#skills',
      label: 'NAV.SKILLS',
      icon: 'file-text',
    },
    {
      id: 'services',
      href: '#services',
      label: 'NAV.SERVICES',
      icon: 'briefcase',
    },
    {
      id: 'portfolio',
      href: '#portfolio',
      label: 'NAV.PORTFOLIO',
      icon: 'image',
    },
    {
      id: 'contact',
      href: '#contact',
      label: 'NAV.CONTACT',
      icon: 'send',
    },
  ];

  private readonly footerLinks: FooterLink[] = [
    { label: 'NAV.SERVICES', href: '#services' },
    { label: 'NAV.PORTFOLIO', href: '#portfolio' },
    { label: 'NAV.CONTACT', href: '#contact' },
  ];

  footerSocials: FooterSocial[] = [
    {
      href: 'https://twitter.com/BertelLeiber',
      icon: 'twitter',
      label: 'Twitter',
    },
    {
      href: 'https://www.linkedin.com/in/leiber-bertel/',
      icon: 'linkedin',
      label: 'LinkedIn',
    },
  ];

  @HostListener('window:scroll')
  onScroll() {
    const scrollY = window.scrollY;
    this.showHeaderShadow = scrollY >= 80;
    this.showScrollUp = scrollY >= 560;

    document.querySelectorAll<HTMLElement>('section[id]').forEach((sec) => {
      const top = sec.offsetTop - 50;
      const height = sec.offsetHeight;
      if (scrollY > top && scrollY <= top + height) {
        this.activeSection = sec.id;
      }
    });
  }

  /** The language switcher opens the same page in the other language. */
  setLanguage(lang: string) {
    if (isLang(lang) && lang !== this.language()) {
      this.router.navigateByUrl(switchLangUrl(this.router.url, lang));
    }
  }
}

/**
 * With `<base href="/">` a bare `#about` resolves to `/#about` (the root redirect),
 * so fragment links get the page path in front.
 */
function withPath<T extends { href: string }>(links: readonly T[], path: string): T[] {
  return links.map((link) => (link.href.startsWith('#') ? { ...link, href: path + link.href } : link));
}
