import { NgClass } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

export interface SkillItem {
  name: string;
  level: string;
  barClass: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  skills: SkillItem[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgClass, TranslatePipe, IconComponent],
  template: `
    <section class="skills section" id="skills">
      <h2 class="section__title">{{ 'SKILLS.TITLE' | translate }}</h2>
      <span class="section__subtitle">{{ 'SKILLS.SUBTITLE' | translate }}</span>

      <div class="skills__container container grid">
        @for (category of categories; track category; let i = $index) {
          <div>
            <div
              class="skills__content"
              [class.skills__open]="openIds.has(category.id)"
              [class.skills__close]="!openIds.has(category.id)"
              >
              <div
                class="skills__header"
                role="button"
                tabindex="0"
                [attr.aria-expanded]="openIds.has(category.id)"
                (click)="toggle(category.id)"
                (keydown.enter)="toggle(category.id)"
                (keydown.space)="$event.preventDefault(); toggle(category.id)"
                >
                <app-icon class="skills__icon" [name]="category.icon" />
                <div>
                  <h1 class="skills__title">{{ category.title | translate }}</h1>
                  <span class="skills__subtitle">{{ category.subtitle | translate }}</span>
                </div>
                <app-icon class="skills__arrow" name="chevron-down" />
              </div>
              <div class="skills__list grid">
                @for (skill of category.skills; track skill) {
                  <div class="skills__data">
                    <div class="skills__titles">
                      <h3 class="skills__name">{{ skill.name }}</h3>
                      <span class="skills__number">{{ skill.level }}</span>
                    </div>
                    <div class="skills__bar">
                      <span class="skills__percentage" [ngClass]="skill.barClass"></span>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        }
      </div>
    </section>
    `,
  styles: `
    /* Behavior only (accordion); visual design comes in phase 5. */
    .skills__close .skills__list {
      display: none;
    }
  `,
})
export class SkillsComponent implements OnInit {
  @Input() categories: SkillCategory[] = [];
  @Input() defaultOpenId?: string;

  openIds = new Set<string>();

  ngOnInit() {
    const initial = this.defaultOpenId || this.categories[0]?.id;
    if (initial) {
      this.openIds.add(initial);
    }
  }

  toggle(id: string) {
    this.openIds = new Set(this.openIds.has(id) ? [] : [id]);
  }
}
