import { Component, computed, inject } from '@angular/core';
import { featuredCases, getContent } from '../../content';
import { I18nService } from '../../core/services/i18n.service';
import { ContactComponent } from '../../features/contact/contact.component';
import { ExperienceComponent } from '../../features/experience/experience.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { StackComponent } from '../../features/stack/stack.component';
import { TeachingComponent } from '../../features/teaching/teaching.component';
import { WorkComponent } from '../../features/work/work.component';

/** `/{lang}`: home sections, fed with the typed content of the route language (ADR-4). */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    WorkComponent,
    ExperienceComponent,
    StackComponent,
    TeachingComponent,
    ContactComponent,
  ],
  template: `
    <app-hero
      [profile]="content().profile"
      [metric]="content().heroMetrics[0]"
      [workHref]="'/' + lang() + '#work'"
    />
    <app-work [cases]="featured()" [lang]="lang()" [heroMetrics]="content().heroMetrics" />
    <app-experience [entries]="content().experience" />
    <app-stack [groups]="content().stack" />
    <app-teaching [entries]="content().teaching" />
    <app-contact [profile]="content().profile" />
  `,
})
export class HomePage {
  /**
   * In-page links carry the page path: with `<base href="/">` a bare `#work`
   * would resolve to `/#work`, the root redirect.
   */
  readonly lang = inject(I18nService).lang;
  readonly content = computed(() => getContent(this.lang()));
  readonly featured = computed(() => featuredCases(this.lang()));
}
