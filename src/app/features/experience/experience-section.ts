import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EXPERIENCES, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [ScrollReveal],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  readonly lang = inject(LanguageService);
  readonly copy = UI_COPY.experience;
  readonly experiences = EXPERIENCES;
}
