import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { AboutComponent, AboutData } from '../../features/about/about.component';
import { ContactComponent } from '../../features/contact/contact.component';
import { HeroComponent, HeroData } from '../../features/hero/hero.component';
import {
  PortfolioComponent,
  PortfolioProject,
} from '../../features/portfolio/portfolio.component';
import {
  QualificationComponent,
  QualificationItem,
} from '../../features/qualification/qualification.component';
import {
  ServicesComponent,
  ServiceCard,
} from '../../features/services/services.component';
import {
  SkillsComponent,
  SkillCategory,
} from '../../features/skills/skills.component';
import { Testimonial } from '../../features/testimonials/testimonials.component';

/** `/{lang}`: the current sections, unchanged until the phase 5 redesign. */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    QualificationComponent,
    ServicesComponent,
    PortfolioComponent,
    ContactComponent,
  ],
  template: `
    <app-hero [data]="heroData()"></app-hero>
    <app-about [data]="aboutData"></app-about>
    <app-skills
      [categories]="skillsCategories"
      defaultOpenId="backend"
    ></app-skills>
    <app-qualification [education]="education" [work]="work"></app-qualification>
    <app-services [services]="services"></app-services>
    <!-- <app-testimonials [testimonials]="testimonials"></app-testimonials> -->
    <app-portfolio [projects]="projects"></app-portfolio>
    <app-contact></app-contact>
  `,
})
export class HomePage {
  private readonly lang = inject(I18nService).lang;

  /**
   * In-page links carry the page path: with `<base href="/">` a bare `#contact`
   * would resolve to `/#contact`, the root redirect.
   */
  readonly heroData = computed<HeroData>(() => ({
    ...this.hero,
    ctaHref: `/${this.lang()}#contact`,
    scrollHref: `/${this.lang()}#about`,
  }));

  private readonly hero: HeroData = {
    name: 'HERO.NAME',
    title: 'HERO.TITLE',
    subtitle: 'HERO.SUBTITLE',
    description: 'HERO.DESCRIPTION',
    ctaLabel: 'HERO.CTA',
    ctaHref: '#contact',
    scrollLabel: 'HERO.SCROLL',
    scrollHref: '#about',
    imageSrc: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/img/perfil.png',
    imageAlt: 'HERO.IMAGE_ALT',
    social: [
      {
        icon: 'linkedin',
        href: 'https://www.linkedin.com/in/leiber-bertel/',
        label: 'LinkedIn',
      },
      {
        icon: 'graduation-cap',
        href: 'https://platzi.com/p/leiberbertel/',
        label: 'Platzi',
      },
      {
        icon: 'github',
        href: 'https://github.com/leiberbertel',
        label: 'GitHub',
      },
    ],
  };

  aboutData: AboutData = {
    image: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/img/about.jpeg',
    description: 'ABOUT.DESCRIPTION',
    stats: [
      { value: '03+', label: 'ABOUT.STATS.EXPERIENCE' },
      { value: '30+', label: 'ABOUT.STATS.PROJECTS' },
      { value: '02+', label: 'ABOUT.STATS.COMPANIES' },
    ],
    cvLink: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/pdf/leiber_bertel_curriculum.pdf',
    cvLabel: 'ABOUT.CV',
  };

  skillsCategories: SkillCategory[] = [
    {
      id: 'backend',
      title: 'SKILLS.CATEGORIES.BACKEND.TITLE',
      subtitle: 'SKILLS.CATEGORIES.BACKEND.SUBTITLE',
      icon: 'server',
      skills: [
        { name: 'Python', level: '80%', barClass: 'skills__python' },
        { name: 'Django', level: '70%', barClass: 'skills__django' },
        { name: 'Java', level: '90%', barClass: 'skills__html' },
        { name: 'MySQL', level: '75%', barClass: 'skills__mysql' },
        { name: 'Node.js', level: '70%', barClass: 'skills__aws' },
        { name: 'Spring framework', level: '70%', barClass: 'skills__aws' },
        { name: 'MongoDB', level: '70%', barClass: 'skills__aws' },
        { name: 'Docker', level: '70%', barClass: 'skills__js' },
      ],
    },
    {
      id: 'frontend',
      title: 'SKILLS.CATEGORIES.FRONTEND.TITLE',
      subtitle: 'SKILLS.CATEGORIES.FRONTEND.SUBTITLE',
      icon: 'braces',
      skills: [
        { name: 'HTML', level: '90%', barClass: 'skills__html' },
        { name: 'CSS', level: '75%', barClass: 'skills__css' },
        { name: 'JavaScript', level: '90%', barClass: 'skills__python' },
        { name: 'Vue', level: '70%', barClass: 'skills__vue' },
        { name: 'Angular', level: '90%', barClass: 'skills__vue' },
        { name: 'Git & Github', level: '90%', barClass: 'skills__git' },
      ],
    },
    {
      id: 'mobile',
      title: 'SKILLS.CATEGORIES.MOBILE.TITLE',
      subtitle: 'SKILLS.CATEGORIES.MOBILE.SUBTITLE',
      icon: 'smartphone',
      skills: [
        { name: 'Flutter', level: '80%', barClass: 'skills__flutter' },
        { name: 'Kotlin', level: '70%', barClass: 'skills__kotlin' },
        {
          name: 'Jetpack Compose',
          level: '65%',
          barClass: 'skills__jetpackcompose',
        },
        {
          name: 'Firebase Crashlytics',
          level: '70%',
          barClass: 'skills__firebaseCrashlytics',
        },
      ],
    },
  ];

  education: QualificationItem[] = [
    {
      title: 'QUALIFICATION.EDUCATION.UNIVERSITY.TITLE',
      subtitle: 'QUALIFICATION.EDUCATION.UNIVERSITY.SUBTITLE',
      calendar: 'QUALIFICATION.EDUCATION.UNIVERSITY.CALENDAR',
      start: 2025,
      end: 2027,
    },
    {
      title: 'QUALIFICATION.EDUCATION.BACHELOR.TITLE',
      subtitle: 'QUALIFICATION.EDUCATION.BACHELOR.SUBTITLE',
      calendar: 'QUALIFICATION.EDUCATION.BACHELOR.CALENDAR',
      start: 2018,
      end: 2020,
    },
    {
      title: 'QUALIFICATION.EDUCATION.BACKEND.TITLE',
      subtitle: 'QUALIFICATION.EDUCATION.BACKEND.SUBTITLE',
      calendar: 'QUALIFICATION.EDUCATION.BACKEND.CALENDAR',
      start: 2021,
      end: 2023,
    },
    {
      title: 'QUALIFICATION.EDUCATION.FULLSTACK.TITLE',
      subtitle: 'QUALIFICATION.EDUCATION.FULLSTACK.SUBTITLE',
      calendar: 'QUALIFICATION.EDUCATION.FULLSTACK.CALENDAR',
      start: 2022,
      end: 2023,
    },
    {
      title: 'QUALIFICATION.EDUCATION.SOFTWARE.TITLE',
      subtitle: 'QUALIFICATION.EDUCATION.SOFTWARE.SUBTITLE',
      calendar: 'QUALIFICATION.EDUCATION.SOFTWARE.CALENDAR',
      start: 2023,
      end: 2024,
    },
  ];

  work: QualificationItem[] = [
    {
      title: 'QUALIFICATION.WORK.BIZAGI.TITLE',
      subtitle: 'QUALIFICATION.WORK.BIZAGI.SUBTITLE',
      calendar: 'QUALIFICATION.WORK.BIZAGI.CALENDAR',
      start: 2026,
      end: null,
    },
    {
      title: 'QUALIFICATION.WORK.SOFTWARE.TITLE',
      subtitle: 'QUALIFICATION.WORK.SOFTWARE.SUBTITLE',
      calendar: 'QUALIFICATION.WORK.SOFTWARE.CALENDAR',
      start: 2023,
      end: 2026,
    },
    {
      title: 'QUALIFICATION.WORK.FULLSTACK.TITLE',
      subtitle: 'QUALIFICATION.WORK.FULLSTACK.SUBTITLE',
      calendar: 'QUALIFICATION.WORK.FULLSTACK.CALENDAR',
      start: 2022,
      end: 2023,
    },
    {
      title: 'QUALIFICATION.WORK.LOGISTICS.TITLE',
      subtitle: 'QUALIFICATION.WORK.LOGISTICS.SUBTITLE',
      calendar: 'QUALIFICATION.WORK.LOGISTICS.CALENDAR',
      start: 2021,
      end: 2022,
    },
    {
      title: 'QUALIFICATION.WORK.ADMIN.TITLE',
      subtitle: 'QUALIFICATION.WORK.ADMIN.SUBTITLE',
      calendar: 'QUALIFICATION.WORK.ADMIN.CALENDAR',
      start: 2019,
      end: 2021,
    },
  ];

  services: ServiceCard[] = [
    {
      icon: 'code',
      title: 'SERVICES.FRONTEND.TITLE',
      bullets: [
        'SERVICES.FRONTEND.BULLETS.0',
        'SERVICES.FRONTEND.BULLETS.1',
        'SERVICES.FRONTEND.BULLETS.2',
        'SERVICES.FRONTEND.BULLETS.3',
      ],
    },
    {
      icon: 'server',
      title: 'SERVICES.BACKEND.TITLE',
      bullets: [
        'SERVICES.BACKEND.BULLETS.0',
        'SERVICES.BACKEND.BULLETS.1',
        'SERVICES.BACKEND.BULLETS.2',
        'SERVICES.BACKEND.BULLETS.3',
      ],
    },
    {
      icon: 'smartphone',
      title: 'SERVICES.MOBILE.TITLE',
      bullets: [
        'SERVICES.MOBILE.BULLETS.0',
        'SERVICES.MOBILE.BULLETS.1',
        'SERVICES.MOBILE.BULLETS.2',
      ],
    },
  ];

  testimonials: Testimonial[] = [
    {
      name: 'María González',
      role: 'TESTIMONIALS.MESSAGES.0.ROLE',
      message: 'TESTIMONIALS.MESSAGES.0.TEXT',
    },
    {
      name: 'Carlos Díaz',
      role: 'TESTIMONIALS.MESSAGES.1.ROLE',
      message: 'TESTIMONIALS.MESSAGES.1.TEXT',
    },
    {
      name: 'Ana Ruiz',
      role: 'TESTIMONIALS.MESSAGES.2.ROLE',
      message: 'TESTIMONIALS.MESSAGES.2.TEXT',
    },
  ];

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
