import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EDUCATION_ITEMS, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-education-section',
  standalone: true,
  imports: [ScrollReveal],
  templateUrl: './education-section.html',
  styleUrl: './education-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationSection {
  readonly lang = inject(LanguageService);
  readonly copy = UI_COPY.education;
  readonly items = EDUCATION_ITEMS;
}
