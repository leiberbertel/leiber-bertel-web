import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { YearMonth } from '../../content/content.model';

/**
 * A `YearMonth` as a `<time>`, e.g. "nov. 2026". Month abbreviations come
 * from `DATES.MONTHS.<MM>` in the i18n files, so every language and the
 * prerendered HTML show the same text.
 */
@Component({
  selector: 'app-month-year',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<time [attr.datetime]="value()">{{ monthKey() | translate }} {{ year() }}</time>`,
})
export class MonthYearComponent {
  readonly value = input.required<YearMonth>();

  protected readonly year = computed(() => this.value().split('-')[0]);
  protected readonly monthKey = computed(() => `DATES.MONTHS.${this.value().split('-')[1]}`);
}
