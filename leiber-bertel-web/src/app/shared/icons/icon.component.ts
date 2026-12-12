import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ICONS, IconName } from './icons';

/**
 * Inline SVG icon. Decorative by default (`aria-hidden`), so the control that
 * holds it must carry the accessible name. Pass `label` only when the icon is
 * the sole content that conveys meaning and nothing else names it.
 */
@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon',
    '[attr.aria-hidden]': 'label ? null : "true"',
    '[attr.role]': 'label ? "img" : null',
    '[attr.aria-label]': 'label || null',
  },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      <path [attr.d]="path" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      inline-size: 1.25em;
      block-size: 1.25em;
      vertical-align: middle;
    }
    svg {
      inline-size: 100%;
      block-size: 100%;
    }
  `,
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() label?: string;

  protected get path(): string {
    return ICONS[this.name];
  }
}
