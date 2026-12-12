import { Component, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { findCase } from '../../content';
import { LINK_LABEL_KEYS, OWN_PROJECT_LABEL_KEY } from '../../content/content.model';
import { I18nService } from '../../core/services/i18n.service';

/**
 * `/{lang}/work/{slug}`: placeholder that renders the case fields as plain text,
 * so the prerendered page has real content. The layout comes in phase 5b.
 */
@Component({
  selector: 'app-case-page',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    @if (study(); as study) {
      <article class="section">
        <p>
          <a [href]="'/' + lang()">{{ 'CASE.BACK' | translate }}</a>
        </p>
        <h1>{{ study.title }}</h1>
        <p>{{ study.company ?? (ownProjectKey | translate) }}</p>

        <h2>{{ 'CASE.CONTEXT' | translate }}</h2>
        <p>{{ study.context }}</p>
        <h2>{{ 'CASE.PROBLEM' | translate }}</h2>
        <p>{{ study.problem }}</p>
        <h2>{{ 'CASE.ROLE' | translate }}</h2>
        <p>{{ study.role }}</p>
        <h2>{{ 'CASE.DECISIONS' | translate }}</h2>
        <ul>
          @for (decision of study.decisions; track decision) {
            <li>{{ decision }}</li>
          }
        </ul>
        <h2>{{ 'CASE.STACK' | translate }}</h2>
        <p>{{ study.stack.join(' · ') }}</p>
        @if (study.result || study.metric) {
          <h2>{{ 'CASE.RESULT' | translate }}</h2>
          @if (study.metric; as metric) {
            <p>{{ metric.value }} {{ metric.label }}</p>
          }
          @if (study.result) {
            <p>{{ study.result }}</p>
          }
        }
        @if (study.links.length) {
          <h2>{{ 'CASE.LINKS' | translate }}</h2>
          <ul>
            @for (link of study.links; track link.url) {
              <li>
                <a [href]="link.url" target="_blank" rel="noopener">{{
                  link.label ?? (linkLabels[link.kind] | translate)
                }}</a>
              </li>
            }
          </ul>
        }
        @if (study.confidentialityNote) {
          <p>{{ study.confidentialityNote }}</p>
        }
      </article>
    }
  `,
})
export class CasePage {
  readonly slug = input.required<string>();
  readonly lang = inject(I18nService).lang;
  readonly study = computed(() => findCase(this.lang(), this.slug()));
  readonly linkLabels = LINK_LABEL_KEYS;
  readonly ownProjectKey = OWN_PROJECT_LABEL_KEY;
}
