import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';

export interface QualificationItem {
  title: string;
  subtitle: string;
  calendar: string;
  start: number;
  end: number | null;
}

interface PositionedQualificationItem extends QualificationItem {
  align: 'left' | 'right';
  last: boolean;
}

/**
 * Ordena de más reciente a más antiguo: primero por año de fin (lo que sigue
 * en curso va arriba) y, si empatan, por año de inicio más reciente. Luego
 * asigna la alternancia del timeline y marca el último elemento.
 */
function sortQualifications(items: QualificationItem[]): PositionedQualificationItem[] {
  return [...items]
    .sort(
      (a, b) =>
        (b.end ?? Infinity) - (a.end ?? Infinity) || b.start - a.start,
    )
    .map((item, i, arr) => ({
      ...item,
      align: i % 2 === 0 ? 'right' : 'left',
      last: i === arr.length - 1,
    }));
}

@Component({
  selector: 'app-qualification',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <section class="qualification section" id="qualification">
      <h2 class="section__title">{{ 'QUALIFICATION.TITLE' | translate }}</h2>
      <span class="section__subtitle">{{ 'QUALIFICATION.SUBTITLE' | translate }}</span>

      <div class="qualification__container container">
        <div class="qualification__tabs">
          <button type="button" class="qualification__button button--flex" [class.qualification__active]="activeTab === 'education'"
            [attr.aria-pressed]="activeTab === 'education'" (click)="setTab('education')">
            <app-icon class="qualification__icom" name="graduation-cap" />
            {{ 'QUALIFICATION.TABS.EDUCATION' | translate }}
          </button>

          <button type="button" class="qualification__button button--flex" [class.qualification__active]="activeTab === 'work'"
            [attr.aria-pressed]="activeTab === 'work'" (click)="setTab('work')">
            <app-icon class="qualification__icom" name="briefcase" />
            {{ 'QUALIFICATION.TABS.WORK' | translate }}
          </button>
        </div>

        <div class="qualification__sections">
          <div class="qualification__content" [class.qualification__active]="activeTab === 'education'" data-content
            id="education" [style.display]="activeTab === 'education' ? 'block' : 'none'">
            @for (item of education; track item; let i = $index) {
              <div class="qualification__data">
                <div class="qualification__info qualification__info--left"
                  [class.qualification__info--empty]="item.align === 'right'">
                  @if (item.align !== 'right') {
                    <h3 class="qualification__title">{{ item.title | translate }}</h3>
                    <span class="qualification__subtitle">{{ item.subtitle | translate }}</span>
                    <div class="qualification__calendar">
                      <app-icon name="calendar" />
                      {{ item.calendar | translate }}
                    </div>
                  }
                </div>
                <div class="qualification__marker">
                  <span class="qualification__rounder"></span>
                  @if (!item.last) {
                    <span class="qualification__line"></span>
                  }
                </div>
                <div class="qualification__info qualification__info--right"
                  [class.qualification__info--empty]="item.align !== 'right'">
                  @if (item.align === 'right') {
                    <h3 class="qualification__title">{{ item.title | translate }}</h3>
                    <span class="qualification__subtitle">{{ item.subtitle | translate }}</span>
                    <div class="qualification__calendar">
                      <app-icon name="calendar" />
                      {{ item.calendar | translate }}
                    </div>
                  }
                </div>
              </div>
            }
          </div>

          <div class="qualification__content" [class.qualification__active]="activeTab === 'work'" data-content id="work"
            [style.display]="activeTab === 'work' ? 'block' : 'none'">
            @for (item of work; track item; let i = $index) {
              <div class="qualification__data">
                <div class="qualification__info qualification__info--left"
                  [class.qualification__info--empty]="item.align === 'right'">
                  @if (item.align !== 'right') {
                    <h3 class="qualification__title">{{ item.title | translate }}</h3>
                    <span class="qualification__subtitle">{{ item.subtitle | translate }}</span>
                    <div class="qualification__calendar">
                      <app-icon name="calendar" />
                      {{ item.calendar | translate }}
                    </div>
                  }
                </div>
                <div class="qualification__marker">
                  <span class="qualification__rounder"></span>
                  @if (!item.last) {
                    <span class="qualification__line"></span>
                  }
                </div>
                <div class="qualification__info qualification__info--right"
                  [class.qualification__info--empty]="item.align !== 'right'">
                  @if (item.align === 'right') {
                    <h3 class="qualification__title">{{ item.title | translate }}</h3>
                    <span class="qualification__subtitle">{{ item.subtitle | translate }}</span>
                    <div class="qualification__calendar">
                      <app-icon name="calendar" />
                      {{ item.calendar | translate }}
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
    `,
})
export class QualificationComponent {
  education: PositionedQualificationItem[] = [];
  work: PositionedQualificationItem[] = [];

  @Input('education') set educationInput(items: QualificationItem[]) {
    this.education = sortQualifications(items ?? []);
  }

  @Input('work') set workInput(items: QualificationItem[]) {
    this.work = sortQualifications(items ?? []);
  }

  activeTab: 'education' | 'work' = 'education';

  setTab(tab: 'education' | 'work') {
    this.activeTab = tab;
  }
}
