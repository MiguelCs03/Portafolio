import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE_METADATA, UI_COPY } from '../../data/portfolio.data';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { AnalyticsService } from '../../services/analytics';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [FormsModule, ScrollReveal],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly profile = PROFILE_METADATA;
  readonly copy = UI_COPY.contact;

  name = '';
  email = '';
  message = '';

  readonly copiedEmail = signal(false);
  readonly isSubmitting = signal(false);
  readonly submitted = signal(false);
  readonly validationError = signal<string | null>(null);
  readonly submitError = signal<string | null>(null);

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(this.profile.email);
    }
    this.analytics.track('outbound_click', 'copiar_email');
    this.copiedEmail.set(true);
    setTimeout(() => this.copiedEmail.set(false), 2400);
  }

  trackCvDownload(): void {
    this.analytics.track('resume_click', 'contact_cv');
  }

  getMailtoLink(): string {
    const subject = encodeURIComponent(
      `Contacto desde miguelcesary.dev — ${this.name.trim() || 'Consulta'}`,
    );
    const body = encodeURIComponent(
      `Nombre: ${this.name.trim()}\nCorreo: ${this.email.trim()}\n\nMensaje:\n${this.message.trim()}`,
    );
    return `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
  }

  async onSubmit(): Promise<void> {
    this.validationError.set(null);
    this.submitError.set(null);

    const trimmedName = this.name.trim();
    const trimmedEmail = this.email.trim();
    const trimmedMsg = this.message.trim();

    if (!trimmedName) {
      this.validationError.set(this.lang.pick(this.copy.validationName));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      this.validationError.set(this.lang.pick(this.copy.validationEmail));
      return;
    }

    if (trimmedMsg.length < 10) {
      this.validationError.set(this.lang.pick(this.copy.validationMessage));
      return;
    }

    this.isSubmitting.set(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${this.profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg,
          _subject: `Portfolio Contact: ${trimmedName}`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      this.analytics.track('contact_submit', 'formulario');
      this.submitted.set(true);
      this.name = '';
      this.email = '';
      this.message = '';
    } catch {
      this.submitError.set(this.lang.pick(this.copy.errorFallback));
    } finally {
      this.isSubmitting.set(false);
    }
  }

  resetForm(): void {
    this.submitted.set(false);
    this.submitError.set(null);
    this.validationError.set(null);
  }
}
