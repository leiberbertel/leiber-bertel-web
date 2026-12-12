import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

export interface HeroSocial {
  icon: IconName;
  href: string;
  label: string;
}

export interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  scrollLabel: string;
  scrollHref: string;
  imageSrc: string;
  imageAlt: string;
  social: HeroSocial[];
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <section class="home section" id="home">
      <div class="home__container container grid">
        <div class="home__content grid">
          <div class="home__social">
            @for (link of data.social; track link) {
              <a
                [href]="link.href"
                target="_blank"
                class="home__social-icon"
                [attr.aria-label]="link.label"
                >
                <app-icon [name]="link.icon" />
              </a>
            }
          </div>
          <div class="home__img">
            <svg
              class="home__blob"
              viewBox="0 0 200 187"
              xmlns="http://www.w3.org/2000/svg"
              >
              <mask id="mask0" mask-type="alpha">
                <path
                  d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547
                      130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775
                      97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666
                      0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z"
                  />
                </mask>
                <g mask="url(#mask0)">
                  <path
                  d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346
                      165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403
                      129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028
                      -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z"
                    />
                    <image
                      class="home__blob-img"
                      x="12"
                      y="2"
                      [attr.href]="data.imageSrc"
                      [attr.alt]="data.imageAlt | translate"
                      />
                    </g>
                  </svg>
                </div>

                <div class="home__data">
                  <h1 class="home__title">{{ data.name | translate }}</h1>
                  <h3 class="home__subtitle">{{ data.title | translate }}</h3>
                  <p
                    class="home_description"
                    [innerHTML]="data.description | translate"
                  ></p>
                  <a [href]="data.ctaHref" class="button button--flex">
                    {{ data.ctaLabel | translate }}
                    <app-icon class="button__icon" name="send" />
                  </a>
                </div>
              </div>
              <div class="home__scroll">
                <a [href]="data.scrollHref" class="home__scroll-button button--flex">
                  <app-icon class="home__scroll-mouse" name="mouse" />
                  <span class="home__scroll-name">{{
                    data.scrollLabel | translate
                  }}</span>
                  <app-icon class="home__scroll-arrow" name="arrow-down" />
                </a>
              </div>
            </div>
          </section>
    `,
  styles: `
    /* Sizing only, so the photo renders; visual design comes in phase 5. */
    .home__blob {
      inline-size: min(100%, 200px);
      fill: var(--ink);
    }
    .home__blob-img {
      width: 170px;
    }
  `,
})
export class HeroComponent {
  @Input({ required: true }) data!: HeroData;
}
