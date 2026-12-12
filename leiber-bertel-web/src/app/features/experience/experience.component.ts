import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ExperienceEntry } from '../../content/content.model';
import { MonthYearComponent } from '../../shared/dates/month-year.component';

/** One-column timeline of technical jobs, newest first, as the content orders them. */
@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TranslatePipe, MonthYearComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" class="section-title">{{ 'EXPERIENCE.TITLE' | translate }}</h2>
      <ol class="timeline">
        @for (job of entries(); track job.company + job.start) {
          <li class="tile job">
            <div class="meta">
              <h3>{{ job.company }}</h3>
              <p class="role">{{ job.role }}</p>
              <p class="when">
                <app-month-year [value]="job.start" /> –
                @if (job.end; as end) {
                  <app-month-year [value]="end" />
                } @else {
                  {{ 'EXPERIENCE.PRESENT' | translate }}
                }
              </p>
              @if (job.location) {
                <p class="where">{{ job.location }}</p>
              }
            </div>
            <div class="body">
              <p class="summary">{{ job.summary }}</p>
              @if (job.highlights.length) {
                <ul class="highlights">
                  @for (item of job.highlights; track item) {
                    <li>{{ item }}</li>
                  }
                </ul>
              }
            </div>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .section {
      padding-block: var(--space-8) var(--space-9);
    }
    .section-title {
      margin-bottom: var(--space-5);
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-3);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .timeline {
      display: grid;
      gap: var(--tile-gap);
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
    .job {
      display: grid;
      gap: var(--space-5);
    }
    h3 {
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-2);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .role {
      margin-top: var(--space-3);
      font-weight: 600;
    }
    .when,
    .where {
      margin-top: var(--space-2);
      font-size: var(--step--1);
      font-weight: 500;
      color: var(--text-muted);
    }
    .where {
      margin-top: 0;
    }
    .summary {
      max-width: 60ch;
      font-size: var(--step-1);
      line-height: 1.4;
    }
    .highlights {
      display: grid;
      gap: var(--space-2);
      max-width: 70ch;
      margin: var(--space-4) 0 0;
      padding-inline-start: var(--space-5);
      color: var(--text-muted);
    }

    @media (min-width: 768px) {
      .job {
        grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
        gap: var(--space-6);
      }
    }
  `,
})
export class ExperienceComponent {
  readonly entries = input.required<readonly ExperienceEntry[]>();
}
