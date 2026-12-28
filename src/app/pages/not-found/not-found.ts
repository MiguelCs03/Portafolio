import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI_COPY } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language';
import { ThemeService } from '../../services/theme.service';
import { BrandMark } from '../../shared/brand-mark/brand-mark';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, BrandMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="not-found-shell">
      <div class="not-found-card">
        <app-brand-mark [size]="42" />
        <p class="mc-eyebrow nf-eyebrow">{{ lang.pick(copy.eyebrow) }}</p>
        <h1 class="nf-title">{{ lang.pick(copy.title) }}</h1>
        <p class="nf-desc">{{ lang.pick(copy.description) }}</p>
        <a routerLink="/" class="mc-btn mc-btn--primary">
          {{ lang.pick(copy.cta) }}
        </a>
      </div>
    </main>
  `,
  styles: `
    :host {
      display: block;
    }
    .not-found-shell {
      min-height: 100svh;
      display: grid;
      place-items: center;
      padding: 2rem;
      background-color: var(--mc-bg);
      color: var(--mc-ink);
    }
    .not-found-card {
      max-width: 480px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.9rem;
    }
    .nf-eyebrow {
      margin: 0.5rem 0 0;
    }
    .nf-title {
      margin: 0;
      font-family: var(--mc-font-display);
      font-size: clamp(2rem, 4vw, 2.75rem);
      font-weight: 400;
      line-height: 1.1;
      color: var(--mc-ink);
    }
    .nf-desc {
      margin: 0 0 0.5rem;
      font-size: 0.96rem;
      line-height: 1.65;
      color: var(--mc-ink-muted);
    }
  `,
})
export class NotFound implements OnInit {
  readonly lang = inject(LanguageService);
  private readonly themeService = inject(ThemeService);
  readonly copy = UI_COPY.notFound;

  ngOnInit(): void {
    this.themeService.applyCurrentTheme();
  }
}
