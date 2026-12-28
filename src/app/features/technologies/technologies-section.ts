import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TECH_CATEGORIES, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-technologies-section',
  standalone: true,
  imports: [ScrollReveal],
  templateUrl: './technologies-section.html',
  styleUrl: './technologies-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologiesSection {
  readonly lang = inject(LanguageService);
  readonly copy = UI_COPY.technologies;
  readonly categories = TECH_CATEGORIES;
}
