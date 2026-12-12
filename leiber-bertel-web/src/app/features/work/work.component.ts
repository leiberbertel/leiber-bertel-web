import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { casePath } from '../../content';
import {
  CaseStudy,
  LINK_LABEL_KEYS,
  Metric,
  OWN_PROJECT_LABEL_KEY,
} from '../../content/content.model';
import { Lang } from '../../core/i18n/langs';
import { metricValue } from './metric-value';
import { PhoneStageComponent } from './phone-stage.component';

/**
 * "Selected work" (DESIGN.md §8–9): the first case is the vitrina, the rest are bento
 * case tiles, all visible at once. Tiles carry their proof metric in yellow; a case
 * whose metric is already the hero's proof shows its result sentence instead of
 * repeating the big number.
 */
@Component({
  selector: 'app-work',
  standalone: true,
  imports: [TranslatePipe, PhoneStageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="section-title">{{ 'WORK.TITLE' | translate }}</h2>
      <div class="cases">
        @if (showcase(); as study) {
          <article class="tile vitrina" [attr.aria-labelledby]="headingId(study)">
            <div class="head">
              <h3 [id]="headingId(study)">{{ study.title }}</h3>
              <p class="ctx">{{ study.context }}</p>
              <p class="org">
                @if (study.company) {
                  <span translate="no">{{ study.company }}</span>
                } @else {
                  {{ ownProjectKey | translate }}
                }
              </p>
              <ul class="chips">
                @for (item of study.stack; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
            @if (study.metric; as metric) {
              <app-phone-stage class="stage" [metric]="metric" />
            }
            <div class="links">
              <a class="btn btn-primary" [href]="href(study)" [attr.aria-describedby]="headingId(study)">
                {{ 'WORK.READ_CASE' | translate }}
              </a>
              @for (link of study.links; track link.url) {
                <a class="btn" [href]="link.url">{{ link.label ?? (labelKeys[link.kind] | translate) }}</a>
              }
            </div>
          </article>
        }

        @for (study of tiles(); track study.slug) {
          <article class="tile case" [attr.aria-labelledby]="headingId(study)">
            <div class="head">
              <h3 [id]="headingId(study)">{{ study.title }}</h3>
              <p class="ctx">{{ study.context }}</p>
              <p class="org">
                @if (study.company) {
                  <span translate="no">{{ study.company }}</span>
                } @else {
                  {{ ownProjectKey | translate }}
                }
              </p>
              <ul class="chips">
                @for (item of study.stack; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
            @if (study.metric; as metric) {
              @if (repeatsHero(metric)) {
                <p class="metric metric--context">{{ study.result ?? metric.value + ' ' + metric.label }}</p>
              } @else {
                <p class="metric">
                  <strong>{{ value(metric.value) }}</strong>
                  {{ metric.label }}
                </p>
              }
            }
            <div class="links">
              <a [href]="href(study)" [attr.aria-describedby]="headingId(study)">
                {{ 'WORK.READ_CASE' | translate }}
              </a>
              @for (link of study.links; track link.url) {
                <a [href]="link.url">{{ link.label ?? (labelKeys[link.kind] | translate) }}</a>
              }
            </div>
          </article>
        }
      </div>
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
    .cases {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
    }
    .tile {
      min-width: 0;
      padding: var(--tile-gap);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }
    .head {
      padding: var(--space-3);
    }
    h3 {
      font-weight: 700;
      font-size: var(--step-1);
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    .ctx {
      max-width: 46ch;
      margin-top: var(--space-2);
      color: var(--text-muted);
    }
    .org {
      margin-top: var(--space-3);
      font-size: var(--step--1);
      font-weight: 500;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin: var(--space-3) 0 0;
      padding: 0;
      list-style: none;
      font-size: var(--step--1);
    }
    .chips li {
      padding: var(--space-1) var(--space-3);
      border: 1px solid var(--border);
      border-radius: var(--radius-pill);
      font-weight: 500;
    }

    /* Case tile (C3): the head takes the free height, so metrics and links align at the bottom. */
    .case {
      display: flex;
      flex-direction: column;
      gap: var(--tile-gap);
    }
    .case .head {
      flex: 1;
    }
    .metric {
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-inner);
      background: var(--accent);
      color: var(--on-accent);
      font-weight: 600;
      font-size: var(--step-0);
      line-height: 1.35;
    }
    .metric strong {
      display: block;
      margin-bottom: var(--space-1);
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-2);
      line-height: 1;
      letter-spacing: -0.03em;
      text-wrap: balance;
    }
    .case .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0 var(--space-5);
      padding: 0 var(--space-3);
    }
    .case .links a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: var(--control-h);
      min-height: var(--control-h);
      font-weight: 600;
    }

    /* Vitrina (C4 in C3's tokens): head, stage, links; stage left and text right at lg. */
    .vitrina {
      display: grid;
      gap: var(--tile-gap);
      grid-template-areas: 'head' 'stage' 'links';
    }
    .vitrina .head {
      grid-area: head;
    }
    .vitrina h3 {
      font-size: var(--step-2);
    }
    .vitrina .ctx {
      max-width: 52ch;
    }
    .stage {
      grid-area: stage;
    }
    .vitrina .links {
      grid-area: links;
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      padding: 0 var(--space-3) var(--space-3);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      min-height: var(--control-h);
      padding: 0 var(--space-4);
      border: 1px solid var(--border);
      border-radius: var(--radius-m);
      color: var(--text);
      font-weight: 600;
      text-decoration: none;
      transition: background-color var(--dur-fast) var(--ease);
    }
    .btn:hover {
      background: var(--surface);
    }
    .btn-primary {
      border-color: var(--ink);
      background: var(--ink);
      color: var(--on-ink);
    }
    .btn-primary:hover {
      background: var(--ink);
      text-decoration: underline;
    }

    @media (min-width: 768px) {
      .cases {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .vitrina {
        grid-column: 1 / -1;
      }
      /* The vitrina is child 1, so tiles start at child 2; a lone last tile spans the row. */
      .case:nth-child(2n):last-child {
        grid-column: 1 / -1;
      }
    }

    @media (min-width: 1100px) {
      .cases {
        grid-template-columns: repeat(6, minmax(0, 1fr));
      }
      .vitrina {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        grid-template-rows: 1fr auto auto 1fr;
        grid-template-areas: 'stage .' 'stage head' 'stage links' 'stage .';
      }
      .vitrina .head {
        padding: var(--space-5) var(--space-4) var(--space-3);
      }
      .vitrina .links {
        padding: 0 var(--space-4) var(--space-4);
      }
      .case,
      .case:nth-child(2n):last-child {
        grid-column: span 2;
      }
      .case:nth-child(3n + 2):nth-last-child(2),
      .case:nth-child(3n + 2):nth-last-child(2) + .case {
        grid-column: span 3;
      }
      .case:nth-child(3n + 2):last-child {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class WorkComponent {
  /** Featured cases in content order; the first one is the vitrina. */
  readonly cases = input.required<readonly CaseStudy[]>();
  readonly lang = input.required<Lang>();
  /** Metrics already shown as the hero proof, so a tile does not repeat the same big number. */
  readonly heroMetrics = input<readonly Metric[]>([]);

  protected readonly labelKeys = LINK_LABEL_KEYS;
  protected readonly ownProjectKey = OWN_PROJECT_LABEL_KEY;

  protected readonly value = metricValue;

  protected readonly showcase = computed(() => this.cases()[0]);
  protected readonly tiles = computed(() => this.cases().slice(1));

  protected href(study: CaseStudy): string {
    return casePath(this.lang(), study.slug);
  }

  protected headingId(study: CaseStudy): string {
    return `case-${study.slug}`;
  }

  protected repeatsHero(metric: Metric): boolean {
    return this.heroMetrics().some((m) => m.value === metric.value && m.source === metric.source);
  }
}
