import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import { PrismaService } from '../prisma/prisma.service';

export interface VisitNotificationPayload {
  id: string;
  visitorId: string;
  path: string | null;
  referrer: string | null;
  referrerHost: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  countryCode: string | null;
  countryName: string | null;
  city: string | null;
  deviceType: string | null;
  browser: string | null;
  os: string | null;
  screenWidth: number | null;
  screenHeight: number | null;
  language: string | null;
  timezone: string | null;
  createdAt: Date;
}

export type NotificationProvider = 'resend' | 'smtp' | 'none';

export interface NotificationStatus {
  enabled: boolean;
  configured: boolean;
  provider: NotificationProvider;
  recipient: string | null;
  cooldownMinutes: number;
  maxPerHour: number;
}

export interface SendEmailResult {
  sent: boolean;
  provider?: NotificationProvider;
  recipient?: string;
  messageId?: string;
  reason?: string;
}

const FRIENDLY_REFERRERS: Record<string, string> = {
  'google.com': 'Google',
  'linkedin.com': 'LinkedIn',
  'lnkd.in': 'LinkedIn',
  'github.com': 'GitHub',
  'instagram.com': 'Instagram',
  'facebook.com': 'Facebook',
  'youtube.com': 'YouTube',
  't.co': 'X / Twitter',
  'x.com': 'X / Twitter',
  'bing.com': 'Bing',
};

const DEVICE_LABELS: Record<string, string> = {
  desktop: 'Escritorio',
  mobile: 'Móvil',
  tablet: 'Tablet',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countryFlag(code?: string | null): string {
  if (!code || code.trim().length !== 2) return '🌐';
  const upper = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return '🌐';
  return String.fromCodePoint(
    ...[...upper].map((char) => 127397 + char.charCodeAt(0)),
  );
}

function friendlyReferrer(
  referrerHost?: string | null,
  utmSource?: string | null,
): string {
  if (utmSource && utmSource.trim()) {
    return utmSource.trim();
  }
  if (!referrerHost || !referrerHost.trim()) return 'Directo';
  const clean = referrerHost.trim().replace(/^www\./i, '').toLowerCase();
  return FRIENDLY_REFERRERS[clean] ?? clean;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private sentTimestamps: number[] = [];

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  getStatus(): NotificationStatus {
    const provider = this.getProvider();
    const recipient = this.getRecipient();
    const configured = provider !== 'none' && Boolean(recipient);
    const explicitToggle = this.config.get<string>('NOTIFY_ENABLED')?.trim().toLowerCase();
    const enabled =
      configured && explicitToggle !== 'false' && explicitToggle !== '0';

    return {
      enabled,
      configured,
      provider,
      recipient,
      cooldownMinutes: this.getVisitorCooldownMinutes(),
      maxPerHour: this.getMaxPerHour(),
    };
  }

  async notifyVisit(visit: VisitNotificationPayload): Promise<SendEmailResult> {
    const status = this.getStatus();
    if (!status.enabled || !status.recipient) {
      return { sent: false, reason: 'disabled' };
    }

    const now = Date.now();
    this.pruneOldTimestamps(now);

    const globalCooldownMs = this.getGlobalCooldownSeconds() * 1000;
    const lastSent = this.sentTimestamps[this.sentTimestamps.length - 1];
    if (globalCooldownMs > 0 && lastSent && now - lastSent < globalCooldownMs) {
      this.logger.debug('Alerta omitida por cooldown global.');
      return { sent: false, reason: 'global_cooldown' };
    }

    if (this.sentTimestamps.length >= status.maxPerHour) {
      this.logger.warn(
        `Límite de ${status.maxPerHour} correos por hora alcanzado; alerta omitida.`,
      );
      return { sent: false, reason: 'hourly_limit' };
    }

    const cooldownMinutes = status.cooldownMinutes;
    if (cooldownMinutes > 0) {
      const since = new Date(now - cooldownMinutes * 60_000);
      const recentSameVisitor = await this.prisma.portfolioVisit.findFirst({
        where: {
          visitorId: visit.visitorId,
          id: { not: visit.id },
          createdAt: { gte: since },
        },
        select: { id: true },
      });

      if (recentSameVisitor) {
        this.logger.debug(
          `Alerta omitida: visitante ${visit.visitorId} ya notificó en los últimos ${cooldownMinutes} min.`,
        );
        return { sent: false, reason: 'visitor_cooldown' };
      }
    }

    const visitCount = await this.prisma.portfolioVisit.count({
      where: { visitorId: visit.visitorId },
    });

    const { subject, html, text } = this.buildVisitEmail(visit, {
      visitCount: Math.max(visitCount, 1),
      isTest: false,
    });

    const messageId = await this.dispatchEmail({
      to: status.recipient,
      subject,
      html,
      text,
      provider: status.provider,
    });

    this.sentTimestamps.push(Date.now());
    this.logger.log(
      `Alerta de visita enviada a ${status.recipient} vía ${status.provider} (visitId=${visit.id}).`,
    );

    return {
      sent: true,
      provider: status.provider,
      recipient: status.recipient,
      messageId,
    };
  }

  async sendTestEmail(): Promise<SendEmailResult> {
    const status = this.getStatus();
    if (!status.configured || !status.recipient) {
      throw new Error(
        'Falta configurar el servicio de correo en el backend. Agrega RESEND_API_KEY (o SMTP_USER + SMTP_PASS) y NOTIFY_EMAIL en las variables de entorno de Render.',
      );
    }

    const sampleVisit: VisitNotificationPayload = {
      id: '00000000-0000-0000-0000-000000000000',
      visitorId: 'test-visitor',
      path: '/',
      referrer: 'https://www.linkedin.com/',
      referrerHost: 'linkedin.com',
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      countryCode: 'BO',
      countryName: 'Bolivia',
      city: 'Santa Cruz',
      deviceType: 'desktop',
      browser: 'Chrome',
      os: 'Windows',
      screenWidth: 1920,
      screenHeight: 1080,
      language: 'es-BO',
      timezone: 'America/La_Paz',
      createdAt: new Date(),
    };

    const { subject, html, text } = this.buildVisitEmail(sampleVisit, {
      visitCount: 1,
      isTest: true,
    });

    const messageId = await this.dispatchEmail({
      to: status.recipient,
      subject,
      html,
      text,
      provider: status.provider,
    });

    return {
      sent: true,
      provider: status.provider,
      recipient: status.recipient,
      messageId,
    };
  }

  private getProvider(): NotificationProvider {
    if (this.config.get<string>('RESEND_API_KEY')?.trim()) {
      return 'resend';
    }
    const smtpUser =
      this.config.get<string>('SMTP_USER')?.trim() ||
      this.config.get<string>('GMAIL_USER')?.trim();
    const smtpPass =
      this.config.get<string>('SMTP_PASS')?.trim() ||
      this.config.get<string>('GMAIL_APP_PASSWORD')?.trim();
    if (smtpUser && smtpPass) {
      return 'smtp';
    }
    return 'none';
  }

  private getRecipient(): string | null {
    const email =
      this.config.get<string>('NOTIFY_EMAIL')?.trim() ||
      this.config.get<string>('ADMIN_EMAIL')?.trim();
    return email || null;
  }

  private getVisitorCooldownMinutes(): number {
    const raw = Number(this.config.get<string>('NOTIFY_COOLDOWN_MINUTES'));
    if (Number.isFinite(raw) && raw >= 0) return Math.min(Math.round(raw), 1440);
    return 60;
  }

  private getGlobalCooldownSeconds(): number {
    const raw = Number(this.config.get<string>('NOTIFY_GLOBAL_COOLDOWN_SECONDS'));
    if (Number.isFinite(raw) && raw >= 0) return Math.min(Math.round(raw), 3600);
    return 60;
  }

  private getMaxPerHour(): number {
    const raw = Number(this.config.get<string>('NOTIFY_MAX_PER_HOUR'));
    if (Number.isFinite(raw) && raw >= 1) return Math.min(Math.round(raw), 200);
    return 15;
  }

  private getPortfolioUrl(): string | null {
    const explicit = this.config.get<string>('PORTFOLIO_URL')?.trim();
    if (explicit) return explicit.replace(/\/+$/, '');

    const origins = this.config.get<string>('CORS_ORIGINS') ?? '';
    const publicOrigin = origins
      .split(',')
      .map((item) => item.trim())
      .find((item) => /^https:\/\//i.test(item));
    return publicOrigin ? publicOrigin.replace(/\/+$/, '') : null;
  }

  private pruneOldTimestamps(now: number): void {
    const oneHourAgo = now - 3_600_000;
    this.sentTimestamps = this.sentTimestamps.filter((ts) => ts >= oneHourAgo);
  }

  private buildVisitEmail(
    visit: VisitNotificationPayload,
    options: { visitCount: number; isTest: boolean },
  ): { subject: string; html: string; text: string } {
    const flag = countryFlag(visit.countryCode);
    const locationParts = [visit.city, visit.countryName || visit.countryCode]
      .filter((part): part is string => Boolean(part && part.trim()))
      .map((part) => part.trim());
    const locationText = locationParts.length
      ? `${flag} ${locationParts.join(', ')}`
      : '🌐 Ubicación desconocida';

    const origin = friendlyReferrer(visit.referrerHost, visit.utmSource);
    const deviceLabel =
      DEVICE_LABELS[visit.deviceType ?? ''] ?? visit.deviceType ?? 'Desconocido';
    const browserOs = [visit.browser, visit.os].filter(Boolean).join(' · ');
    const screenSize =
      visit.screenWidth && visit.screenHeight
        ? `${visit.screenWidth}×${visit.screenHeight}`
        : null;
    const deviceDetail = [deviceLabel, browserOs, screenSize]
      .filter(Boolean)
      .join(' · ');

    const utmParts = [
      visit.utmSource ? `source=${visit.utmSource}` : null,
      visit.utmMedium ? `medium=${visit.utmMedium}` : null,
      visit.utmCampaign ? `campaign=${visit.utmCampaign}` : null,
    ].filter(Boolean);

    const timeZone =
      this.config.get<string>('NOTIFY_TIMEZONE')?.trim() || 'America/La_Paz';
    let formattedDate: string;
    try {
      formattedDate = new Intl.DateTimeFormat('es-BO', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone,
      }).format(visit.createdAt);
    } catch {
      formattedDate = visit.createdAt.toISOString();
    }

    const visitorBadge = options.isTest
      ? 'CORREO DE PRUEBA'
      : options.visitCount > 1
        ? `VISITANTE RECURRENTE · VISITA #${options.visitCount}`
        : 'NUEVO VISITANTE EN VIVO';

    const subjectPrefix = options.isTest ? '[PRUEBA] ' : '';
    const subjectLocation =
      visit.countryName || visit.countryCode || 'tu portafolio';
    const subjectOrigin = origin !== 'Directo' ? ` desde ${origin}` : '';
    const subject = `${subjectPrefix}👀 Alguien está revisando tu portafolio — ${flag} ${subjectLocation}${subjectOrigin}`;

    const portfolioUrl = this.getPortfolioUrl();
    const adminUrl = portfolioUrl ? `${portfolioUrl}/admin` : null;

    const rows: Array<[string, string]> = [
      ['Ubicación', locationText],
      ['Origen', origin],
      ['Dispositivo', deviceDetail],
      ['Página', visit.path || '/'],
      [
        'Idioma / Zona',
        [visit.language, visit.timezone].filter(Boolean).join(' · ') || '—',
      ],
      ['Hora', `${formattedDate} (${timeZone})`],
    ];

    if (visit.referrer) {
      rows.push(['Referido URL', visit.referrer]);
    }
    if (utmParts.length) {
      rows.push(['Campaña UTM', utmParts.join(' · ')]);
    }

    const htmlRows = rows
      .map(
        ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #1e293b;color:#94a3b8;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;white-space:nowrap;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #1e293b;color:#f1f5f9;font-size:14px;word-break:break-word;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
      )
      .join('');

    const ctaHtml = adminUrl
      ? `
      <div style="margin-top:24px;text-align:center;">
        <a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:12px 24px;background:#00dfc1;color:#07090e;text-decoration:none;font-weight:700;font-size:14px;border-radius:10px;">
          Ver actividad en /admin →
        </a>
      </div>`
      : '';

    const html = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#07090e;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f1f5f9;">
    <div style="max-width:560px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:18px;overflow:hidden;">
      <div style="padding:24px 24px 18px;border-bottom:1px solid #1e293b;background:linear-gradient(135deg,#0b1f24 0%,#0f172a 100%);">
        <div style="display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(0,223,193,0.14);border:1px solid rgba(0,223,193,0.35);color:#00dfc1;font-size:11px;font-weight:700;letter-spacing:0.12em;">
          ● ${escapeHtml(visitorBadge)}
        </div>
        <h1 style="margin:14px 0 6px;font-size:20px;line-height:1.3;color:#ffffff;">
          Alguien está revisando tu portafolio
        </h1>
        <p style="margin:0;font-size:13px;color:#94a3b8;">
          ${escapeHtml(locationText)} · ${escapeHtml(origin)}
        </p>
      </div>
      <div style="padding:18px 20px 24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          ${htmlRows}
        </table>
        ${ctaHtml}
      </div>
      <div style="padding:14px 20px;border-top:1px solid #1e293b;background:#0b1120;color:#64748b;font-size:11px;text-align:center;">
        Alerta automática de tu portafolio · Sin bots · Cooldown por visitante: ${this.getVisitorCooldownMinutes()} min
      </div>
    </div>
  </body>
</html>`;

    const text = [
      visitorBadge,
      'Alguien está revisando tu portafolio.',
      '',
      ...rows.map(([label, value]) => `${label}: ${value}`),
      ...(adminUrl ? ['', `Panel admin: ${adminUrl}`] : []),
    ].join('\n');

    return { subject, html, text };
  }

  private async dispatchEmail(params: {
    to: string;
    subject: string;
    html: string;
    text: string;
    provider: NotificationProvider;
  }): Promise<string | undefined> {
    if (params.provider === 'resend') {
      return this.sendViaResend(params);
    }
    if (params.provider === 'smtp') {
      return this.sendViaSmtp(params);
    }
    throw new Error('No hay proveedor de correo configurado.');
  }

  private async sendViaResend(params: {
    to: string;
    subject: string;
    html: string;
    text: string;
  }): Promise<string | undefined> {
    const apiKey = this.config.get<string>('RESEND_API_KEY')?.trim();
    if (!apiKey) throw new Error('RESEND_API_KEY no está configurada.');

    const from =
      this.config.get<string>('NOTIFY_FROM')?.trim() ||
      'Portafolio <onboarding@resend.dev>';

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      id?: string;
      message?: string;
      name?: string;
    } | null;

    if (!response.ok) {
      throw new Error(
        `Resend rechazó el envío (${response.status}): ${data?.message || response.statusText}`,
      );
    }

    return data?.id;
  }

  private async sendViaSmtp(params: {
    to: string;
    subject: string;
    html: string;
    text: string;
  }): Promise<string | undefined> {
    const user =
      this.config.get<string>('SMTP_USER')?.trim() ||
      this.config.get<string>('GMAIL_USER')?.trim();
    const pass =
      this.config.get<string>('SMTP_PASS')?.trim() ||
      this.config.get<string>('GMAIL_APP_PASSWORD')?.trim();

    if (!user || !pass) {
      throw new Error('Faltan SMTP_USER / SMTP_PASS (o GMAIL_USER / GMAIL_APP_PASSWORD).');
    }

    const explicitHost = this.config.get<string>('SMTP_HOST')?.trim();
    const isGmail = !explicitHost && /@gmail\.com$/i.test(user);
    const host = explicitHost || (isGmail ? 'smtp.gmail.com' : '');
    if (!host) {
      throw new Error('Falta SMTP_HOST para el servidor SMTP configurado.');
    }

    const portRaw = Number(this.config.get<string>('SMTP_PORT'));
    const port = Number.isFinite(portRaw) && portRaw > 0 ? portRaw : 465;
    const secureRaw = this.config.get<string>('SMTP_SECURE')?.trim().toLowerCase();
    const secure =
      secureRaw !== undefined && secureRaw !== ''
        ? secureRaw === 'true' || secureRaw === '1'
        : port === 465;

    const from =
      this.config.get<string>('NOTIFY_FROM')?.trim() || `Portafolio <${user}>`;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const info = await transporter.sendMail({
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
    });

    return info.messageId;
  }
}
