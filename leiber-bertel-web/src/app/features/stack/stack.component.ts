import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { StackGroup } from '../../content/content.model';

/** Technologies grouped by domain, as chips. No levels, bars or percentages (spec §4). */
@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title" class="section-title">{{ 'STACK.TITLE' | translate }}</h2>
      <ul class="groups">
        @for (group of groups(); track group.domain) {
          <li class="tile">
            <h3>{{ group.domain }}</h3>
            <ul class="chips">
              @for (item of group.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .section {
      padding-block-start: var(--section-space);
    }
    .section-title {
      margin-bottom: var(--space-4);
      font-weight: 700;
      font-size: var(--step-3);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .groups,
    .chips {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .groups {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
    }
    .tile {
      min-width: 0;
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }
    h3 {
      margin-bottom: var(--space-3);
      font-size: var(--step-0);
      font-weight: 600;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      font-size: var(--step--1);
    }
    .chips li {
      padding: var(--space-1) var(--space-3);
      border: 1px solid var(--border);
      border-radius: var(--radius-pill);
      font-weight: 500;
    }

    @media (min-width: 768px) {
      .groups {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (min-width: 1100px) {
      .groups {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  `,
})
export class StackComponent {
  readonly groups = input.required<readonly StackGroup[]>();
}
