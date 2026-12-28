import { ChangeDetectionStrategy, Component, OnInit, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AboutSection } from '../../features/about/about-section';
import { ContactSection } from '../../features/contact/contact-section';
import { EducationSection } from '../../features/education/education-section';
import { ExperienceSection } from '../../features/experience/experience-section';
import { HeroSection } from '../../features/home/hero-section';
import { ProjectsSection } from '../../features/projects/projects-section';
import { TechnologiesSection } from '../../features/technologies/technologies-section';
import { SiteFooter } from '../../layout/footer/site-footer';
import { SiteHeader } from '../../layout/header/site-header';
import { AnalyticsService } from '../../services/analytics';
import { LanguageService } from '../../services/language';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    SiteHeader,
    HeroSection,
    AboutSection,
    ExperienceSection,
    ProjectsSection,
    TechnologiesSection,
    EducationSection,
    ContactSection,
    SiteFooter,
  ],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portfolio implements OnInit {
  private readonly analytics = inject(AnalyticsService);
  private readonly themeService = inject(ThemeService);
  private readonly lang = inject(LanguageService);
  private readonly title = inject(Title);

  constructor() {
    effect(() => {
      const current = this.lang.currentLang();
      this.title.setTitle(
        current === 'es'
          ? 'Miguel Cesary | Full Stack Developer — Backend, Microservicios & Cloud'
          : 'Miguel Cesary | Full Stack Developer — Backend, Microservices & Cloud',
      );
    });
  }

  ngOnInit(): void {
    this.themeService.applyCurrentTheme();
    this.analytics.init();
  }
}
