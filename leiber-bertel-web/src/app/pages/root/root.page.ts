import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LANG_LABELS, SUPPORTED_LANGS, resolvePreferredLang } from '../../core/i18n/langs';

/**
 * `/`: sends the visitor to their preferred language (`navigator.languages`, falling back
 * to `/es`). Full page loads of `/` are redirected earlier by the inline script that
 * scripts/postbuild.mjs adds to the prerendered `/index.html` only;
 * this covers in-app navigation and shows the language links to visitors without JavaScript.
 */
@Component({
  selector: 'app-root-page',
  standalone: true,
  template: `
    <section class="section">
      <h1>Leiber Bertel</h1>
      <ul>
        @for (lang of langs; track lang.code) {
          <li>
            <a [href]="'/' + lang.code" [attr.hreflang]="lang.code" [attr.lang]="lang.code">{{ lang.label }}</a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class RootPage implements OnInit {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly langs = SUPPORTED_LANGS.map((code) => ({ code, label: LANG_LABELS[code] }));

  ngOnInit() {
    if (!this.isBrowser) return;
    const lang = resolvePreferredLang(this.document.defaultView?.navigator.languages);
    this.router.navigateByUrl(`/${lang}`, { replaceUrl: true });
  }
}
