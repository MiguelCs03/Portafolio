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

            <defs><linearGradient id="loyalty-glow" x1="70" y1="48" x2="470" y2="300" gradientUnits="userSpaceOnUse"><stop stop-color="var(--mc-accent)" stop-opacity=".2"/><stop offset="1" stop-color="var(--mc-accent)" stop-opacity="0"/></linearGradient></defs>
            <rect x="24" y="22" width="512" height="296" rx="18" fill="url(#loyalty-glow)" />
            <text x="42" y="48" class="v-meta">PROGRAMA DE FIDELIZACIÓN</text>
            <text x="518" y="48" text-anchor="end" class="v-meta-accent">MULTICENTER</text>
            <!-- Loyalty card and points balance -->
            <rect x="40" y="76" width="218" height="224" rx="16" class="v-box-accent" />
            <text x="60" y="106" class="v-kicker-accent">TU TARJETA</text>
            <rect x="60" y="120" width="178" height="94" rx="12" class="v-box" />
            <circle cx="86" cy="151" r="12" class="v-node-accent" />
            <text x="108" y="154" class="v-kicker">SALDO DISPONIBLE</text>
            <text x="78" y="194" class="v-label" style="font-size:25px;font-weight:650">2.480 pts</text>
            <rect x="60" y="230" width="80" height="42" rx="8" class="v-box-accent" />
            <text x="74" y="256" class="v-kicker-accent">ACUMULAR</text>
            <rect x="150" y="230" width="88" height="42" rx="8" class="v-box" />
            <text x="164" y="256" class="v-kicker">CANJEAR</text>
            <!-- Purchase to rewards journey -->
            <path d="M270 164 H300 M354 164 H384" class="v-edge-accent" />
            <circle cx="312" cy="164" r="24" class="v-box-accent" />
            <text x="312" y="169" text-anchor="middle" class="v-kicker-accent">+</text>
            <rect x="384" y="88" width="136" height="68" rx="10" class="v-box" />
            <text x="400" y="116" class="v-kicker">COMPRA</text>
            <text x="400" y="139" class="v-label">QR · Multicard</text>
            <path d="M452 156 V190" class="v-edge-accent" />
            <rect x="384" y="190" width="136" height="76" rx="10" class="v-box-accent" />
            <text x="400" y="219" class="v-kicker-accent">BENEFICIO</text>
            <text x="400" y="243" class="v-label">Puntos + premios</text>
            <text x="274" y="224" text-anchor="middle" class="v-meta">ACUMULA</text>
            <text x="274" y="239" text-anchor="middle" class="v-meta">Y CANJEA</text>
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
                  <span class="screen-card-label">BENEFICIO PARA TI</span>
                  <div class="circle-offer-art" aria-hidden="true"><span class="offer-sun"></span><span class="offer-ring"></span><span class="offer-star">✦</span></div>
                  <strong class="offer-title">Vive el momento</strong>
                  <span class="screen-card-foot">Experiencias · Miembros</span>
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
            <rect x="28" y="24" width="504" height="292" rx="16" class="v-box" />
            <text x="50" y="54" class="v-kicker-accent">COACH VIRTUAL</text>
            <text x="510" y="54" text-anchor="end" class="v-meta">ENTRENAMIENTO GUIADO</text>
            <rect x="48" y="72" width="278" height="224" rx="12" class="v-inner-panel" />
            <path d="M76 262 H298" class="v-edge" />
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

            <rect x="344" y="72" width="168" height="92" rx="10" class="v-inner-panel" />
            <text x="360" y="98" class="v-kicker-accent">SESIÓN ACTUAL</text>
            <text x="360" y="124" class="v-label">Sentadilla</text>
            <text x="360" y="146" class="v-meta">Serie 2 · Repetición 8</text>
            <rect x="344" y="176" width="168" height="120" rx="10" class="v-box-accent" />
            <text x="360" y="203" class="v-kicker-accent">TÉCNICA</text>
            <text x="360" y="229" class="v-label">Buena postura</text>
            <rect x="360" y="247" width="128" height="7" rx="3.5" class="v-grid" />
            <rect x="360" y="247" width="100" height="7" rx="3.5" fill="var(--mc-accent)" />
            <text x="360" y="278" class="v-meta">Movimiento detectado</text>
          </svg>
        }

        @case ('enterprise-ops') {
          <svg viewBox="0 0 560 220" fill="none" class="visual-svg visual-svg--compact" role="img" aria-label="Esquema conceptual Sistema MIP">
            <rect width="560" height="220" class="v-canvas" />
            <text x="30" y="30" class="v-kicker-accent">CONTROL INTEGRADO DE PLAGAS</text>
            <text x="530" y="30" text-anchor="end" class="v-meta">SISTEMA MIP</text>
            <rect x="28" y="46" width="504" height="150" rx="12" class="v-box" />
            <!-- Site plan with inspection markers -->
            <rect x="48" y="64" width="206" height="112" rx="8" class="v-inner-panel" />
            <path d="M150 64 V176 M48 120 H254 M206 64 V120 H254 M98 120 V176" class="v-edge" />
            <circle cx="82" cy="91" r="9" class="v-node-accent" /><text x="82" y="94" text-anchor="middle" fill="var(--mc-bg)" style="font:700 8px var(--mc-font-sans)">1</text>
            <circle cx="181" cy="146" r="9" class="v-node-accent" /><text x="181" y="149" text-anchor="middle" fill="var(--mc-bg)" style="font:700 8px var(--mc-font-sans)">2</text>
            <text x="274" y="78" class="v-kicker-accent">VISITA TÉCNICA</text>
            <text x="274" y="103" class="v-label">Inspección del sitio</text>
            <text x="274" y="124" class="v-meta">Hallazgos · Tratamiento · Seguimiento</text>
            <rect x="274" y="141" width="112" height="30" rx="7" class="v-box-accent" />
            <text x="288" y="160" class="v-kicker-accent">REPORTE</text>
            <rect x="396" y="141" width="112" height="30" rx="7" class="v-box" />
            <text x="410" y="160" class="v-kicker">HISTORIAL</text>
          </svg>
        }

        @case ('polyglot-mesh') {
          <svg viewBox="0 0 560 220" fill="none" class="visual-svg visual-svg--compact" role="img" aria-label="Diagrama conceptual microservicios inmobiliarios">
            <rect width="560" height="220" class="v-canvas" />
            <text x="28" y="28" class="v-kicker-accent">ENCUENTRA TU PRÓXIMO ESPACIO</text>
            <text x="532" y="28" text-anchor="end" class="v-meta">PLATAFORMA INMOBILIARIA</text>
            <!-- Property listing cards -->
            <rect x="28" y="44" width="158" height="154" rx="10" class="v-box" />
            <rect x="40" y="56" width="134" height="72" rx="7" class="v-inner-panel" />
            <path d="M50 111 L79 82 L100 101 L117 86 L164 119 H50Z" fill="var(--mc-accent)" fill-opacity=".16" />
            <path d="M54 109 L80 85 L99 103 L117 88 L160 116" class="v-edge-accent" />
            <circle cx="145" cy="72" r="7" fill="var(--mc-accent)" fill-opacity=".7" />
            <text x="42" y="148" class="v-kicker-accent">EN VENTA</text>
            <text x="42" y="171" class="v-label">Casa · 3 dormitorios</text>
            <text x="42" y="188" class="v-meta">Santa Cruz de la Sierra</text>
            <rect x="202" y="44" width="158" height="154" rx="10" class="v-box" />
            <rect x="214" y="56" width="134" height="72" rx="7" class="v-inner-panel" />
            <path d="M230 110 V85 L247 72 L264 85 V110 M272 110 V80 L291 67 L328 91 V110" class="v-edge-accent" />
            <rect x="240" y="94" width="10" height="16" class="v-box" /><rect x="296" y="92" width="11" height="13" class="v-box" />
            <text x="216" y="148" class="v-kicker-accent">EN ALQUILER</text>
            <text x="216" y="171" class="v-label">Departamento · 2 dorm.</text>
            <text x="216" y="188" class="v-meta">Publicación verificada</text>
            <rect x="376" y="44" width="156" height="154" rx="10" class="v-box-accent" />
            <circle cx="454" cy="91" r="27" class="v-inner-panel" />
            <path d="M440 94 L451 105 L470 79" class="v-edge-accent" />
            <text x="392" y="142" class="v-kicker-accent">BÚSQUEDA SIMPLE</text>
            <text x="392" y="165" class="v-label">Explora · Compara</text>
            <text x="392" y="184" class="v-label">· Conecta</text>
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
    .circle-offer-art {
      position: relative;
      width: 76px;
      height: 64px;
      overflow: hidden;
      border-radius: 8px;
      background: linear-gradient(145deg, var(--mc-accent-soft), var(--mc-bg));
      display: grid;
      place-items: center;
    }
    .offer-sun {
      width: 29px;
      height: 29px;
      border-radius: 50%;
      background: var(--mc-accent);
      opacity: 0.82;
    }
    .offer-ring {
      position: absolute;
      width: 57px;
      height: 57px;
      border: 1px solid var(--mc-accent);
      border-radius: 50%;
      opacity: 0.55;
    }
    .offer-star {
      position: absolute;
      right: 12px;
      top: 8px;
      color: var(--mc-accent);
      font-size: 12px;
    }
    .offer-title {
      color: var(--mc-ink);
      font-size: 8px;
      font-weight: 650;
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
