import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metric } from '../../content/content.model';

/**
 * The vitrina stage (DESIGN.md §9): a phone drawn only with CSS, with the metric pinned
 * to its loading rows. The phone is decorative and hidden from assistive tech; the metric
 * is real text. Only the featured case uses it, once per page.
 */
@Component({
  selector: 'app-phone-stage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rig">
      <div class="phone" aria-hidden="true">
        <div class="screen">
          <div class="notch"></div>
          <div class="appbar">
            <div class="row"><span class="dot"></span><span class="bar"></span></div>
            <div class="search"></div>
          </div>
          <div class="list">
            <div class="item">
              <span class="ico"></span>
              <span class="lines"><span class="l1"></span><span class="l2"></span></span>
            </div>
            <div class="item">
              <span class="ico"></span>
              <span class="lines"><span class="l1 l1--short"></span><span class="l2"></span></span>
            </div>
            <div class="item">
              <span class="ico"></span>
              <span class="lines"><span class="l1 l1--mid"></span><span class="l2 l2--short"></span></span>
            </div>
            <div class="sk"></div>
            <div class="sk"></div>
          </div>
          <div class="pager"><i></i><i></i><i></i></div>
        </div>
      </div>
      <p class="tag">
        <strong>{{ metric().value }}</strong>
        {{ metric().label }}
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
      container: vitrina / inline-size;
      overflow: hidden;
      padding-block: clamp(1.75rem, 1rem + 3vw, 3.5rem);
      border-radius: var(--radius-inner);
      background: var(--surface);
    }
    .rig {
      --phone-w: clamp(140px, 48cqw, 200px);
      --phone-x: 0px;
      --lead: 2rem;
      position: relative;
      isolation: isolate;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    /* Decorative rings centered on the phone. */
    .rig::before,
    .rig::after {
      content: '';
      position: absolute;
      z-index: 0;
      top: 50%;
      left: calc(var(--phone-x) + var(--phone-w) / 2);
      width: calc(var(--phone-w) * 1.7);
      aspect-ratio: 1;
      border: 1px solid var(--hairline);
      border-radius: 50%;
      transform: translate(-50%, -50%);
    }
    .rig::after {
      width: calc(var(--phone-w) * 2.7);
    }

    .phone {
      position: relative;
      z-index: 1;
      width: var(--phone-w);
      aspect-ratio: 9 / 19;
      padding: 0.8em;
      border-radius: 3.2em;
      background: var(--bezel);
      box-shadow: var(--shadow-device);
      font-size: calc(var(--phone-w) / 20);
    }
    .screen {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      border-radius: 2.4em;
      background: var(--screen);
    }
    .notch {
      flex: none;
      width: 34%;
      height: 1.2em;
      margin: 0.5em auto 0;
      border-radius: var(--radius-pill);
      background: var(--bezel);
    }
    .appbar {
      flex: none;
      display: grid;
      gap: 0.9em;
      margin-top: 0.7em;
      padding: 1em 1em 1.4em;
      background: var(--app-green);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 0.7em;
    }
    .dot {
      flex: none;
      width: 1.9em;
      height: 1.9em;
      border-radius: 50%;
      background: var(--app-orange);
    }
    .bar {
      width: 55%;
      height: 0.7em;
      border-radius: 0.35em;
      background: rgb(255 255 255 / 0.85);
    }
    .search {
      height: 2.1em;
      border-radius: var(--radius-pill);
      background: rgb(255 255 255 / 0.95);
    }
    .list {
      flex: 1;
      display: grid;
      align-content: start;
      gap: 0.7em;
      padding: 0.9em;
    }
    .item {
      display: flex;
      align-items: center;
      gap: 0.7em;
      padding: 0.7em;
      border-radius: 0.9em;
      background: var(--screen-item);
    }
    .ico {
      flex: none;
      width: 2.2em;
      height: 2.2em;
      border-radius: 0.7em;
      background: var(--app-green);
    }
    .item:nth-child(2) .ico {
      background: var(--app-orange);
    }
    .lines {
      flex: 1;
      display: grid;
      gap: 0.45em;
    }
    .l1 {
      width: 80%;
      height: 0.6em;
      border-radius: 0.3em;
      background: var(--text);
      opacity: 0.7;
    }
    .l1--short {
      width: 65%;
    }
    .l1--mid {
      width: 72%;
    }
    .l2 {
      width: 55%;
      height: 0.5em;
      border-radius: 0.25em;
      background: var(--text-muted);
      opacity: 0.55;
    }
    .l2--short {
      width: 40%;
    }
    .sk {
      position: relative;
      overflow: hidden;
      height: 3.6em;
      border-radius: 0.9em;
      background: var(--skeleton);
    }
    /* Shimmers three times, then stops; with motion off it never shows. */
    .sk::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent 0%, var(--skeleton-hi) 50%, transparent 100%);
      transform: translateX(-100%);
      animation: shimmer var(--dur-shimmer) var(--ease) 400ms 3;
    }
    @keyframes shimmer {
      to {
        transform: translateX(100%);
      }
    }
    .pager {
      flex: none;
      display: flex;
      justify-content: center;
      gap: 0.45em;
      padding: 0.7em 0 1.2em;
    }
    .pager i {
      width: 0.5em;
      height: 0.5em;
      border-radius: 50%;
      background: var(--skeleton);
    }
    .pager i:first-child {
      width: 1.4em;
      border-radius: 0.25em;
      background: var(--app-green);
    }

    /* The metric, pinned to the loading rows with a leader line. */
    .tag {
      position: relative;
      z-index: var(--z-tag);
      width: min(17rem, calc(100% - 2rem));
      margin: calc(var(--phone-w) * -0.4) 0 0;
      padding: var(--space-3) var(--space-4);
      border: 2px solid var(--text);
      border-radius: var(--radius-m);
      background: var(--accent);
      color: var(--on-accent);
      font-weight: 600;
      font-size: var(--step--1);
      line-height: 1.35;
    }
    .tag strong {
      display: block;
      margin-bottom: var(--space-1);
      white-space: nowrap;
      font-weight: 800;
      font-stretch: 125%;
      font-size: var(--step-2);
      line-height: 1;
      letter-spacing: -0.03em;
    }
    .tag::before {
      content: '';
      position: absolute;
      bottom: 100%;
      left: 50%;
      width: 2px;
      height: calc(var(--phone-w) * 0.3);
      margin-left: -1px;
      background: var(--text);
    }
    .tag::after {
      content: '';
      position: absolute;
      bottom: calc(100% + var(--phone-w) * 0.3 - 5px);
      left: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      border-radius: 50%;
      background: var(--text);
    }

    @container vitrina (min-width: 30rem) {
      .rig {
        --phone-w: clamp(180px, 36cqw, 232px);
        --phone-x: clamp(1.5rem, 9cqw, 5rem);
        --lead: clamp(1.5rem, 5cqw, 3rem);
        align-items: flex-start;
      }
      .phone {
        margin-left: var(--phone-x);
      }
      .tag {
        position: absolute;
        top: 57%;
        left: calc(var(--phone-x) + var(--phone-w) + var(--lead));
        width: min(15rem, calc(100cqw - var(--phone-x) - var(--phone-w) - var(--lead) - 1rem));
        margin: 0;
      }
      .tag::before {
        top: 1.25rem;
        right: 100%;
        bottom: auto;
        left: auto;
        width: calc(var(--lead) + var(--phone-w) * 0.3);
        height: 2px;
        margin: -1px 0 0;
      }
      .tag::after {
        top: calc(1.25rem - 5px);
        right: calc(100% + var(--lead) + var(--phone-w) * 0.3 - 5px);
        bottom: auto;
        left: auto;
        margin: 0;
      }
    }
  `,
})
export class PhoneStageComponent {
  readonly metric = input.required<Metric>();
}
