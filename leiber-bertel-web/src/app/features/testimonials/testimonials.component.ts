import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';

export interface Testimonial {
  name: string;
  role: string;
  message: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <section class="services section" id="testimonials">
      <h2 class="section__title">{{ 'TESTIMONIALS.TITLE' | translate }}</h2>
      <span class="section__subtitle">{{ 'TESTIMONIALS.SUBTITLE' | translate }}</span>
      <div class="services__container container grid">
        @for (testimonial of testimonials; track testimonial) {
          <div class="services__content">
            <div>
              <app-icon class="services__icon" name="message-square" />
              <h3 class="services__title">{{ testimonial.name }}</h3>
              <span class="qualification__subtitle">{{ testimonial.role | translate }}</span>
            </div>
            <p class="portfolio__description">
              “{{ testimonial.message | translate }}”
            </p>
          </div>
        }
      </div>
    </section>
    `,
})
export class TestimonialsComponent {
  @Input({ required: true }) testimonials: Testimonial[] = [];
}
