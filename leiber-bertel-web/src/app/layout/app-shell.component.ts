import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Page frame: skip link, header slot, `<main id="main">` and footer slot.
 * Project the header with `shellHeader` and the footer with `shellFooter`;
 * everything else lands in main.
 */
@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">{{ 'NAV.SKIP' | translate }}</a>
    <ng-content select="[shellHeader]" />
    <main id="main" class="shell__main">
      <ng-content />
    </main>
    <ng-content select="[shellFooter]" />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-block-size: 100vh;
      min-block-size: 100dvh;
    }
    .shell__main {
      flex: 1;
      inline-size: 100%;
      max-inline-size: var(--max);
      margin-inline: auto;
      padding-inline: var(--gutter);
    }
  `,
})
export class AppShellComponent {}
