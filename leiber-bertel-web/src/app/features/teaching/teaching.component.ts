import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TeachingEntry } from '../../content/content.model';

/** Teaching and community: AI trainings and the teaching assistantship. */
@Component({
  selector: 'app-teaching',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="teaching" aria-labelledby="teaching-title">
      <h2 id="teaching-title" class="section-title">{{ 'TEACHING.TITLE' | translate }}</h2>
      <ul class="entries">
        @for (entry of entries(); track entry.title) {
          <li class="tile">
            <h3>{{ entry.title }}</h3>
            <p class="where">
              {{ entry.organization }}
              @if (entry.period) {
                · {{ entry.period }}
              }
            </p>
            <p class="description">{{ entry.description }}</p>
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
    .entries {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .tile {
      min-width: 0;
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }
    h3 {
      font-weight: 700;
      font-size: var(--step-1);
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    .where {
      margin-top: var(--space-2);
      font-size: var(--step--1);
      font-weight: 500;
    }
    .description {
      max-width: 60ch;
      margin-top: var(--space-3);
      color: var(--text-muted);
    }

    @media (min-width: 768px) {
      .entries {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
})
export class TeachingComponent {
  readonly entries = input.required<readonly TeachingEntry[]>();
}
