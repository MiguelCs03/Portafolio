import { Prisma } from '@prisma/client';
import { vi } from 'vitest';
import type { NotificationsService } from '../notifications/notifications.service';
import type { PrismaService } from '../prisma/prisma.service';
import { AnalyticsService } from './analytics.service';

const VISIT_ID = '11111111-1111-4111-8111-111111111111';

function makeService() {
  const prisma = {
    portfolioVisit: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
      create: vi.fn(),
    },
  };
  const notifications = { notifyVisit: vi.fn().mockResolvedValue(undefined) };
  const service = new AnalyticsService(
    prisma as unknown as PrismaService,
    notifications as unknown as NotificationsService,
  );
  return { service, prisma, notifications };
}

const dto = {
  id: VISIT_ID,
  visitor_id: 'visitor-1',
  session_id: 'session-1',
  path: '/',
  country_code: 'BO',
  country_name: 'Bolivia',
  city: 'Santa Cruz',
};

const visitRow = {
  ...dto,
  id: VISIT_ID,
  visitorId: dto.visitor_id,
  sessionId: dto.session_id,
  path: '/',
  referrer: null,
  referrerHost: null,
  utmSource: null,
  utmMedium: null,
  utmCampaign: null,
  countryCode: 'BO',
  countryName: 'Bolivia',
  city: 'Santa Cruz',
  deviceType: null,
  browser: null,
  os: null,
  screenWidth: null,
  screenHeight: null,
  language: null,
  timezone: null,
  createdAt: new Date(),
};

describe('AnalyticsService.createVisit', () => {
  it('crea la visita con upsert usando el id del cliente y notifica una sola vez', async () => {
    const { service, prisma, notifications } = makeService();
    prisma.portfolioVisit.findUnique.mockResolvedValue(null);
    prisma.portfolioVisit.upsert.mockResolvedValue(visitRow);

    const result = await service.createVisit(dto, { userAgent: 'Mozilla/5.0 Chrome/130' });

    expect(result).toEqual({ id: VISIT_ID });
    expect(prisma.portfolioVisit.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: VISIT_ID } }),
    );
    expect(notifications.notifyVisit).toHaveBeenCalledTimes(1);
  });

  it('un reintento con el mismo id actualiza solo la geolocalización y no vuelve a notificar', async () => {
    const { service, prisma, notifications } = makeService();
    prisma.portfolioVisit.findUnique.mockResolvedValue({ id: VISIT_ID });
    prisma.portfolioVisit.upsert.mockResolvedValue(visitRow);

    const result = await service.createVisit(
      { ...dto, country_code: 'AR', country_name: 'Argentina', city: 'Buenos Aires' },
      { userAgent: 'Mozilla/5.0 Chrome/130' },
    );

    expect(result).toEqual({ id: VISIT_ID });
    expect(prisma.portfolioVisit.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        update: {
          countryCode: 'AR',
          countryName: 'Argentina',
          city: 'Buenos Aires',
        },
      }),
    );
    expect(notifications.notifyVisit).not.toHaveBeenCalled();
  });

  it('si dos reintentos chocan con la clave única devuelve el id sin lanzar error', async () => {
    const { service, prisma } = makeService();
    prisma.portfolioVisit.findUnique.mockResolvedValue(null);
    prisma.portfolioVisit.upsert.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.createVisit(dto, { userAgent: 'Mozilla/5.0 Chrome/130' }),
    ).resolves.toEqual({ id: VISIT_ID });
  });
});
