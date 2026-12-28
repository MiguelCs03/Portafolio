import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PROFILE_METADATA, UI_COPY } from '../../data/portfolio.data';
import { AnalyticsService } from '../../services/analytics';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly profile = PROFILE_METADATA;
  readonly copy = UI_COPY.hero;

  readonly portraitLoaded = signal(false);
  readonly portraitError = signal(false);

  onPortraitLoad(): void {
    this.portraitLoaded.set(true);
    this.portraitError.set(false);
  }

  onPortraitError(): void {
    this.portraitLoaded.set(false);
    this.portraitError.set(true);
  }

  trackCvDownload(): void {
    this.analytics.track('resume_click', 'hero_cv');
  }
}
