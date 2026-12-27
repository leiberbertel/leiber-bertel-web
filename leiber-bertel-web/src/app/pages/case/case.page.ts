import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { adjacentCases, casePath, findCase, isShowcase } from '../../content';
import {
  CONFIDENTIALITY_NOTE_KEYS,
  CaseStudy,
  LINK_LABEL_KEYS,
  MetricSource,
  OWN_PROJECT_LABEL_KEY,
  Screenshot,
} from '../../content/content.model';
import { I18nService } from '../../core/services/i18n.service';
import { metricValue } from '../../features/work/metric-value';
import { PhoneStageComponent } from '../../features/work/phone-stage.component';

/** Only cases the owner cleared for screenshots ever show them; never a placeholder. */
export function visibleScreenshots(study: CaseStudy | undefined): readonly Screenshot[] {
  return study?.screenshotsAllowed ? study.screenshots : [];
}

const SOURCE_KEYS: Readonly<Record<MetricSource, string>> = {
  cv: 'CASE.SOURCE.CV',
  owner: 'CASE.SOURCE.OWNER',
};

/**
 * `/{lang}/work/{slug}`: the case study in the fixed template (spec §4): context, role,
 * problem, decisions, stack, result with its source, links and confidentiality note,
 * then the previous and next case. Unknown slugs never get here (`caseSlugMatch` → 404).
 */
@Component({
  selector: 'app-case-page',
  standalone: true,
  imports: [TranslatePipe, PhoneStageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (study(); as study) {
      <article class="case" aria-labelledby="case-title">
        <p class="back">
          <a [href]="'/' + lang() + '#work'">{{ 'CASE.BACK' | translate }}</a>
        </p>

        <div class="top">
          <header class="tile t-head">
            <p class="org">
              @if (study.company) {
                <span translate="no">{{ study.company }}</span>
              } @else {
                {{ ownProjectKey | translate }}
              }
            </p>
            <h1 id="case-title">{{ study.title }}</h1>
            <p class="lead">{{ study.context }}</p>
          </header>

          @if (study.metric; as metric) {
            @if (showcase()) {
              <div class="tile t-visual">
                <app-phone-stage [metric]="metric" />
                <p class="source">{{ sourceKeys[metric.source] | translate }}</p>
              </div>
            } @else {
              <div class="tile t-proof">
                <p class="big">
                  <span class="num">{{ value(metric.value) }}</span>
                  <span class="sentence">{{ metric.label }}</span>
                </p>
                <p class="source">{{ sourceKeys[metric.source] | translate }}</p>
              </div>
            }
          }
        </div>

        <div class="body">
          <div class="main">
            <section class="tile" aria-labelledby="case-problem">
              <h2 id="case-problem">{{ 'CASE.PROBLEM' | translate }}</h2>
              <p>{{ study.problem }}</p>
            </section>
            <section class="tile" aria-labelledby="case-role">
              <h2 id="case-role">{{ 'CASE.ROLE' | translate }}</h2>
              <p>{{ study.role }}</p>
            </section>
            <section class="tile" aria-labelledby="case-decisions">
              <h2 id="case-decisions">{{ 'CASE.DECISIONS' | translate }}</h2>
              <ul class="decisions">
                @for (decision of study.decisions; track decision) {
                  <li>{{ decision }}</li>
                }
              </ul>
            </section>
            @if (study.result) {
              <section class="tile" aria-labelledby="case-result">
                <h2 id="case-result">{{ 'CASE.RESULT' | translate }}</h2>
                <p>{{ study.result }}</p>
              </section>
            }
            @if (screenshots().length) {
              <section class="tile" aria-labelledby="case-screenshots">
                <h2 id="case-screenshots">{{ 'CASE.SCREENSHOTS' | translate }}</h2>
                <ul class="shots">
                  @for (shot of screenshots(); track shot.src) {
                    <li><img [src]="shot.src" [alt]="shot.alt" loading="lazy" decoding="async" /></li>
                  }
                </ul>
              </section>
            }
          </div>

          <div class="side">
            <section class="tile" aria-labelledby="case-stack">
              <h2 id="case-stack">{{ 'CASE.STACK' | translate }}</h2>
              <ul class="chips">
                @for (item of study.stack; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </section>
            @if (study.links.length) {
              <section class="tile" aria-labelledby="case-links">
                <h2 id="case-links">{{ 'CASE.LINKS' | translate }}</h2>
                <ul class="links">
                  @for (link of study.links; track link.url) {
                    <li>
                      <a class="btn" [href]="link.url">{{ link.label ?? (linkLabels[link.kind] | translate) }}</a>
                    </li>
                  }
                </ul>
              </section>
            }
            @if (!study.public) {
              <p class="tile note">{{ confidentialityKeys[study.confidentiality] | translate }}</p>
            }
          </div>
        </div>

        @if (adjacent().previous || adjacent().next) {
          <nav class="more" aria-labelledby="case-more">
            <h2 id="case-more" class="sr-only">{{ 'CASE.MORE' | translate }}</h2>
            <ul>
              @if (adjacent().previous; as previous) {
                <li>
                  <a class="tile pager" [href]="href(previous)">
                    <span class="pager-label">{{ 'CASE.PREVIOUS' | translate }}</span>&ngsp;
                    <span class="pager-title">{{ previous.title }}</span>
                  </a>
                </li>
              }
              @if (adjacent().next; as next) {
                <li class="next">
                  <a class="tile pager" [href]="href(next)">
                    <span class="pager-label">{{ 'CASE.NEXT' | translate }}</span>&ngsp;
                    <span class="pager-title">{{ next.title }}</span>
                  </a>
                </li>
              }
            </ul>
          </nav>
        }
      </article>
    }
  `,
  styles: `
    .case {
      display: grid;
      gap: var(--tile-gap);
      padding-block: var(--space-3) var(--section-space);
    }
    .tile {
      min-width: 0;
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }
    .back a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-weight: 600;
    }

    /* Head and proof */
    .top,
    .body,
    .main,
    .side {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
      align-content: start;
    }
    .t-head {
      display: grid;
      align-content: end;
      gap: var(--space-3);
    }
    /* Next to the yellow proof tile the head gets weight; the drawn stage takes its own row below. */
    .top:has(.t-proof) .t-head {
      min-height: clamp(11rem, 22vw, 16rem);
    }
    .org {
      font-size: var(--step--1);
      font-weight: 500;
    }
    h1 {
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-4);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .lead {
      max-width: 52ch;
      font-size: var(--step-1);
      line-height: 1.4;
      color: var(--text-muted);
    }
    .t-proof {
      display: grid;
      align-content: space-between;
      gap: var(--space-4);
      background: var(--accent);
      color: var(--on-accent);
    }
    .num {
      display: block;
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-3);
      line-height: 0.95;
      letter-spacing: -0.03em;
      text-wrap: balance;
    }
    .sentence {
      display: block;
      margin-top: var(--space-2);
      font-weight: 600;
      font-size: var(--step-0);
      line-height: 1.3;
    }
    .source {
      font-size: var(--step--1);
      font-weight: 500;
    }
    .t-visual {
      display: grid;
      gap: var(--space-3);
      padding: var(--tile-gap);
    }
    .t-visual .source {
      padding: 0 var(--space-4) var(--space-3);
      color: var(--text-muted);
    }

    /* Sections */
    h2 {
      margin-bottom: var(--space-2);
      font-weight: 700;
      font-size: var(--step-1);
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    .main p {
      max-width: 65ch;
    }
    .decisions {
      display: grid;
      gap: var(--space-2);
      max-width: 70ch;
      margin: 0;
      padding-inline-start: var(--space-5);
    }
    .side h2 {
      font-size: var(--step-0);
      font-weight: 600;
      letter-spacing: normal;
    }
    .chips,
    .links,
    .shots,
    .more ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--chip-gap);
      font-size: var(--step--1);
    }
    .chips li {
      padding: var(--chip-pad);
      border: 1px solid var(--border);
      border-radius: var(--radius-pill);
      font-weight: 500;
    }
    .links {
      display: grid;
      gap: var(--space-2);
    }
    .btn {
      display: flex;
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
    .note {
      color: var(--text-muted);
      font-size: var(--step--1);
    }
    .shots {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr));
    }
    .shots img {
      width: 100%;
      border-radius: var(--radius-inner);
    }

    /* Previous / next */
    .more ul {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
    }
    .pager {
      display: grid;
      gap: var(--space-2);
      min-height: 44px;
      text-decoration: none;
    }
    .pager:hover .pager-title {
      text-decoration: underline;
    }
    .pager-label {
      font-size: var(--step--1);
      font-weight: 500;
      color: var(--text-muted);
    }
    .pager-title {
      font-weight: 700;
      font-size: var(--step-1);
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    .next {
      text-align: end;
    }

    @media (min-width: 768px) {
      .top:has(.t-proof) {
        grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      }
      .side {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .side > :last-child:nth-child(odd) {
        grid-column: 1 / -1;
      }
      .more ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .more li:only-child {
        grid-column: 1 / -1;
      }
    }

    @media (min-width: 1100px) {
      .top:has(.t-proof),
      .body {
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
      }
      .side {
        grid-template-columns: minmax(0, 1fr);
      }
      .side > :last-child:nth-child(odd) {
        grid-column: auto;
      }
    }
  `,
})
export class CasePage {
  readonly slug = input.required<string>();
  readonly lang = inject(I18nService).lang;
  readonly study = computed(() => findCase(this.lang(), this.slug()));

  protected readonly linkLabels = LINK_LABEL_KEYS;
  protected readonly ownProjectKey = OWN_PROJECT_LABEL_KEY;
  protected readonly confidentialityKeys = CONFIDENTIALITY_NOTE_KEYS;
  protected readonly sourceKeys = SOURCE_KEYS;
  protected readonly value = metricValue;

  /** The featured case keeps its drawn vitrina stage here too (it is the only one on the page). */
  protected readonly showcase = computed(() => isShowcase(this.lang(), this.slug()));
  protected readonly screenshots = computed(() => visibleScreenshots(this.study()));
  protected readonly adjacent = computed(() => adjacentCases(this.lang(), this.slug()));

  protected href(study: CaseStudy): string {
    return casePath(this.lang(), study.slug);
  }
}
