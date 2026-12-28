import { ConfigService } from '@nestjs/config';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service';
import {
  NotificationsService,
  VisitNotificationPayload,
} from './notifications.service';

function makeConfig(values: Record<string, string | undefined>): ConfigService {
  return {
    get: vi.fn((key: string) => values[key]),
  } as unknown as ConfigService;
}

function makePrisma(overrides?: {
  findFirstResult?: { id: string } | null;
  countResult?: number;
}): PrismaService {
  return {
    portfolioVisit: {
      findFirst: vi.fn().mockResolvedValue(overrides?.findFirstResult ?? null),
      count: vi.fn().mockResolvedValue(overrides?.countResult ?? 1),
    },
  } as unknown as PrismaService;
}

function makeVisit(
  overrides?: Partial<VisitNotificationPayload>,
): VisitNotificationPayload {
  return {
    id: '11111111-1111-4111-8111-111111111111',
    visitorId: 'visitor-abc',
    path: '/',
    referrer: 'https://www.linkedin.com/in/demo',
    referrerHost: 'www.linkedin.com',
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
    createdAt: new Date('2026-04-20T15:30:00Z'),
    ...overrides,
  };
}

describe('NotificationsService', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('reports disabled when no email provider is configured', async () => {
    const service = new NotificationsService(makeConfig({}), makePrisma());

    expect(service.getStatus()).toMatchObject({
      enabled: false,
      configured: false,
      provider: 'none',
      recipient: null,
    });

    const result = await service.notifyVisit(makeVisit());
    expect(result).toEqual({ sent: false, reason: 'disabled' });
  });

  it('sends an HTML email via Resend when configured', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ id: 'email_123' }),
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const service = new NotificationsService(
      makeConfig({
        RESEND_API_KEY: 're_test_key',
        NOTIFY_EMAIL: 'mangelcs2003@gmail.com',
        CORS_ORIGINS: 'https://mi-portafolio.vercel.app,http://localhost:4200',
      }),
      makePrisma({ countResult: 3 }),
    );

    const result = await service.notifyVisit(makeVisit());

    expect(result).toEqual({
      sent: true,
      provider: 'resend',
      recipient: 'mangelcs2003@gmail.com',
      messageId: 'email_123',
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    const body = JSON.parse(String(init.body)) as {
      to: string[];
      subject: string;
      html: string;
      text: string;
    };
    expect(body.to).toEqual(['mangelcs2003@gmail.com']);
    expect(body.subject).toContain('Bolivia');
    expect(body.subject).toContain('LinkedIn');
    expect(body.html).toContain('VISITA #3');
    expect(body.html).toContain('https://mi-portafolio.vercel.app/admin');
    expect(body.text).toContain('Santa Cruz, Bolivia');
  });

  it('skips duplicate notifications during visitor cooldown', async () => {
    const fetchMock = vi.fn();
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const service = new NotificationsService(
      makeConfig({
        RESEND_API_KEY: 're_test_key',
        NOTIFY_EMAIL: 'mangelcs2003@gmail.com',
        NOTIFY_COOLDOWN_MINUTES: '60',
      }),
      makePrisma({ findFirstResult: { id: 'previous-visit-id' } }),
    );

    const result = await service.notifyVisit(makeVisit());
    expect(result).toEqual({ sent: false, reason: 'visitor_cooldown' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('respects global cooldown between rapid visits from different visitors', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ id: 'email_1' }),
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const service = new NotificationsService(
      makeConfig({
        RESEND_API_KEY: 're_test_key',
        NOTIFY_EMAIL: 'mangelcs2003@gmail.com',
        NOTIFY_GLOBAL_COOLDOWN_SECONDS: '120',
      }),
      makePrisma(),
    );

    const first = await service.notifyVisit(makeVisit({ visitorId: 'v1' }));
    const second = await service.notifyVisit(makeVisit({ visitorId: 'v2' }));

    expect(first.sent).toBe(true);
    expect(second).toEqual({ sent: false, reason: 'global_cooldown' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('escapes HTML characters from visitor fields in the email template', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ id: 'email_xss' }),
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const service = new NotificationsService(
      makeConfig({
        RESEND_API_KEY: 're_test_key',
        NOTIFY_EMAIL: 'mangelcs2003@gmail.com',
      }),
      makePrisma(),
    );

    await service.notifyVisit(
      makeVisit({
        city: '<script>alert(1)</script>',
        path: '/?x="test"',
      }),
    );

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const body = JSON.parse(String(init.body)) as { html: string };
    expect(body.html).not.toContain('<script>alert(1)</script>');
    expect(body.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('detects SMTP provider when Gmail credentials are set', () => {
    const service = new NotificationsService(
      makeConfig({
        GMAIL_USER: 'mangelcs2003@gmail.com',
        GMAIL_APP_PASSWORD: 'app-password',
        NOTIFY_EMAIL: 'mangelcs2003@gmail.com',
      }),
      makePrisma(),
    );

    expect(service.getStatus()).toMatchObject({
      enabled: true,
      configured: true,
      provider: 'smtp',
      recipient: 'mangelcs2003@gmail.com',
    });
  });

  it('throws a clear error on sendTestEmail when unconfigured', async () => {
    const service = new NotificationsService(makeConfig({}), makePrisma());
    await expect(service.sendTestEmail()).rejects.toThrow(
      /Falta configurar el servicio de correo/,
    );
  });
});
