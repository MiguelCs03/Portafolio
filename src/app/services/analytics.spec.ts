import { AnalyticsService } from './analytics';

const QUEUE_KEY = 'portfolio:analytics-queue';

function okResponse(status = 201): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
  } as unknown as Response;
}

async function waitFor(assertion: () => void, timeoutMs = 2000): Promise<void> {
  const startedAt = Date.now();
  for (;;) {
    try {
      assertion();
      return;
    } catch (error) {
      if (Date.now() - startedAt > timeoutMs) throw error;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }
}

function queuedRequests(): { key: string; body: Record<string, unknown>; attempts: number }[] {
  const raw = localStorage.getItem(QUEUE_KEY);
  return raw ? JSON.parse(raw) : [];
}

describe('AnalyticsService', () => {
  let service: AnalyticsService;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    sessionStorage.setItem(
      'portfolio:geo',
      JSON.stringify({ country_code: 'BO', country_name: 'Bolivia', city: 'Santa Cruz' }),
    );
    window.history.replaceState({}, '', '/?test-analytics=1');
    Object.defineProperty(navigator, 'webdriver', { value: false, configurable: true });

    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    (service as unknown as { enabled: boolean }).enabled = false;
    service.ngOnDestroy();
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
    localStorage.clear();
    sessionStorage.clear();
  });

  it('persiste la visita antes de enviarla y la reintenta si el backend está dormido', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Render cold start'));

    service = new AnalyticsService();
    service.init();

    // La visita queda guardada de inmediato, sin esperar la respuesta del backend.
    const initialQueue = queuedRequests();
    expect(initialQueue).toHaveLength(1);
    expect(initialQueue[0].key).toMatch(/^visit:/);
    const visitId = sessionStorage.getItem('portfolio:visit-id');
    expect(initialQueue[0].body['id']).toBe(visitId);

    await waitFor(() => {
      expect(queuedRequests()[0]?.attempts).toBe(1);
    });
    expect(queuedRequests()).toHaveLength(1);

    fetchMock.mockResolvedValue(okResponse());
    window.dispatchEvent(new Event('online'));

    await waitFor(() => {
      expect(queuedRequests()).toHaveLength(0);
    });

    const visitCalls = fetchMock.mock.calls.filter(([url]) =>
      String(url).endsWith('/analytics/visits'),
    );
    expect(visitCalls.length).toBeGreaterThanOrEqual(2);
    const firstBody = JSON.parse(String(visitCalls[0][1].body)) as { id: string };
    const retryBody = JSON.parse(String(visitCalls[1][1].body)) as { id: string };
    expect(firstBody.id).toBe(visitId);
    expect(retryBody.id).toBe(visitId);
    expect(visitCalls[1][1].keepalive).toBe(true);
  });

  it('reintenta al cargar la página las visitas pendientes de una sesión anterior', async () => {
    const visitId = '11111111-1111-4111-8111-111111111111';
    sessionStorage.setItem('portfolio:visit-id', visitId);
    sessionStorage.setItem('portfolio:visit-at', String(Date.now()));
    localStorage.setItem(
      QUEUE_KEY,
      JSON.stringify([
        {
          key: `visit:${visitId}`,
          kind: 'visit',
          path: '/analytics/visits',
          body: { id: visitId },
          attempts: 2,
          nextAttemptAt: 0,
          createdAt: Date.now() - 60_000,
          rev: 0,
        },
      ]),
    );

    fetchMock.mockResolvedValue(okResponse());

    service = new AnalyticsService();
    service.init();

    await waitFor(() => {
      expect(queuedRequests()).toHaveLength(0);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/analytics\/visits$/),
      expect.objectContaining({ method: 'POST', keepalive: true }),
    );
  });

  it('mantiene el orden visita → evento y coalesce los touches del mismo visit_id', () => {
    fetchMock.mockReturnValue(new Promise(() => undefined));

    service = new AnalyticsService();
    service.init();
    service.flushDuration();
    service.flushDuration();
    service.track('project_view', 'MultiPuntos');

    const queue = queuedRequests();
    expect(queue.map((item) => item.key.split(':')[0])).toEqual(['visit', 'touch', 'event']);
  });
});
