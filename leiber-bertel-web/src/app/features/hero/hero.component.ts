import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import {
  HeroMetric,
  LINK_LABEL_KEYS,
  Profile,
  ProfileLinkKind,
} from '../../content/content.model';
import { MonthYearComponent } from '../../shared/dates/month-year.component';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

/** At most 4 technologies in the hero (spec §4); the rest go in Stack. */
const MAX_HERO_STACK = 4;

const PROFILE_ICONS: Readonly<Record<Exclude<ProfileLinkKind, 'cv'>, IconName>> = {
  linkedin: 'linkedin',
  github: 'github',
  twitter: 'twitter',
  platzi: 'graduation-cap',
};

/**
 * Hero bento (DESIGN.md §8): name tile with the only H1, yellow proof tile,
 * ink facts tile, hero stack, actions and profile links.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslatePipe, IconComponent, MonthYearComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bento" id="home" aria-labelledby="hero-title">
      <div class="tile t-name">
        <h1 id="hero-title">
          <span class="h1-name">{{ profile().name }}</span>
          <span class="h1-role" lang="en">{{ profile().role }}</span>
        </h1>
        <p class="value">{{ profile().valuePhrase }}</p>
      </div>

      <div class="tile t-proof">
        <p class="big">
          <span class="num">{{ metric().value }}</span>
          <span class="sentence">{{ metric().label }}</span>
        </p>
      </div>

      <div class="tile t-ink t-facts">
        <dl>
          <div>
            <dt>{{ 'HERO.FACTS.NOW' | translate }}</dt>
            <dd>
              <span translate="no">{{ profile().currentCompany.name }}</span>,
              {{ 'HERO.FACTS.SINCE' | translate }}
              <app-month-year [value]="profile().currentCompany.since" />
            </dd>
          </div>
          <div>
            <dt>{{ 'HERO.FACTS.BASE' | translate }}</dt>
            <dd>{{ profile().location }}</dd>
          </div>
          <div>
            <dt>{{ 'HERO.FACTS.AVAILABILITY' | translate }}</dt>
            <dd>{{ profile().availability }}</dd>
          </div>
        </dl>
      </div>

      <div class="tile t-stack">
        <h2>{{ 'HERO.STACK' | translate }}</h2>
        <ul class="chips">
          @for (item of heroStack(); track item) {
            <li>{{ item }}</li>
          }
        </ul>
      </div>

      <div class="tile t-cta">
        <h2 class="sr-only">{{ 'HERO.ACTIONS' | translate }}</h2>
        <a class="btn btn-primary" [href]="workHref()">{{ 'HERO.VIEW_WORK' | translate }}</a>
        @if (cv(); as cv) {
          <a class="btn" [href]="cv.url" download>
            {{ labelKeys.cv | translate }}
            <app-icon name="download" />
          </a>
        }
      </div>

      <div class="tile t-profiles">
        <h2>{{ 'HERO.PROFILES' | translate }}</h2>
        <ul class="btn-row">
          @for (link of profiles(); track link.kind) {
            <li>
              <a class="btn" [href]="link.url">
                {{ labelKeys[link.kind] | translate }}
                <app-icon [name]="link.icon" />
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .bento {
      display: grid;
      gap: var(--tile-gap);
      grid-template-columns: minmax(0, 1fr);
      padding-block-start: var(--space-3);
    }

    .tile {
      min-width: 0;
      padding: var(--tile-pad);
      border-radius: var(--radius-tile);
      background: var(--surface-2);
    }

    .t-ink {
      background: var(--ink);
      color: var(--on-ink);
    }

    /* Name */
    .t-name {
      display: grid;
      align-content: end;
      gap: var(--space-4);
      min-height: clamp(14rem, 26vw, 20rem);
    }
    .h1-name {
      display: block;
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-display);
      line-height: 0.9;
      letter-spacing: -0.04em;
    }
    .h1-role {
      display: block;
      margin-top: var(--space-3);
      font-weight: 600;
      font-stretch: 100%;
      font-size: var(--step-2);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .value {
      max-width: 40ch;
      font-size: var(--step-1);
      line-height: 1.4;
      color: var(--text-muted);
    }

    /* Proof: the yellow wipes in once; with motion off, the fill is simply there. */
    .t-proof {
      position: relative;
      isolation: isolate;
      display: grid;
      align-content: end;
      background: transparent;
      color: var(--on-accent);
    }
    .t-proof::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--accent);
      animation: wipe var(--dur-wipe) var(--ease-wipe) 150ms both;
    }
    @keyframes wipe {
      from {
        clip-path: inset(0 100% 0 0 round var(--radius-tile));
      }
      to {
        clip-path: inset(0 0 0 0 round var(--radius-tile));
      }
    }
    .num {
      display: block;
      white-space: nowrap;
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-3);
      line-height: 0.95;
      letter-spacing: -0.03em;
    }
    .sentence {
      display: block;
      margin-top: var(--space-2);
      font-weight: 600;
      font-size: var(--step-0);
      line-height: 1.3;
      letter-spacing: -0.01em;
    }

    /* Facts */
    dl {
      display: grid;
      gap: var(--space-3);
    }
    dt {
      color: var(--on-ink-muted);
      font-size: var(--step--1);
    }
    dd {
      font-weight: 600;
      font-size: var(--step-0);
      line-height: 1.3;
    }

    /* Stack, actions, profiles */
    h2 {
      margin-bottom: var(--space-3);
      font-size: var(--step-0);
      font-weight: 600;
    }
    .chips,
    .btn-row {
      margin: 0;
      padding: 0;
      list-style: none;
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
    .t-cta,
    .t-profiles {
      display: grid;
      align-content: start;
      gap: var(--space-2);
    }
    .btn-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-2);
    }
    .btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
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
      .bento {
        grid-template-columns: repeat(6, minmax(0, 1fr));
      }
      .t-proof,
      .t-facts,
      .t-stack,
      .t-cta {
        grid-column: span 3;
      }
      .t-name,
      .t-profiles {
        grid-column: span 6;
      }
    }

    @media (min-width: 1100px) {
      .bento {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }
      .t-name {
        grid-column: 1 / span 8;
        grid-row: span 2;
      }
      .t-proof,
      .t-facts,
      .t-profiles {
        grid-column: 9 / span 4;
      }
      .t-stack {
        grid-column: 1 / span 4;
      }
      .t-cta {
        grid-column: 5 / span 4;
      }
    }
  `,
})
export class HeroComponent {
  readonly profile = input.required<Profile>();
  readonly metric = input.required<HeroMetric>();
  /** Anchor of the selected work section. */
  readonly workHref = input('#work');

  protected readonly labelKeys = LINK_LABEL_KEYS;

  protected readonly heroStack = computed(() =>
    this.profile().heroStack.slice(0, MAX_HERO_STACK),
  );
  protected readonly cv = computed(() =>
    this.profile().links.find((link) => link.kind === 'cv'),
  );
  protected readonly profiles = computed(() =>
    this.profile().links.flatMap((link) =>
      link.kind === 'cv' ? [] : [{ ...link, kind: link.kind, icon: PROFILE_ICONS[link.kind] }],
    ),
  );
}
