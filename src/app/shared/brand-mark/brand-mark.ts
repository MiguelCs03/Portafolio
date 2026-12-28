import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" rx="8" class="mark-bg" stroke-width="1.25" />
      <path
        d="M8.5 27.5V12.5L14.2 21L20 12.5V27.5"
        class="mark-m"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M32 16.2C31 14.3 29.4 13.1 27.5 13.1C24.8 13.1 23 15.8 23 20C23 24.2 24.8 26.9 27.5 26.9C29.4 26.9 31 25.7 32 23.8"
        class="mark-c"
        stroke-width="2.2"
        stroke-linecap="round"
      />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }
    .mark-bg {
      fill: var(--mc-navy);
      stroke: var(--mc-border-strong);
      transition: fill 0.2s ease, stroke 0.2s ease;
    }
    .mark-m {
      stroke: var(--mc-on-navy);
    }
    .mark-c {
      stroke: var(--mc-accent);
    }
  `,
})
export class BrandMark {
  readonly size = input<number>(34);
}
