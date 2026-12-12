import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  HostListener,
  inject,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { I18nService } from './core/services/i18n.service';
import { ThemeService } from './core/services/theme.service';
import { AppShellComponent } from './layout/app-shell.component';
import { IconComponent } from './shared/icons/icon.component';
import { ContactComponent } from './features/contact/contact.component';
import {
  FooterComponent,
  FooterLink,
  FooterSocial,
} from './features/footer/footer.component';
import { CONTENT_ES } from './content/content.es';
import { ExperienceComponent } from './features/experience/experience.component';
import { HeroComponent } from './features/hero/hero.component';
import { NavComponent, NavLink } from './features/nav/nav.component';
import {
  PortfolioComponent,
  PortfolioProject,
} from './features/portfolio/portfolio.component';
import { StackComponent } from './features/stack/stack.component';
import { TeachingComponent } from './features/teaching/teaching.component';
import {
  TestimonialsComponent,
  Testimonial,
} from './features/testimonials/testimonials.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AppShellComponent,
    RouterOutlet,
    NavComponent,
    HeroComponent,
    TranslatePipe,
    ExperienceComponent,
    StackComponent,
    TeachingComponent,
    TestimonialsComponent,
    PortfolioComponent,
    ContactComponent,
    FooterComponent,
    IconComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly theme = inject(ThemeService);
  activeSection = 'home';
  showHeaderShadow = false;
  showScrollUp = false;
  language = '';

  languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'pt', label: 'Português' },
    { code: 'fr', label: 'Français' },
  ];

  /** Typed content (spec ADR-4). Phase 4 picks it per language route. */
  readonly content = CONTENT_ES;

  navLinks: NavLink[] = [
    { id: 'home', href: '#home', label: 'NAV.HOME', icon: 'home' },
    {
      id: 'portfolio',
      href: '#portfolio',
      label: 'NAV.PORTFOLIO',
      icon: 'image',
    },
    {
      id: 'experience',
      href: '#experience',
      label: 'NAV.EXPERIENCE',
      icon: 'briefcase',
    },
    { id: 'stack', href: '#stack', label: 'NAV.STACK', icon: 'code' },
    {
      id: 'contact',
      href: '#contact',
      label: 'NAV.CONTACT',
      icon: 'send',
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

  footerLinks: FooterLink[] = [
    { label: 'NAV.EXPERIENCE', href: '#experience' },
    { label: 'NAV.PORTFOLIO', href: '#portfolio' },
    { label: 'NAV.CONTACT', href: '#contact' },
  ];

  footerSocials: FooterSocial[] = [
    {
      href: 'https://twitter.com/BertelLeiber',
      icon: 'twitter',
      label: 'Twitter',
    },
    {
      href: 'https://www.linkedin.com/in/leiber-bertel/',
      icon: 'linkedin',
      label: 'LinkedIn',
    },
  ];

  constructor(private i18n: I18nService) {
    this.language = this.i18n.currentLang || 'es';
  }

  @HostListener('window:scroll')
  onScroll() {
    const scrollY = window.scrollY;
    this.showHeaderShadow = scrollY >= 80;
    this.showScrollUp = scrollY >= 560;

    document.querySelectorAll<HTMLElement>('section[id]').forEach((sec) => {
      const top = sec.offsetTop - 50;
      const height = sec.offsetHeight;
      if (scrollY > top && scrollY <= top + height) {
        this.activeSection = sec.id;
      }
    });
  }

  setLanguage(lang: string) {
    this.i18n.use(lang);
    this.language = this.i18n.currentLang || 'es';
  }
}
