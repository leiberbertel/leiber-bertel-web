import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { LANG_LABELS, SUPPORTED_LANGS, isLang, switchLangUrl } from './core/i18n/langs';
import { I18nService } from './core/services/i18n.service';
import { ThemeService } from './core/services/theme.service';
import { AppShellComponent } from './layout/app-shell.component';
import { getContent } from './content';
import { FooterComponent } from './features/footer/footer.component';
import { NavComponent } from './features/nav/nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AppShellComponent,
    RouterOutlet,
    NavComponent,
    FooterComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  readonly language = inject(I18nService).lang;

  languages = SUPPORTED_LANGS.map((code) => ({ code, label: LANG_LABELS[code] }));

  /** Current path without query or fragment, the base for the skip link target. */
  readonly path = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split(/[?#]/)[0]),
    ),
    { initialValue: '/' },
  );

  readonly content = computed(() => getContent(this.language()));

  /** The language switcher opens the same page in the other language. */
  setLanguage(lang: string) {
    if (isLang(lang) && lang !== this.language()) {
      this.router.navigateByUrl(switchLangUrl(this.router.url, lang));
    }
  }
}
