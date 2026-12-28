import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  inject,
  input,
  output,
} from '@angular/core';
import { UI_COPY } from '../../data/portfolio.data';
import { ProjectCaseStudy } from '../../models/portfolio.models';
import { LanguageService } from '../../services/language';
import { ProjectVisual } from './project-visual';

@Component({
  selector: 'app-project-detail-modal',
  standalone: true,
  imports: [ProjectVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'modal-title-' + project().id"
      (click)="onBackdropClick($event)"
    >
      <div class="modal-panel animate-scale-up">
        <div class="modal-header">
          <div>
            <p class="modal-eyebrow">
              <span>{{ project().index }}</span>
              <span>·</span>
              <span>{{ lang.pick(project().categoryLabel) }}</span>
              <span>·</span>
              <span>{{ project().year }}</span>
            </p>
            <h3 [id]="'modal-title-' + project().id" class="modal-title">
              {{ project().title }}
            </h3>
            <p class="modal-subtitle">{{ lang.pick(project().subtitle) }}</p>
          </div>

          <button
            type="button"
            class="close-btn"
            (click)="closed.emit()"
            [attr.aria-label]="lang.pick(copy.close)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <div class="modal-visual-wrap">
            <app-project-visual [kind]="project().visualKind" />
            <p class="visual-caption">{{ lang.pick(project().visualCaption) }}</p>
          </div>

          <div class="case-grid">
            <div class="case-block">
              <h4>{{ lang.pick(copy.context) }}</h4>
              <p>{{ lang.pick(project().context) }}</p>
            </div>
            <div class="case-block">
              <h4>{{ lang.pick(copy.problem) }}</h4>
              <p>{{ lang.pick(project().problem) }}</p>
            </div>
            <div class="case-block">
              <h4>{{ lang.pick(copy.responsibility) }}</h4>
              <p>{{ lang.pick(project().responsibility) }}</p>
            </div>
            <div class="case-block">
              <h4>{{ lang.pick(copy.solution) }}</h4>
              <p>{{ lang.pick(project().solution) }}</p>
            </div>
          </div>

          <div class="case-full">
            <h4>{{ lang.pick(copy.decisions) }}</h4>
            <ul class="decisions-list">
              @for (decision of project().technicalDecisions; track $index) {
                <li>{{ lang.pick(decision) }}</li>
              }
            </ul>
          </div>

          <div class="case-impact">
            <h4>{{ lang.pick(copy.impact) }}</h4>
            <p>{{ lang.pick(project().impact) }}</p>
          </div>

          <div class="case-meta-footer">
            <div>
              <h4>{{ lang.pick(copy.stack) }}</h4>
              <p class="modal-stack">
                @for (tech of project().technologies; track tech; let last = $last) {
                  <span>{{ tech }}</span>@if (!last) {<span class="dot" aria-hidden="true">·</span>}
                }
              </p>
            </div>

            @if (project().links.length > 0) {
              <div>
                <h4>{{ lang.pick(copy.links) }}</h4>
                <div class="modal-links">
                  @for (link of project().links; track link.url) {
                    <a
                      class="mc-btn"
                      [class.mc-btn--primary]="$index === 0"
                      [class.mc-btn--secondary]="$index > 0"
                      [href]="link.url"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{{ lang.pick(link.label) }}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  }
                </div>
              </div>
            } @else if (project().isPrivate && project().privateNote) {
              <p class="private-note">
                <strong>{{ lang.pick(copy.privateBadge) }}:</strong>
                {{ lang.pick(project().privateNote!) }}
              </p>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background-color: rgba(15, 20, 28, 0.62);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(0.75rem, 3vw, 2rem);
      overflow-y: auto;
    }
    .modal-panel {
      width: 100%;
      max-width: 860px;
      max-height: 90svh;
      overflow-y: auto;
      background-color: var(--mc-bg);
      color: var(--mc-ink);
      border: 1px solid var(--mc-border-strong);
      border-radius: var(--mc-radius-lg);
      box-shadow: var(--mc-shadow-lg);
    }
    .modal-header {
      position: sticky;
      top: 0;
      z-index: 5;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding: 1.5rem clamp(1.25rem, 3vw, 2rem);
      background-color: var(--mc-bg);
      border-bottom: 1px solid var(--mc-border);
    }
    .modal-eyebrow {
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      font-family: var(--mc-font-mono);
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--mc-accent);
    }
    .modal-title {
      margin: 0.35rem 0 0;
      font-family: var(--mc-font-display);
      font-size: clamp(1.75rem, 3vw, 2.35rem);
      font-weight: 400;
      line-height: 1.1;
      color: var(--mc-ink);
    }
    .modal-subtitle {
      margin: 0.4rem 0 0;
      font-size: 0.94rem;
      color: var(--mc-ink-muted);
    }
    .close-btn {
      flex-shrink: 0;
      width: 38px;
      height: 38px;
      border-radius: var(--mc-radius-sm);
      border: 1px solid var(--mc-border);
      background-color: var(--mc-surface);
      color: var(--mc-ink-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .close-btn:hover {
      border-color: var(--mc-ink);
      color: var(--mc-ink);
    }
    .modal-body {
      padding: 1.5rem clamp(1.25rem, 3vw, 2rem) 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }
    .visual-caption {
      margin: 0.55rem 0 0;
      font-family: var(--mc-font-mono);
      font-size: 0.7rem;
      color: var(--mc-ink-subtle);
    }
    .case-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.35rem 2rem;
    }
    .case-block h4,
    .case-full h4,
    .case-impact h4,
    .case-meta-footer h4 {
      margin: 0 0 0.45rem;
      font-family: var(--mc-font-mono);
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--mc-accent);
    }
    .case-block p,
    .case-impact p {
      margin: 0;
      font-size: 0.92rem;
      line-height: 1.68;
      color: var(--mc-ink-muted);
    }
    .decisions-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }
    .decisions-list li {
      position: relative;
      padding-left: 1rem;
      font-size: 0.92rem;
      line-height: 1.65;
      color: var(--mc-ink-muted);
    }
    .decisions-list li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.68em;
      width: 5px;
      height: 1.5px;
      background-color: var(--mc-accent);
    }
    .case-impact {
      padding: 1rem 1.2rem;
      border-left: 2px solid var(--mc-accent);
      background-color: var(--mc-accent-soft);
      border-radius: 0 var(--mc-radius-sm) var(--mc-radius-sm) 0;
    }
    .case-impact p {
      color: var(--mc-ink);
    }
    .case-meta-footer {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--mc-border);
    }
    .modal-stack {
      margin: 0;
      font-family: var(--mc-font-mono);
      font-size: 0.76rem;
      color: var(--mc-ink-muted);
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .dot {
      opacity: 0.4;
    }
    .modal-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
    }
    .private-note {
      margin: 0;
      font-size: 0.86rem;
      line-height: 1.6;
      color: var(--mc-ink-muted);
    }
    @media (max-width: 680px) {
      .case-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProjectDetailModal implements OnInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly copy = UI_COPY.projects.modal;

  readonly project = input.required<ProjectCaseStudy>();
  readonly closed = output<void>();

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
