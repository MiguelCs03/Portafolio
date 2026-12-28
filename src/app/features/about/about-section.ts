import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FOCUS_AREAS, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [ScrollReveal],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection {
  readonly lang = inject(LanguageService);
  readonly copy = UI_COPY.about;
  readonly areas = FOCUS_AREAS;
}
