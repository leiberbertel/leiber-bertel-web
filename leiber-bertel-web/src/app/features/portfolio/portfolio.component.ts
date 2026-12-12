import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';

export interface PortfolioProject {
  title: string;
  description: string;
  image: string;
  alt: string;
  link: string;
  cta: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <section class="portfolio section" id="portfolio">
      <h2 class="section__title">{{ 'PORTFOLIO.TITLE' | translate }}</h2>
      <span
        class="section__subtitle"
        [innerHTML]="'PORTFOLIO.SUBTITLE' | translate"
        >
      </span>
      @if (projects.length) {
        <div
          class="portfolio__slider container"
          >
          <div
            class="portfolio__viewport"
            (touchstart)="onTouchStart($event)"
            (touchmove)="onTouchMove($event)"
            (touchend)="onTouchEnd($event)"
            >
            <div class="portfolio__track" [style.transform]="trackTransform">
              @for (project of projects; track project; let index = $index) {
                <article
                  class="portfolio__slide"
                  >
                  <div class="portfolio__content grid">
                    <img
                      [src]="project.image"
                      [alt]="project.alt | translate"
                      class="portfolio__img"
                      />
                      <div class="portfolio__data">
                        <h3 class="portfolio__title">{{ project.title }}</h3>
                        <p class="portfolio__description">
                          {{ project.description | translate }}
                        </p>
                        <a
                          [href]="project.link"
                          target="_blank"
                          class="button button--flex button--small portfolio__button"
                          >
                          {{ project.cta | translate }}
                          <app-icon class="button__icon" name="arrow-right" />
                        </a>
                      </div>
                    </div>
                  </article>
                }
              </div>
            </div>
            @if (projects.length > 1) {
              <div class="portfolio__controls">
                <button
                  type="button"
                  class="portfolio__nav portfolio__nav--prev"
                  (click)="prev()"
                  [attr.aria-label]="'PORTFOLIO.NAV.PREV' | translate"
                  >
                  <app-icon name="chevron-left" />
                </button>
                <div class="portfolio__pagination">
                  @for (_ of projects; track _; let i = $index) {
                    <button
                      type="button"
                      class="portfolio__bullet"
                      [class.portfolio__bullet--active]="i === currentIndex"
                      (click)="goTo(i)"
              [attr.aria-label]="
                'PORTFOLIO.NAV.GOTO' | translate : { index: i + 1 }
              "
                    ></button>
                  }
                </div>
                <button
                  type="button"
                  class="portfolio__nav portfolio__nav--next"
                  (click)="next()"
                  [attr.aria-label]="'PORTFOLIO.NAV.NEXT' | translate"
                  >
                  <app-icon name="chevron-right" />
                </button>
              </div>
            }
          </div>
        } @else {
          <div class="container portfolio__empty">
            <p>{{ 'PORTFOLIO.EMPTY' | translate }}</p>
          </div>
        }
      </section>
    `,
  styles: `
    /* Behavior only (slider mechanics); visual design comes in phase 5. */
    .portfolio__viewport {
      overflow: hidden;
      touch-action: pan-y;
    }
    .portfolio__track {
      display: flex;
    }
    .portfolio__slide {
      flex: 0 0 100%;
      min-inline-size: 0;
    }
  `,
})
export class PortfolioComponent {
  @Input() projects: PortfolioProject[] = [];

  currentIndex = 0;
  private startX = 0;
  private currentX = 0;
  private readonly swipeThreshold = 50;

  get trackTransform(): string {
    return `translateX(-${this.currentIndex * 100}%)`;
  }

  next() {
    if (!this.projects?.length) return;
    this.currentIndex = (this.currentIndex + 1) % this.projects.length;
  }

  prev() {
    if (!this.projects?.length) return;
    this.currentIndex =
      (this.currentIndex - 1 + this.projects.length) % this.projects.length;
  }

  goTo(index: number) {
    if (!this.projects?.length) return;
    this.currentIndex = index;
  }

  onTouchStart(event: TouchEvent) {
    event.stopPropagation();
    this.startX = event.touches[0].clientX;
    this.currentX = this.startX;
  }

  onTouchMove(event: TouchEvent) {
    event.stopPropagation();
    this.currentX = event.touches[0].clientX;
  }

  onTouchEnd(event: TouchEvent) {
    event.stopPropagation();

    const deltaX = this.currentX - this.startX;

    if (Math.abs(deltaX) < this.swipeThreshold) return;

    if (deltaX < 0) {
      this.next();
    } else {
      this.prev();
    }
  }
}
