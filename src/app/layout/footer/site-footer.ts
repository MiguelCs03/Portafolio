import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE_METADATA, UI_COPY } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language';
import { BrandMark } from '../../shared/brand-mark/brand-mark';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [BrandMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer">
      <div class="mc-container footer-inner">
        <div class="footer-brand">
          <app-brand-mark [size]="28" />
          <div>
            <p class="footer-name">{{ profile.brandName }}</p>
            <p class="footer-meta">
              © {{ currentYear }} {{ profile.fullName }} · {{ lang.pick(copy.footer.builtWith) }}
            </p>
          </div>
        </div>

        <div class="footer-links">
          <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a [href]="'mailto:' + profile.email">Email</a>
          <a href="#hero" class="footer-top">{{ lang.pick(copy.footer.backToTop) }} ↑</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .site-footer {
      border-top: 1px solid var(--mc-border);
      background-color: var(--mc-bg-subtle);
      padding-block: 2.25rem;
    }
    .footer-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.25rem 2rem;
    }
    .footer-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .footer-name {
      margin: 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--mc-ink);
    }
    .footer-meta {
      margin: 0.2rem 0 0;
      font-size: 0.78rem;
      color: var(--mc-ink-subtle);
    }
    .footer-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.25rem;
      font-size: 0.84rem;
    }
    .footer-links a {
      color: var(--mc-ink-muted);
      text-decoration: none;
      transition: color 0.18s ease;
    }
    .footer-links a:hover {
      color: var(--mc-accent);
    }
    .footer-top {
      font-family: var(--mc-font-mono);
      font-size: 0.75rem;
    }
  `,
})
export class SiteFooter {
  readonly lang = inject(LanguageService);
  readonly profile = PROFILE_METADATA;
  readonly copy = UI_COPY;
  readonly currentYear = new Date().getFullYear();
}
