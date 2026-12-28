import { Injectable, OnDestroy } from '@angular/core';
import { getApiUrl, isApiConfigured } from '../core/api';

type EventType =
  | 'section_view'
  | 'project_view'
  | 'contact_submit'
  | 'resume_click'
  | 'outbound_click'
  | 'language_toggle'
  | 'theme_toggle'
  | 'terminal_command';

interface GeoInfo {
  country_code: string | null;
  country_name: string | null;
  city: string | null;
}

interface VisitPayload {
  id: string;
  visitor_id: string;
  session_id: string;
  path: string;
  referrer: string | null;
  referrer_host: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  country_code: string | null;
  country_name: string | null;
  city: string | null;
  device_type: string;
  browser: string;
  os: string;
  screen_width: number | null;
  screen_height: number | null;
  language: string | null;
  timezone: string | null;
}

interface EventPayload {
  visitor_id: string;
  session_id: string;
  visit_id: string | null;
  event_type: EventType;
  event_name: string | null;
  metadata: Record<string, unknown>;
}

interface TouchPayload {
  duration_seconds: number;
  scroll_depth: number;
}

type QueueKind = 'visit' | 'event' | 'touch';

interface QueuedRequest {
  key: string;
  kind: QueueKind;
  path: string;
  body: VisitPayload | EventPayload | TouchPayload;
  attempts: number;
  nextAttemptAt: number;
  createdAt: number;
  /** Se incrementa cuando cambia el body (p. ej. al añadir la geolocalización). */
  rev: number;
}

const GEOLOCATION_CACHE_KEY = 'portfolio:geo';
const VISITOR_KEY = 'portfolio:visitor-id';
const SESSION_KEY = 'portfolio:session-id';
const VISIT_KEY = 'portfolio:visit-id';
const VISIT_AT_KEY = 'portfolio:visit-at';
const QUEUE_KEY = 'portfolio:analytics-queue';
const VISIT_TTL_MS = 30 * 60_000;

const BLOCKED_PATH_PREFIXES = ['/admin'];

const MAX_QUEUE_ITEMS = 200;
// Render (plan gratuito) puede tardar ~30-60 s en despertar la instancia.
const REQUEST_TIMEOUT_MS = 60_000;
const RETRY_BASE_MS = 1_000;
const RETRY_MAX_MS = 30_000;
const GEO_TIMEOUT_MS = 3_500;

function isQueuedRequest(value: unknown): value is QueuedRequest {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<QueuedRequest>;
  return (
    typeof item.key === 'string' &&
    typeof item.path === 'string' &&
    item.path.startsWith('/analytics/') &&
    (item.kind === 'visit' || item.kind === 'event' || item.kind === 'touch') &&
    typeof item.body === 'object' &&
    item.body !== null
  );
}

/**
 * Servicio de analítica propio (sin cookies de terceros).
 *
 * Guarda visitas y eventos en tu backend NestJS (Neon PostgreSQL).
 * Las peticiones pasan por una cola persistente en localStorage con reintentos,
 * para no perder visitas cuando el backend en Render tarda en despertar.
 * Si no hay URL configurada simplemente no hace nada.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService implements OnDestroy {
  private enabled = false;
  private initialized = false;
  private visitId: string | null = null;
  private visitorId = '';
  private sessionId = '';
  private activeStartedAt = 0;
  private activeSeconds = 0;
  private maxScroll = 0;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private sectionObserver: IntersectionObserver | null = null;
  private seenSections = new Set<string>();
  private trackListenersAttached = false;

  private flushing = false;
  private flushTimer: ReturnType<typeof setTimeout> | null = null;
  private flushTimerDue = Infinity;
  private storageOk = true;
  private memoryQueue: QueuedRequest[] = [];
  private completedVisits = new Set<string>();
  private visitPayloads = new Map<string, VisitPayload>();

  private readonly onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const percent = Math.round((window.scrollY / scrollable) * 100);
    if (percent > this.maxScroll) this.maxScroll = Math.min(percent, 100);
  };

  private readonly onVisibility = () => {
    if (document.visibilityState === 'hidden') {
      this.pauseTimer();
      this.flushDuration();
      void this.flushQueue(true);
    } else {
      this.activeStartedAt = Date.now();
      this.scheduleFlush(0);
    }
  };

  private readonly onPageHide = () => {
    this.pauseTimer();
    this.flushDuration();
    void this.flushQueue(true);
  };

  private readonly onOnline = () => {
    this.scheduleFlush(0, true);
  };

  private readonly onDocumentClick = (event: MouseEvent) => {
    const target = (event.target as HTMLElement | null)?.closest('a');
    if (!target) return;

    const href = target.getAttribute('href') ?? '';
    const label = (target.textContent ?? '').trim().slice(0, 80);

    if (href.startsWith('mailto:')) {
      this.track('outbound_click', 'email', { label });
      return;
    }

    if (href.startsWith('tel:')) {
      this.track('outbound_click', 'phone', { label });
      return;
    }

    if (!/^https?:\/\//i.test(href)) return;

    try {
      const url = new URL(href, window.location.href);
      if (url.host !== window.location.host) {
        this.track('outbound_click', url.host, { label, url: url.href.slice(0, 300) });
      }
    } catch {
      /* ignore malformed URLs */
    }
  };

  init(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    if (!isApiConfigured()) return;
    if (BLOCKED_PATH_PREFIXES.some((prefix) => window.location.pathname.startsWith(prefix))) return;
    if (navigator.webdriver) return;

    const params = new URLSearchParams(window.location.search);
    const isLocalhost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isLocalhost && !params.has('test-analytics')) return;

    // Abre el portafolio con ?ignore-analytics=1 una vez para excluir tu propio navegador.
    if (params.has('ignore-analytics')) {
      localStorage.setItem('portfolio:ignore', '1');
      console.info('[analytics] este navegador ya no será contabilizado.');
      return;
    }
    if (localStorage.getItem('portfolio:ignore') === '1') return;

    this.enabled = true;
    this.activeStartedAt = Date.now();
    this.visitorId = this.getOrCreateId(VISITOR_KEY, localStorage);
    this.sessionId = this.getOrCreateId(SESSION_KEY, sessionStorage);

    this.trackPageView();
    // Reintenta envíos pendientes de visitas anteriores (p. ej. si Render estaba dormido).
    this.scheduleFlush(0);
    this.attachGlobalTracking();
    this.observeSections();

    this.heartbeatTimer = setInterval(() => this.flushDuration(), 30000);
  }

  trackPageView(): void {
    if (!this.enabled) return;

    const existingVisitId = sessionStorage.getItem(VISIT_KEY);
    const existingVisitAt = Number(sessionStorage.getItem(VISIT_AT_KEY) || '0');
    if (existingVisitId && Date.now() - existingVisitAt < VISIT_TTL_MS) {
      this.visitId = existingVisitId;
      this.activeStartedAt = Date.now();
      this.scheduleFlush(0);
      return;
    }

    const visitId = this.uuid();
    this.visitId = visitId;
    sessionStorage.setItem(VISIT_KEY, visitId);
    sessionStorage.setItem(VISIT_AT_KEY, String(Date.now()));
    this.activeStartedAt = Date.now();
    this.activeSeconds = 0;
    this.maxScroll = 0;

    const cachedGeo = this.readCachedGeo();
    const geo: GeoInfo = cachedGeo ?? { country_code: null, country_name: null, city: null };
    const payload = this.buildVisitPayload(visitId, geo);

    this.visitPayloads.clear();
    this.completedVisits.clear();
    this.visitPayloads.set(visitId, payload);

    // Se persiste antes de cualquier await para que la visita no se pierda si
    // el usuario cierra la pestaña o el backend tarda en responder.
    this.enqueue({
      key: `visit:${visitId}`,
      kind: 'visit',
      path: '/analytics/visits',
      body: payload,
    });

    if (!cachedGeo) {
      void this.getGeo().then((resolved) => this.applyGeoToVisit(visitId, resolved));
    }
  }

  track(eventType: EventType, eventName?: string, metadata: Record<string, unknown> = {}): void {
    if (!this.enabled || !isApiConfigured()) return;

    this.enqueue({
      key: `event:${this.uuid()}`,
      kind: 'event',
      path: '/analytics/events',
      body: {
        visitor_id: this.visitorId,
        session_id: this.sessionId,
        visit_id: this.visitId,
        event_type: eventType,
        event_name: eventName ?? null,
        metadata,
      },
    });
  }

  /** Envía el tiempo y la profundidad de scroll actuales de la visita. */
  flushDuration(): void {
    if (!this.enabled || !this.visitId || !isApiConfigured()) return;

    const seconds = Math.min(this.currentActiveSeconds(), 7200);
    this.enqueue({
      // Se reemplaza el touch pendiente anterior para no acumular peticiones.
      key: `touch:${this.visitId}`,
      kind: 'touch',
      path: `/analytics/visits/${this.visitId}/touch`,
      body: {
        duration_seconds: seconds,
        scroll_depth: this.maxScroll,
      },
    });
  }

  private buildVisitPayload(visitId: string, geo: GeoInfo): VisitPayload {
    const device = this.getDeviceInfo();
    const params = new URLSearchParams(window.location.search);
    const referrer = document.referrer || null;
    const ownHost = window.location.host;

    let referrerHost: string | null = null;
    if (referrer) {
      try {
        const host = new URL(referrer).host;
        if (host && host !== ownHost) referrerHost = host;
      } catch {
        /* ignore */
      }
    }

    return {
      id: visitId,
      visitor_id: this.visitorId,
      session_id: this.sessionId,
      path: window.location.pathname + window.location.hash,
      referrer: referrer ? referrer.slice(0, 500) : null,
      referrer_host: referrerHost,
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
      country_code: geo.country_code,
      country_name: geo.country_name,
      city: geo.city,
      device_type: device.deviceType,
      browser: device.browser,
      os: device.os,
      screen_width: window.screen?.width ?? null,
      screen_height: window.screen?.height ?? null,
      language: navigator.language || null,
      timezone: this.getTimezone(),
    };
  }

  private applyGeoToVisit(visitId: string, geo: GeoInfo): void {
    if (!geo.country_code && !geo.country_name && !geo.city) return;

    const payload = this.visitPayloads.get(visitId);
    if (!payload) return;

    const updated: VisitPayload = {
      ...payload,
      country_code: geo.country_code,
      country_name: geo.country_name,
      city: geo.city,
    };
    this.visitPayloads.set(visitId, updated);

    const key = `visit:${visitId}`;
    const queued = this.readQueue().some((item) => item.key === key);
    if (queued || this.completedVisits.has(visitId)) {
      // Si aún no se envió, actualiza el body pendiente. Si ya se envió, el
      // backend hace upsert por id y completa los datos de ubicación.
      this.enqueue({ key, kind: 'visit', path: '/analytics/visits', body: updated });
    }
  }

  private enqueue(request: {
    key: string;
    kind: QueueKind;
    path: string;
    body: VisitPayload | EventPayload | TouchPayload;
  }): void {
    const queue = this.readQueue();
    const existing = queue.find((item) => item.key === request.key);

    if (existing) {
      existing.body = request.body;
      existing.rev += 1;
    } else {
      queue.push({
        ...request,
        attempts: 0,
        nextAttemptAt: 0,
        createdAt: Date.now(),
        rev: 0,
      });

      while (queue.length > MAX_QUEUE_ITEMS) {
        // Primero se descartan eventos antiguos; las visitas tienen prioridad.
        const eventIndex = queue.findIndex((item) => item.kind === 'event');
        if (eventIndex >= 0) queue.splice(eventIndex, 1);
        else queue.shift();
      }
    }

    this.writeQueue(queue);
    this.scheduleFlush(0);
  }

  private scheduleFlush(delayMs = 0, force = false): void {
    if (!this.enabled) return;

    const delay = Math.max(0, delayMs);
    const due = Date.now() + delay;
    if (this.flushTimer !== null) {
      if (!force && this.flushTimerDue <= due) return;
      clearTimeout(this.flushTimer);
    }

    this.flushTimerDue = due;
    this.flushTimer = setTimeout(
      () => {
        this.flushTimer = null;
        this.flushTimerDue = Infinity;
        void this.flushQueue(force);
      },
      delay,
    );
  }

  private async flushQueue(force = false): Promise<void> {
    if (this.flushing || !this.enabled || !isApiConfigured()) return;
    this.flushing = true;

    try {
      while (this.enabled) {
        const queue = this.readQueue();
        if (queue.length === 0) return;

        const head = queue[0];
        const now = Date.now();
        if (!force && head.nextAttemptAt > now) {
          this.scheduleFlush(head.nextAttemptAt - now);
          return;
        }

        const result = await this.sendRequest(head);
        if (result === 'ok') {
          this.removeIfUnchanged(head);
          if (head.kind === 'visit' && head.key.startsWith('visit:')) {
            this.completedVisits.add(head.key.slice('visit:'.length));
          }
          continue;
        }

        if (result === 'permanent') {
          console.warn('[analytics] petición descartada por el servidor:', head.kind);
          this.removeIfUnchanged(head);
          continue;
        }

        const retryIn = this.markFailedAttempt(head);
        this.scheduleFlush(retryIn);
        return;
      }
    } finally {
      this.flushing = false;
    }
  }

  private async sendRequest(
    item: QueuedRequest,
  ): Promise<'ok' | 'retry' | 'permanent'> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(`${getApiUrl()}${item.path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.body),
        keepalive: true,
        signal: controller.signal,
      });

      if (response.ok) return 'ok';
      if (response.status >= 500 || response.status === 408 || response.status === 429) {
        console.warn('[analytics] servidor no disponible, reintentando:', response.status);
        return 'retry';
      }
      if (response.status >= 400) return 'permanent';
      return 'retry';
    } catch (error) {
      console.warn('[analytics] no se pudo enviar la petición, reintentando:', error);
      return 'retry';
    } finally {
      clearTimeout(timeout);
    }
  }

  private markFailedAttempt(sent: QueuedRequest): number {
    const queue = this.readQueue();
    const index = queue.findIndex((item) => item.key === sent.key);
    if (index < 0) return RETRY_BASE_MS;

    const item = queue[index];
    item.attempts += 1;
    const delay = Math.min(
      RETRY_BASE_MS * 2 ** Math.min(item.attempts - 1, 6),
      RETRY_MAX_MS,
    );
    item.nextAttemptAt = Date.now() + delay;
    this.writeQueue(queue);
    return delay;
  }

  private removeIfUnchanged(sent: QueuedRequest): void {
    const queue = this.readQueue();
    const index = queue.findIndex((item) => item.key === sent.key);
    if (index < 0) return;
    // Si el body cambió mientras la petición estaba en vuelo (p. ej. llegó la
    // geolocalización), se conserva para reenviarlo actualizado.
    if (queue[index].rev !== sent.rev) return;
    queue.splice(index, 1);
    this.writeQueue(queue);
  }

  private readQueue(): QueuedRequest[] {
    if (this.storageOk) {
      try {
        const raw = localStorage.getItem(QUEUE_KEY);
        if (!raw) return [];
        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(isQueuedRequest).map((item) => ({
          ...item,
          attempts: Number.isFinite(item.attempts) ? item.attempts : 0,
          nextAttemptAt: Number.isFinite(item.nextAttemptAt) ? item.nextAttemptAt : 0,
          createdAt: Number.isFinite(item.createdAt) ? item.createdAt : Date.now(),
          rev: Number.isFinite(item.rev) ? item.rev : 0,
        }));
      } catch {
        this.storageOk = false;
      }
    }

    return this.memoryQueue;
  }

  private writeQueue(queue: QueuedRequest[]): void {
    if (this.storageOk) {
      try {
        localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
        return;
      } catch {
        this.storageOk = false;
      }
    }

    this.memoryQueue = queue;
  }

  private currentActiveSeconds(): number {
    const running =
      document.visibilityState === 'visible' && this.activeStartedAt > 0
        ? Math.max(0, (Date.now() - this.activeStartedAt) / 1000)
        : 0;
    return Math.round(this.activeSeconds + running);
  }

  private pauseTimer(): void {
    if (this.activeStartedAt > 0) {
      this.activeSeconds += Math.max(0, (Date.now() - this.activeStartedAt) / 1000);
    }
    this.activeStartedAt = 0;
  }

  private attachGlobalTracking(): void {
    if (this.trackListenersAttached) return;
    this.trackListenersAttached = true;

    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);
    window.addEventListener('pagehide', this.onPageHide);
    window.addEventListener('online', this.onOnline);
    document.addEventListener('click', this.onDocumentClick, true);
  }

  private observeSections(): void {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    if (!sections.length) return;

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;

          const id = (entry.target as HTMLElement).id;
          if (!id || this.seenSections.has(id)) continue;

          this.seenSections.add(id);
          this.track('section_view', id);
        }
      },
      { threshold: [0.35, 0.6] },
    );

    sections.forEach((section) => this.sectionObserver?.observe(section));
  }

  private getOrCreateId(key: string, storage: Storage): string {
    const existing = storage.getItem(key);
    if (existing) return existing;

    const id = this.uuid();
    storage.setItem(key, id);
    return id;
  }

  private uuid(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
      const random = (Math.random() * 16) | 0;
      const value = char === 'x' ? random : (random & 0x3) | 0x8;
      return value.toString(16);
    });
  }

  private readCachedGeo(): GeoInfo | null {
    try {
      const cached = sessionStorage.getItem(GEOLOCATION_CACHE_KEY);
      if (!cached) return null;
      const data = JSON.parse(cached) as Partial<GeoInfo>;
      return {
        country_code: typeof data.country_code === 'string' ? data.country_code : null,
        country_name: typeof data.country_name === 'string' ? data.country_name : null,
        city: typeof data.city === 'string' ? data.city : null,
      };
    } catch {
      return null;
    }
  }

  private async getGeo(): Promise<GeoInfo> {
    const cached = this.readCachedGeo();
    if (cached) return cached;

    const empty: GeoInfo = { country_code: null, country_name: null, city: null };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), GEO_TIMEOUT_MS);

    try {
      const response = await fetch('https://ipapi.co/json/', { signal: controller.signal });
      if (!response.ok) return empty;

      const data = (await response.json()) as {
        country_code?: string;
        country_name?: string;
        city?: string;
      };

      const geo: GeoInfo = {
        country_code: data.country_code ?? null,
        country_name: data.country_name ?? null,
        city: data.city ?? null,
      };

      sessionStorage.setItem(GEOLOCATION_CACHE_KEY, JSON.stringify(geo));
      return geo;
    } catch {
      return empty;
    } finally {
      clearTimeout(timeout);
    }
  }

  private getDeviceInfo(): { deviceType: string; browser: string; os: string } {
    const ua = navigator.userAgent;
    const isTablet =
      /iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
    const isMobile = /Mobi|iPhone|iPod|Android.*Mobile|Windows Phone/i.test(ua);

    const deviceType = isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop';

    let browser = 'Otro';
    if (/Edg\//i.test(ua)) browser = 'Edge';
    else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
    else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';
    else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';

    let os = 'Otro';
    if (/Windows NT/i.test(ua)) os = 'Windows';
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/iOS|iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Mac OS X/i.test(ua)) os = 'macOS';
    else if (/Linux/i.test(ua)) os = 'Linux';

    return { deviceType, browser, os };
  }

  private getTimezone(): string | null {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
    } catch {
      return null;
    }
  }

  ngOnDestroy(): void {
    this.pauseTimer();
    this.flushDuration();
    void this.flushQueue(true);
    this.enabled = false;

    if (this.flushTimer) {
      clearTimeout(this.flushTimer);
      this.flushTimer = null;
    }
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.sectionObserver?.disconnect();

    window.removeEventListener('scroll', this.onScroll);
    document.removeEventListener('visibilitychange', this.onVisibility);
    window.removeEventListener('pagehide', this.onPageHide);
    window.removeEventListener('online', this.onOnline);
    document.removeEventListener('click', this.onDocumentClick, true);
  }
}
