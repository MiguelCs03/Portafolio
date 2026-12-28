import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectVisualKind } from '../../models/portfolio.models';

@Component({
  selector: 'app-project-visual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="visual-frame" [attr.data-kind]="kind()">
      @switch (kind()) {
        @case ('architecture') {
          <svg viewBox="0 0 560 340" fill="none" class="visual-svg" role="img" aria-label="Diagrama conceptual de microservicios MultiPuntos">
            <rect width="560" height="340" class="v-canvas" />
            <!-- Subtle engineering grid -->
            <g class="v-grid" opacity="0.45">
              <line x1="0" y1="68" x2="560" y2="68" />
              <line x1="0" y1="136" x2="560" y2="136" />
              <line x1="0" y1="204" x2="560" y2="204" />
              <line x1="0" y1="272" x2="560" y2="272" />
              <line x1="140" y1="0" x2="140" y2="340" />
              <line x1="280" y1="0" x2="280" y2="340" />
              <line x1="420" y1="0" x2="420" y2="340" />
            </g>

            <!-- Connectors -->
            <path d="M168 98 H212" class="v-edge" />
            <path d="M168 232 H212" class="v-edge" />
            <path d="M348 135 H396" class="v-edge-accent" />
            <path d="M348 210 H396" class="v-edge" />
            <path d="M280 148 V178" class="v-edge-accent" stroke-dasharray="3 3" />

            <!-- Left: Channels -->
            <rect x="34" y="64" width="134" height="68" rx="8" class="v-box" />
            <text x="50" y="91" class="v-kicker">E-COMMERCE</text>
            <text x="50" y="112" class="v-label">VTEX · QR + Multicard</text>

            <rect x="34" y="198" width="134" height="68" rx="8" class="v-box" />
            <text x="50" y="225" class="v-kicker">ADMIN PORTAL</text>
            <text x="50" y="246" class="v-label">Angular · PrimeNG</text>

            <!-- Center: Core Microservices -->
            <rect x="212" y="76" width="136" height="72" rx="8" class="v-box-accent" />
            <text x="228" y="103" class="v-kicker-accent">CORE SERVICE</text>
            <text x="228" y="124" class="v-label">NestJS · Loyalty API</text>

            <rect x="212" y="178" width="136" height="72" rx="8" class="v-box" />
            <text x="228" y="205" class="v-kicker">TRANSACTION ENGINE</text>
            <text x="228" y="226" class="v-label">Proration &amp; Rules</text>

            <!-- Right: Data & Cloud -->
            <rect x="396" y="96" width="130" height="70" rx="8" class="v-box" />
            <text x="412" y="123" class="v-kicker">PERSISTENCE</text>
            <text x="412" y="144" class="v-label">PostgreSQL · ORM</text>

            <rect x="396" y="182" width="130" height="70" rx="8" class="v-box" />
            <text x="412" y="209" class="v-kicker">CLOUD &amp; OPS</text>
            <text x="412" y="230" class="v-label">AWS · CloudWatch</text>

            <!-- Top badge -->
            <text x="34" y="34" class="v-meta">MULTIPUNTOS · ARCHITECTURAL OVERVIEW</text>
            <text x="526" y="34" text-anchor="end" class="v-meta-accent">~70K USERS</text>
          </svg>
        }

        @case ('mobile-suite') {
          <div class="mobile-stage" role="img" aria-label="Mockup conceptual de la aplicación móvil Círculo Rojo">
            <div class="phone-device phone-device--back">
              <div class="phone-notch"></div>
              <div class="phone-screen">
                <span class="screen-tag">PUSH · FIREBASE</span>
                <div class="screen-notif">
                  <strong>Círculo Rojo</strong>
                  <span>Beneficio activo disponible</span>
                </div>
                <div class="screen-lines">
                  <span class="s-line s-line--lg"></span>
                  <span class="s-line s-line--md"></span>
                  <span class="s-line s-line--sm"></span>
                </div>
              </div>
            </div>

            <div class="phone-device phone-device--front">
              <div class="phone-notch"></div>
              <div class="phone-screen">
                <div class="screen-header">
                  <span class="screen-brand">Círculo Rojo</span>
                  <span class="screen-pill">FLUTTER</span>
                </div>

                <div class="screen-card">
                  <span class="screen-card-label">CREDENCIAL DIGITAL</span>
                  <div class="screen-qr" aria-hidden="true">
                    <span></span><span></span><span></span><span></span>
                    <span></span><span></span><span></span><span></span>
                    <span></span><span></span><span></span><span></span>
                  </div>
                  <span class="screen-card-foot">iOS · Android · REST API</span>
                </div>

                <div class="screen-footer-bars">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        }

        @case ('pose-ai') {
          <svg viewBox="0 0 560 340" fill="none" class="visual-svg" role="img" aria-label="Ilustración conceptual de análisis de postura Coach Virtual">
            <rect width="560" height="340" class="v-canvas" />
            <!-- Browser Chrome -->
            <rect x="28" y="24" width="504" height="292" rx="10" class="v-box" />
            <line x1="28" y1="54" x2="532" y2="54" class="v-grid" />
            <circle cx="46" cy="39" r="3.5" class="v-dot-muted" />
            <circle cx="58" cy="39" r="3.5" class="v-dot-muted" />
            <circle cx="70" cy="39" r="3.5" class="v-dot-muted" />
            <text x="92" y="43" class="v-meta">coachvirtualfis.netlify.app · MediaPipe / MoveNet</text>

            <!-- Viewport frame -->
            <rect x="48" y="72" width="278" height="224" rx="8" class="v-inner-panel" />
            <!-- Minimalist geometric pose skeleton -->
            <circle cx="187" cy="112" r="14" class="v-edge-accent" />
            <line x1="187" y1="126" x2="187" y2="188" class="v-edge-accent" />
            <line x1="142" y1="146" x2="232" y2="146" class="v-edge-accent" />
            <line x1="142" y1="146" x2="122" y2="184" class="v-edge-accent" />
            <line x1="232" y1="146" x2="256" y2="178" class="v-edge-accent" />
            <line x1="187" y1="188" x2="156" y2="238" class="v-edge-accent" />
            <line x1="156" y1="238" x2="144" y2="274" class="v-edge-accent" />
            <line x1="187" y1="188" x2="220" y2="236" class="v-edge-accent" />
            <line x1="220" y1="236" x2="232" y2="274" class="v-edge-accent" />
            <!-- Joint nodes -->
            <circle cx="142" cy="146" r="4" class="v-node-accent" />
            <circle cx="232" cy="146" r="4" class="v-node-accent" />
            <circle cx="187" cy="188" r="4" class="v-node-accent" />
            <circle cx="156" cy="238" r="4" class="v-node-accent" />
            <circle cx="220" cy="236" r="4" class="v-node-accent" />
            <!-- Angle arc -->
            <path d="M168 228 A 20 20 0 0 1 154 256" class="v-edge" stroke-dasharray="2 2" />

            <!-- Telemetry side column -->
            <rect x="344" y="72" width="168" height="66" rx="6" class="v-inner-panel" />
            <text x="358" y="96" class="v-kicker-accent">POSTURE ANALYSIS</text>
            <text x="358" y="118" class="v-label">Keypoint Tracking</text>

            <rect x="344" y="150" width="168" height="66" rx="6" class="v-inner-panel" />
            <text x="358" y="174" class="v-kicker">BIOMECHANICS</text>
            <text x="358" y="196" class="v-label">Joint Angle Feedback</text>

            <rect x="344" y="228" width="168" height="68" rx="6" class="v-inner-panel" />
            <text x="358" y="252" class="v-kicker">STACK</text>
            <text x="358" y="274" class="v-label">React · FastAPI · PG</text>
          </svg>
        }

        @case ('enterprise-ops') {
          <svg viewBox="0 0 560 220" fill="none" class="visual-svg visual-svg--compact" role="img" aria-label="Esquema conceptual Sistema MIP">
            <rect width="560" height="220" class="v-canvas" />
            <rect x="32" y="42" width="144" height="136" rx="8" class="v-box" />
            <text x="48" y="74" class="v-kicker">WEB APP</text>
            <text x="48" y="98" class="v-label">Vue.js Modules</text>
            <text x="48" y="122" class="v-meta">Operations &amp; Reports</text>

            <path d="M176 110 H208" class="v-edge-accent" />

            <rect x="208" y="42" width="144" height="136" rx="8" class="v-box-accent" />
            <text x="224" y="74" class="v-kicker-accent">CORE BACKEND</text>
            <text x="224" y="98" class="v-label">PHP · Laravel</text>
            <text x="224" y="122" class="v-meta">Incremental Migration</text>

            <path d="M352 110 H384" class="v-edge-accent" />

            <rect x="384" y="42" width="144" height="136" rx="8" class="v-box" />
            <text x="400" y="74" class="v-kicker">DATA LAYER</text>
            <text x="400" y="98" class="v-label">Optimized SQL</text>
            <text x="400" y="122" class="v-meta">Indexed Views &amp; Audits</text>
          </svg>
        }

        @case ('polyglot-mesh') {
          <svg viewBox="0 0 560 220" fill="none" class="visual-svg visual-svg--compact" role="img" aria-label="Diagrama conceptual microservicios inmobiliarios">
            <rect width="560" height="220" class="v-canvas" />
            <!-- Clients -->
            <rect x="28" y="48" width="118" height="52" rx="7" class="v-box" />
            <text x="42" y="79" class="v-label">Angular Web</text>
            <rect x="28" y="118" width="118" height="52" rx="7" class="v-box" />
            <text x="42" y="149" class="v-label">React Native</text>

            <!-- GraphQL Gateway -->
            <path d="M146 74 H188 M146 144 H188" class="v-edge" />
            <rect x="188" y="64" width="114" height="90" rx="8" class="v-box-accent" />
            <text x="202" y="96" class="v-kicker-accent">API LAYER</text>
            <text x="202" y="120" class="v-label">GraphQL</text>
            <text x="202" y="139" class="v-meta">Dockerized</text>

            <!-- Services -->
            <path d="M302 88 H348 M302 109 H348 M302 132 H348" class="v-edge-accent" />
            <rect x="348" y="34" width="184" height="42" rx="7" class="v-box" />
            <text x="364" y="60" class="v-label">NestJS · Core Domain</text>
            <rect x="348" y="88" width="184" height="42" rx="7" class="v-box" />
            <text x="364" y="114" class="v-label">Go · High-Speed Service</text>
            <rect x="348" y="142" width="184" height="42" rx="7" class="v-box" />
            <text x="364" y="168" class="v-label">Django · Listings &amp; PG</text>
          </svg>
        }
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .visual-frame {
      border-radius: var(--mc-radius-md);
      overflow: hidden;
      border: 1px solid var(--mc-border);
      background-color: var(--mc-surface-muted);
    }
    .visual-svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .v-canvas {
      fill: var(--mc-surface-muted);
    }
    .v-grid {
      stroke: var(--mc-border);
      stroke-width: 1;
    }
    .v-box {
      fill: var(--mc-surface);
      stroke: var(--mc-border-strong);
      stroke-width: 1;
    }
    .v-box-accent {
      fill: var(--mc-surface);
      stroke: var(--mc-accent);
      stroke-width: 1.4;
    }
    .v-inner-panel {
      fill: var(--mc-bg);
      stroke: var(--mc-border);
      stroke-width: 1;
    }
    .v-edge {
      stroke: var(--mc-border-strong);
      stroke-width: 1.5;
    }
    .v-edge-accent {
      stroke: var(--mc-accent);
      stroke-width: 1.75;
    }
    .v-node-accent {
      fill: var(--mc-accent);
    }
    .v-dot-muted {
      fill: var(--mc-border-strong);
    }
    .v-kicker,
    .v-kicker-accent {
      fill: var(--mc-ink-subtle);
      font: 500 9px/1 var(--mc-font-mono);
      letter-spacing: 0.08em;
    }
    .v-kicker-accent { fill: var(--mc-accent); font-weight: 600; }
    .v-label { fill: var(--mc-ink); font: 500 12px/1 var(--mc-font-sans); }
    .v-meta,
    .v-meta-accent { fill: var(--mc-ink-subtle); font: 400 9.5px/1 var(--mc-font-mono); }
    .v-meta-accent { fill: var(--mc-accent); font-weight: 600; }

    /* Editorial Dual Phone Mockup */
    .mobile-stage {
      position: relative;
      aspect-ratio: 560 / 340;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 60% 35%, var(--mc-accent-soft) 0%, transparent 65%),
        var(--mc-surface-muted);
      padding: 1.5rem;
      overflow: hidden;
    }
    .phone-device {
      position: relative;
      width: 158px;
      height: 274px;
      border-radius: 24px;
      padding: 8px;
      background-color: var(--mc-ink);
      box-shadow: var(--mc-shadow-lg);
      display: flex;
      flex-direction: column;
    }
    .phone-device--back {
      transform: translateX(22px) translateY(14px) rotate(-5deg);
      opacity: 0.9;
    }
    .phone-device--front {
      transform: translateX(-16px) translateY(-4px);
      z-index: 2;
    }
    .phone-notch {
      width: 44px;
      height: 5px;
      border-radius: 9999px;
      background-color: rgba(255, 255, 255, 0.22);
      margin: 2px auto 6px;
    }
    .phone-screen {
      flex: 1;
      border-radius: 17px;
      background-color: var(--mc-surface);
      padding: 12px 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      color: var(--mc-ink);
    }
    .screen-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .screen-brand {
      font-size: 10px;
      font-weight: 600;
      color: var(--mc-ink);
    }
    .screen-pill {
      font-family: var(--mc-font-mono);
      font-size: 7px;
      padding: 2px 5px;
      border-radius: 9999px;
      background-color: var(--mc-accent-soft);
      color: var(--mc-accent);
    }
    .screen-card {
      border-radius: 10px;
      border: 1px solid var(--mc-border);
      background-color: var(--mc-bg);
      padding: 10px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .screen-card-label {
      font-family: var(--mc-font-mono);
      font-size: 7px;
      letter-spacing: 0.08em;
      color: var(--mc-ink-subtle);
    }
    .screen-qr {
      width: 68px;
      height: 68px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      padding: 6px;
      border-radius: 6px;
      background-color: var(--mc-surface);
      border: 1px solid var(--mc-border);
    }
    .screen-qr span {
      border-radius: 1.5px;
      background-color: var(--mc-ink);
      opacity: 0.8;
    }
    .screen-qr span:nth-child(3n) {
      background-color: var(--mc-accent);
    }
    .screen-qr span:nth-child(5),
    .screen-qr span:nth-child(10) {
      opacity: 0.15;
    }
    .screen-card-foot {
      font-family: var(--mc-font-mono);
      font-size: 7px;
      color: var(--mc-ink-muted);
    }
    .screen-footer-bars {
      display: flex;
      justify-content: space-around;
      padding-top: 6px;
      border-top: 1px solid var(--mc-border);
    }
    .screen-footer-bars span {
      width: 18px;
      height: 3px;
      border-radius: 2px;
      background-color: var(--mc-border-strong);
    }
    .screen-footer-bars span:first-child {
      background-color: var(--mc-accent);
    }
    .screen-tag {
      font-family: var(--mc-font-mono);
      font-size: 7px;
      color: var(--mc-accent);
      letter-spacing: 0.06em;
    }
    .screen-notif {
      padding: 8px;
      border-radius: 8px;
      background-color: var(--mc-bg);
      border: 1px solid var(--mc-border);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .screen-notif strong {
      font-size: 9px;
      color: var(--mc-ink);
    }
    .screen-notif span {
      font-size: 8px;
      color: var(--mc-ink-muted);
    }
    .screen-lines { display: flex; flex-direction: column; gap: 6px; }
    .s-line { height: 5px; border-radius: 3px; background: var(--mc-border); }
    .s-line--lg { width: 90%; }
    .s-line--md { width: 68%; }
    .s-line--sm { width: 45%; }
    @media (max-width: 480px) {
      .phone-device { width: 128px; height: 220px; }
      .screen-qr { width: 52px; height: 52px; }
    }
  `,
})
export class ProjectVisual {
  readonly kind = input.required<ProjectVisualKind>();
}
