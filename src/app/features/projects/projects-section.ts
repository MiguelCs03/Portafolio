import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { PROJECTS, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { ProjectCaseStudy, ProjectCategory } from '../../models/portfolio.models';
import { AnalyticsService } from '../../services/analytics';
import { LanguageService } from '../../services/language';
import { ProjectDetailModal } from './project-detail-modal';
import { ProjectVisual } from './project-visual';

type ProjectFilter = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [ScrollReveal, ProjectVisual, ProjectDetailModal],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly copy = UI_COPY.projects;
  readonly filterOptions: ProjectFilter[] = ['all', 'production', 'mobile', 'ai-academic'];
  readonly activeFilter = signal<ProjectFilter>('all');
  readonly selectedProject = signal<ProjectCaseStudy | null>(null);

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  });

  readonly featuredProjects = computed(() =>
    this.filteredProjects().filter((project) => project.featured),
  );

  readonly secondaryProjects = computed(() =>
    this.filteredProjects().filter((project) => !project.featured),
  );

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  openProject(project: ProjectCaseStudy): void {
    this.selectedProject.set(project);
    this.analytics.track('project_view', project.title);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }
}
