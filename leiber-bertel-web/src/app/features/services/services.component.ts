import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../shared/icons/icon.component';
import { IconName } from '../../shared/icons/icons';

export interface ServiceCard {
  icon: IconName;
  title: string;
  bullets: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  template: `
    <section class="services section" id="services">
      <h2 class="section__title">{{ 'SERVICES.TITLE' | translate }}</h2>
      <span class="section__subtitle">{{ 'SERVICES.SUBTITLE' | translate }}</span>
      <div class="services__container container grid">
        @for (service of services; track service; let i = $index) {
          <div class="services__content">
            <div>
              <app-icon class="services__icon" [name]="service.icon" />
              <h3 class="services__title" [innerHTML]="service.title | translate"></h3>
            </div>
            <button type="button" class="button button--flex button--small button--link services__button" (click)="openModal(i)">
              {{ 'SERVICES.VIEW_MORE' | translate }}
              <app-icon class="button__icon" name="arrow-right" />
            </button>
            <div class="services__modal" [class.active-modal]="activeModal === i">
              <div class="services__modal-content">
                <h4 class="services__modal-title" [innerHTML]="service.title | translate"></h4>
                <button
                  type="button"
                  class="services__modal-close"
                  [attr.aria-label]="'SERVICES.CLOSE' | translate"
                  (click)="closeModal()"
                  >
                  <app-icon name="x" />
                </button>
                <ul class="services_modal-services grid">
                  @for (bullet of service.bullets; track bullet) {
                    <li class="services__modal-service">
                      <app-icon class="services__modal-icon" name="circle-check" />
                      <p>
                        {{ bullet | translate }}
                      </p>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
    `,
  styles: `
    /* Behavior only (modal visibility); visual design comes in phase 5. */
    .services__modal:not(.active-modal) {
      display: none;
    }
  `,
})
export class ServicesComponent {
  @Input({ required: true }) services: ServiceCard[] = [];
  activeModal: number | null = null;

  openModal(index: number) {
    this.activeModal = index;
  }

  closeModal() {
    this.activeModal = null;
  }
}
