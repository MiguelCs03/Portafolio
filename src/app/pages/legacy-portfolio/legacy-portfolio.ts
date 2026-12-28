import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Contact } from '../../components/contact/contact';
import { Experience } from '../../components/experience/experience';
import { Footer } from '../../components/footer/footer';
import { Header } from '../../components/header/header';
import { LaptopScroll } from '../../components/laptop-scroll/laptop-scroll';
import { NeuralBg } from '../../components/neural-bg/neural-bg';
import { Projects } from '../../components/projects/projects';
import { TechStack } from '../../components/tech-stack/tech-stack';
import { Terminal } from '../../components/terminal/terminal';

/**
 * Versión anterior del portafolio conservada temporalmente en /legacy
 * para comparar el rediseño contra la estética original.
 */
@Component({
  selector: 'app-legacy-portfolio',
  standalone: true,
  imports: [
    NeuralBg,
    Header,
    LaptopScroll,
    Terminal,
    TechStack,
    Experience,
    Projects,
    Contact,
    Footer,
  ],
  template: `
    <app-header></app-header>
    <main class="relative bg-[#111318] text-[#e2e2e8]">
      <div class="fixed inset-0 pointer-events-none neural-bg -z-10"></div>
      <app-neural-bg></app-neural-bg>
      <app-laptop-scroll></app-laptop-scroll>
      <app-terminal></app-terminal>
      <app-tech-stack></app-tech-stack>
      <app-experience></app-experience>
      <app-projects></app-projects>
      <app-contact></app-contact>
      <app-footer></app-footer>
    </main>
  `,
})
export class LegacyPortfolio implements OnInit {
  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    document.documentElement.classList.add('dark');
    this.cdr.markForCheck();
  }
}
