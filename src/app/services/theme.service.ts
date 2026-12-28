import { Injectable, effect, signal } from '@angular/core';
import { ThemeMode } from '../models/portfolio.models';
import { AnalyticsService } from './analytics';

const THEME_STORAGE_KEY = 'portfolio:theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<ThemeMode>(this.resolveInitialTheme());

  constructor(private readonly analytics: AnalyticsService) {
    effect(() => {
      this.applyTheme(this.theme());
    });
  }

  toggle(): void {
    const next: ThemeMode = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    this.persist(next);
    this.analytics.track('theme_toggle', next);
  }

  setTheme(mode: ThemeMode): void {
    this.theme.set(mode);
    this.persist(mode);
  }

  applyCurrentTheme(): void {
    this.applyTheme(this.theme());
  }

  private resolveInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'light';

    const stored =
      localStorage.getItem(THEME_STORAGE_KEY) ?? localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }

    return 'light';
  }

  private persist(mode: ThemeMode): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(THEME_STORAGE_KEY, mode);
    localStorage.setItem('theme', mode);
  }

  private applyTheme(mode: ThemeMode): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    root.dataset['theme'] = mode;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.content = mode === 'dark' ? '#12151A' : '#FAFAF8';
    }
  }
}
