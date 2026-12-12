import { Component, computed, inject } from '@angular/core';
import { featuredCases, getContent } from '../../content';
import { I18nService } from '../../core/services/i18n.service';
import { ContactComponent } from '../../features/contact/contact.component';
import { ExperienceComponent } from '../../features/experience/experience.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { PortfolioProject } from '../../features/portfolio/portfolio.component';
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
    <app-contact></app-contact>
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

  projects: PortfolioProject[] = [
    {
      title: 'To Do List',
      description: 'PORTFOLIO.PROJECTS.0.DESCRIPTION',
      image: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/img/portfolio1.png',
      alt: 'PORTFOLIO.PROJECTS.0.ALT',
      link: 'https://github.com/leiberbertel/to_do_App',
      cta: 'PORTFOLIO.CTA',
    },
    {
      title: 'Tablero Financiero Interactivo',
      description: 'PORTFOLIO.PROJECTS.1.DESCRIPTION',
      image: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/img/portfolio2.png',
      alt: 'PORTFOLIO.PROJECTS.1.ALT',
      link: 'https://github.com/leiberbertel/financial_dashboard_dash',
      cta: 'PORTFOLIO.CTA',
    },
    {
      title: 'The Django Blogger',
      description: 'PORTFOLIO.PROJECTS.2.DESCRIPTION',
      image: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/img/portfolio3.png',
      alt: 'PORTFOLIO.PROJECTS.2.ALT',
      link: 'https://github.com/leiberbertel/dj-blogger',
      cta: 'PORTFOLIO.CTA',
    },
  ];
}
