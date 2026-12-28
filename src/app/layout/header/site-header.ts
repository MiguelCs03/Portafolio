import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { NAV_ITEMS, PROFILE_METADATA, UI_COPY } from '../../data/portfolio.data';
import { AnalyticsService } from '../../services/analytics';
import { LanguageService } from '../../services/language';
import { ThemeService } from '../../services/theme.service';
import { BrandMark } from '../../shared/brand-mark/brand-mark';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [BrandMark],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader implements AfterViewInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly themeService = inject(ThemeService);
  private readonly analytics = inject(AnalyticsService);

  readonly profile = PROFILE_METADATA;
  readonly navItems = NAV_ITEMS;
  readonly copy = UI_COPY;

  readonly isScrolled = signal(false);
  readonly isMobileMenuOpen = signal(false);
  readonly activeSection = signal<string>('hero');

  private sectionObserver: IntersectionObserver | null = null;

  @HostListener('window:scroll')
  onScroll(): void {
    if (typeof window === 'undefined') return;
    this.isScrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMobileMenuOpen()) {
      this.isMobileMenuOpen.set(false);
    }
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.onScroll();

    const ids = this.navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          this.activeSection.set(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => this.sectionObserver?.observe(el));
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }

  toggleLanguage(): void {
    this.lang.toggleLanguage();
    this.analytics.track('language_toggle', this.lang.currentLang());
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  trackCvDownload(): void {
    this.analytics.track('resume_click', 'header_cv');
  }
}
