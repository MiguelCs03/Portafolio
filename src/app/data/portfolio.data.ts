import {
  AiWorkflowStage,
  EducationItem,
  ExperienceItem,
  FocusArea,
  LocalizedText,
  NavItem,
  ProfileMetadata,
  ProjectCaseStudy,
  TechCategory,
} from '../models/portfolio.models';

export const PROFILE_METADATA: ProfileMetadata = {
  fullName: 'Miguel Angel Cesary Sorioco',
  brandName: 'Miguel Cesary',
  role: {
    es: 'Full Stack Developer',
    en: 'Full Stack Developer',
  },
  specialization: {
    es: 'Backend, microservicios y soluciones cloud',
    en: 'Backend, microservices & cloud solutions',
  },
  location: 'Santa Cruz de la Sierra, Bolivia',
  coordinates: '17°47′S · 63°11′W',
  email: 'mangelcs2003@gmail.com',
  githubUrl: 'https://github.com/MiguelCs03',
  linkedinUrl: 'https://www.linkedin.com/in/miguel-cesary/',
  websiteUrl: 'https://miguelcesary.dev/',
  portraitPath: 'images/profile/miguel-cesary.webp',
  cvPath: 'cv/Miguel-Cesary-CV.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: { es: 'Inicio', en: 'Home' } },
  { id: 'about', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'experience', label: { es: 'Experiencia', en: 'Experience' } },
  { id: 'projects', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'technologies', label: { es: 'Tecnologías', en: 'Stack' } },
  { id: 'contact', label: { es: 'Contacto', en: 'Contact' } },
];

export const UI_COPY = {
  skipToContent: {
    es: 'Saltar al contenido principal',
    en: 'Skip to main content',
  },
  header: {
    downloadCv: { es: 'Descargar CV', en: 'Download CV' },
    cvShort: { es: 'CV', en: 'CV' },
    openMenu: { es: 'Abrir menú de navegación', en: 'Open navigation menu' },
    closeMenu: { es: 'Cerrar menú de navegación', en: 'Close navigation menu' },
    switchToLight: { es: 'Cambiar a modo claro', en: 'Switch to light mode' },
    switchToDark: { es: 'Cambiar a modo oscuro', en: 'Switch to dark mode' },
    switchLang: { es: 'Cambiar idioma a inglés', en: 'Switch language to Spanish' },
  },
  hero: {
    greeting: {
      es: 'Hola, soy Miguel Cesary',
      en: "Hi, I'm Miguel Cesary",
    },
    availability: {
      es: 'Santa Cruz de la Sierra, Bolivia · Disponible para oportunidades remotas',
      en: 'Santa Cruz de la Sierra, Bolivia · Open to remote opportunities',
    },
    headlineLead: {
      es: 'Construyo software que conecta',
      en: 'I build software that connects',
    },
    headlineAccent: {
      es: 'negocio, arquitectura y producción.',
      en: 'business, architecture, and production.',
    },
    summary: {
      es: 'Desarrollador Full Stack con foco en backend, microservicios e integraciones empresariales. Actualmente desarrollo MultiPuntos y servicios en producción para Multicenter con NestJS, PostgreSQL, Angular y AWS.',
      en: 'Full Stack Developer focused on backend engineering, microservices, and enterprise integrations. Currently building MultiPuntos and production services at Multicenter with NestJS, PostgreSQL, Angular, and AWS.',
    },
    primaryCta: { es: 'Ver proyectos', en: 'View projects' },
    secondaryCta: { es: 'Descargar CV', en: 'Download CV' },
    tertiaryCta: { es: 'Contactar', en: 'Get in touch' },
    portraitAlt: {
      es: 'Retrato profesional de Miguel Cesary, desarrollador Full Stack',
      en: 'Professional portrait of Miguel Cesary, Full Stack Developer',
    },
    portraitRoleCaption: {
      es: 'Full Stack · Backend & Cloud',
      en: 'Full Stack · Backend & Cloud',
    },
    portraitFallbackNote: {
      es: 'Retrato editorial · Miguel Cesary',
      en: 'Editorial portrait · Miguel Cesary',
    },
    scrollCue: {
      es: 'Explorar recorrido',
      en: 'Explore profile',
    },
  },
  about: {
    index: '01',
    eyebrow: { es: 'Sobre mí', en: 'About' },
    title: {
      es: 'Entender el sistema completo, desde el dominio hasta la interfaz.',
      en: 'Understanding the full system, from business rules to the final interface.',
    },
    paragraphs: [
      {
        es: 'Soy desarrollador Full Stack y egresado de Ingeniería en Sistemas de la Universidad Autónoma Gabriel René Moreno. Me interesa comprender cómo se conectan la lógica de negocio, la persistencia de datos, la arquitectura y la experiencia de quien utiliza el producto.',
        en: 'I am a Full Stack Developer and Systems Engineering graduate from Universidad Autónoma Gabriel René Moreno. I focus on understanding how business logic, data persistence, system architecture, and end-user experience fit together.',
      },
      {
        es: 'Hoy desarrollo soluciones empresariales, microservicios e integraciones que operan en producción. Disfruto investigar incidencias reales, reducir fricción operativa, optimizar consultas y automatizar tareas repetitivas para entregar software más confiable.',
        en: 'Today I build enterprise solutions, microservices, and production integrations. I enjoy investigating real-world incidents, removing operational friction, optimizing queries, and automating repetitive workflows to ship more reliable software.',
      },
      {
        es: 'Mi crecimiento apunta a la ingeniería backend, sistemas distribuidos, infraestructura cloud y DevSecOps, priorizando buenas prácticas y automatización en todo el ciclo de desarrollo.',
        en: 'My focus is growing deeper in backend engineering, distributed systems, cloud infrastructure, and DevSecOps, prioritizing clean engineering practices and automation across the software lifecycle.',
      },
    ] as LocalizedText[],
    areasHeading: {
      es: 'Áreas de enfoque',
      en: 'Core focus areas',
    },
  },
  experience: {
    index: '02',
    eyebrow: { es: 'Experiencia profesional', en: 'Professional Experience' },
    title: {
      es: 'Trayectoria construyendo software en producción.',
      en: 'Track record shipping production software.',
    },
    intro: {
      es: 'Responsabilidad directa en plataformas de fidelización y sistemas empresariales, combinada con colaboración transversal en ecosistemas de alto alcance.',
      en: 'Direct ownership across loyalty platforms and business systems, paired with cross-team collaboration on high-scale enterprise ecosystems.',
    },
    currentBadge: { es: 'Actualidad', en: 'Current' },
    responsibilitiesLabel: { es: 'Aportes y responsabilidades', en: 'Key contributions' },
  },
  projects: {
    index: '03',
    eyebrow: { es: 'Proyectos destacados', en: 'Selected Work' },
    title: {
      es: 'Casos de estudio técnicos.',
      en: 'Technical case studies.',
    },
    intro: {
      es: 'Sistemas en producción, aplicaciones móviles publicadas y proyectos de arquitectura. Cada caso detalla el problema, mi responsabilidad concreta y las decisiones técnicas tomadas.',
      en: 'Production systems, published mobile apps, and architecture projects. Each case outlines the problem, my concrete scope of ownership, and the technical trade-offs behind it.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      production: { es: 'Producción', en: 'Production' },
      mobile: { es: 'Móvil', en: 'Mobile' },
      'ai-academic': { es: 'IA & Arquitectura', en: 'AI & Architecture' },
    },
    readCaseStudy: { es: 'Ver caso de estudio', en: 'Read case study' },
    modal: {
      close: { es: 'Cerrar detalle del proyecto', en: 'Close project detail' },
      context: { es: 'Contexto', en: 'Context' },
      problem: { es: 'Problema que resuelve', en: 'Problem' },
      responsibility: { es: 'Mi responsabilidad', en: 'My responsibility' },
      solution: { es: 'Solución implementada', en: 'Implemented solution' },
      decisions: { es: 'Decisiones técnicas relevantes', en: 'Key technical decisions' },
      impact: { es: 'Resultado e impacto', en: 'Outcome & impact' },
      stack: { es: 'Tecnologías utilizadas', en: 'Tech stack' },
      links: { es: 'Enlaces verificados', en: 'Verified links' },
      privateBadge: { es: 'Entorno corporativo privado', en: 'Private corporate environment' },
    },
  },
  aiWorkflow: {
    index: '04',
    eyebrow: { es: 'IA aplicada a la ingeniería', en: 'AI-Augmented Engineering' },
    title: {
      es: 'Cómo integro agentes e infraestructura MCP en mi flujo de desarrollo.',
      en: 'How I integrate coding agents and MCP into my engineering workflow.',
    },
    intro: {
      es: 'No se trata de delegar el criterio técnico, sino de orquestar agentes de programación conectados a documentación viva, colecciones de API y control de versiones para acelerar investigación, implementación y diagnóstico con revisión humana rigurosa.',
      en: 'Rather than outsourcing engineering judgment, I orchestrate coding agents connected to living documentation, API collections, and version control to speed up research, implementation, and debugging under strict human code review.',
    },
    interactiveHint: {
      es: 'Selecciona cada etapa del flujo para inspeccionar herramientas y prácticas.',
      en: 'Select any stage in the workflow to inspect tools and engineering practices.',
    },
    toolsLabel: { es: 'Herramientas que utilizo', en: 'Tools in this stage' },
    practicesLabel: { es: 'Aplicación práctica', en: 'In practice' },
    disclaimer: {
      es: 'Enfoque práctico en ingeniería asistida por IA y automatización del ciclo de desarrollo; cada cambio propuesto por agentes pasa por validación técnica y pruebas.',
      en: 'Practical focus on AI-assisted software engineering and workflow automation; every agent proposal is reviewed, tested, and validated manually.',
    },
  },
  technologies: {
    index: '04',
    eyebrow: { es: 'Tecnologías y herramientas', en: 'Technologies & Tools' },
    title: {
      es: 'Stack organizado por dominio y contexto real de uso.',
      en: 'Stack organized by domain and real-world usage.',
    },
    intro: {
      es: 'Distingo de forma transparente las herramientas que opero a diario en entornos productivos de aquellas aplicadas en proyectos académicos o formación continua.',
      en: 'A transparent view separating technologies I run daily in production from those used in academic projects and ongoing training.',
    },
    legendProduction: { es: 'Uso profesional en producción', en: 'Production experience' },
    legendApplied: { es: 'Proyectos académicos / formación', en: 'Academic projects / training' },
  },
  education: {
    index: '05',
    eyebrow: { es: 'Formación académica', en: 'Education' },
    title: {
      es: 'Base formal en ingeniería de sistemas e infraestructura cloud.',
      en: 'Formal foundations in systems engineering and cloud infrastructure.',
    },
  },
  contact: {
    index: '06',
    eyebrow: { es: 'Contacto', en: 'Contact' },
    title: {
      es: 'Construyamos algo juntos.',
      en: "Let's build something together.",
    },
    intro: {
      es: 'Estoy abierto a oportunidades profesionales en ingeniería Full Stack, Backend y Cloud, así como a proyectos y colaboraciones técnicas.',
      en: 'I am open to Full Stack, Backend, and Cloud engineering roles, as well as focused product collaborations.',
    },
    copyEmail: { es: 'Copiar correo', en: 'Copy email' },
    copiedEmail: { es: 'Correo copiado', en: 'Email copied' },
    downloadCv: { es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' },
    locationLabel: { es: 'Ubicación', en: 'Location' },
    remoteNote: {
      es: 'Disponible para equipos remotos e híbridos',
      en: 'Available for remote and international teams',
    },
    formTitle: { es: 'Envíame un mensaje directo', en: 'Send a direct message' },
    labelName: { es: 'Nombre', en: 'Name' },
    placeholderName: { es: 'Tu nombre o empresa', en: 'Your name or company' },
    labelEmail: { es: 'Correo electrónico', en: 'Email address' },
    placeholderEmail: { es: 'nombre@empresa.com', en: 'name@company.com' },
    labelMessage: { es: 'Mensaje', en: 'Message' },
    placeholderMessage: {
      es: 'Cuéntame sobre el rol, proyecto o desafío técnico...',
      en: 'Tell me about the role, project, or technical challenge...',
    },
    submitBtn: { es: 'Enviar mensaje', en: 'Send message' },
    submittingBtn: { es: 'Enviando...', en: 'Sending...' },
    validationName: { es: 'Ingresa tu nombre.', en: 'Please enter your name.' },
    validationEmail: {
      es: 'Ingresa un correo electrónico válido.',
      en: 'Please enter a valid email address.',
    },
    validationMessage: {
      es: 'Escribe un mensaje breve (al menos 10 caracteres).',
      en: 'Please write a short message (at least 10 characters).',
    },
    sentTitle: { es: 'Mensaje enviado', en: 'Message sent' },
    sentDescription: {
      es: 'Gracias por escribir. Recibí tu mensaje en mangelcs2003@gmail.com y te responderé a la brevedad.',
      en: 'Thank you for reaching out. Your message was delivered to mangelcs2003@gmail.com and I will reply soon.',
    },
    sendAnother: { es: 'Enviar otro mensaje', en: 'Send another message' },
    errorFallback: {
      es: 'No fue posible enviar el formulario en este momento. Puedes escribirme directamente por correo:',
      en: 'Could not submit the form right now. You can reach me directly via email:',
    },
    openMailClient: { es: 'Abrir cliente de correo', en: 'Open email client' },
  },
  footer: {
    builtWith: {
      es: 'Diseñado y desarrollado con Angular · Santa Cruz de la Sierra, Bolivia',
      en: 'Designed & built with Angular · Santa Cruz de la Sierra, Bolivia',
    },
    backToTop: { es: 'Volver arriba', en: 'Back to top' },
  },
  notFound: {
    eyebrow: { es: 'Error 404', en: 'Error 404' },
    title: {
      es: 'Esta ruta no existe en el portafolio.',
      en: 'This page does not exist.',
    },
    description: {
      es: 'El enlace puede estar desactualizado o mal escrito. Puedes volver al inicio para ver mis proyectos y experiencia.',
      en: 'The link may be outdated or mistyped. Return to the main page to explore my projects and experience.',
    },
    cta: { es: 'Volver al inicio', en: 'Back to home' },
  },
} as const;

export const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: { es: 'Backend y arquitectura', en: 'Backend & architecture' },
    description: {
      es: 'Diseño de microservicios con NestJS y TypeScript, lógica transaccional en PostgreSQL y modelado claro orientado al negocio.',
      en: 'Microservices design with NestJS and TypeScript, transactional logic in PostgreSQL, and clean domain-oriented modeling.',
    },
  },
  {
    index: '02',
    title: { es: 'Desarrollo web', en: 'Web engineering' },
    description: {
      es: 'Interfaces administrativas y productos web mantenibles con Angular, React y Vue.js, cuidando rendimiento y claridad operativa.',
      en: 'Maintainable admin consoles and web products with Angular, React, and Vue.js, prioritizing performance and usability.',
    },
  },
  {
    index: '03',
    title: { es: 'Cloud e infraestructura', en: 'Cloud & infrastructure' },
    description: {
      es: 'Despliegues en AWS, contenedores con Docker, diagnóstico de producción con CloudWatch y automatización con IaC.',
      en: 'AWS deployments, Docker containerization, production diagnostics with CloudWatch, and Infrastructure as Code automation.',
    },
  },
  {
    index: '04',
    title: { es: 'Automatización e integración', en: 'Automation & integration' },
    description: {
      es: 'Integración de pasarelas de pago, comercio electrónico (VTEX) y automatización de procesos operativos para reducir errores manuales.',
      en: 'Integrating payment gateways, e-commerce platforms (VTEX), and operational automations to reduce manual errors.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'multicenter',
    company: 'Multicenter',
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    period: {
      es: 'Abril 2026 — Actualidad',
      en: 'April 2026 — Present',
    },
    location: 'Santa Cruz de la Sierra, Bolivia',
    current: true,
    summary: {
      es: 'Desarrollo de plataformas transaccionales, microservicios e integraciones de comercio electrónico en el sector retail.',
      en: 'Building transactional platforms, microservices, and e-commerce integrations in the retail sector.',
    },
    ownershipNote: {
      es: 'Responsable principal del desarrollo de MultiPuntos (~70.000 clientes) y colaborador técnico en otros sistemas empresariales del ecosistema (~600.000 clientes).',
      en: 'Primary developer responsible for MultiPuntos (~70,000 customers) and contributor across broader enterprise systems (~600,000 customers).',
    },
    highlights: [
      {
        es: 'Responsable del desarrollo de MultiPuntos, plataforma de fidelización con aproximadamente 70.000 clientes activos.',
        en: 'Responsible for building MultiPuntos, a customer loyalty platform serving approximately 70,000 customers.',
      },
      {
        es: 'Construcción de microservicios desde cero con NestJS y TypeScript, con lógica transaccional y persistencia sobre PostgreSQL y TypeORM.',
        en: 'Built microservices from scratch using NestJS and TypeScript with transactional logic and PostgreSQL/TypeORM persistence.',
      },
      {
        es: 'Implementación del prorrateo de pagos mixtos mediante QR y Multicard en la integración con VTEX, y corrección de inconsistencias de redondeo en transacciones financieras.',
        en: 'Implemented mixed-payment proration (QR + Multicard) for VTEX e-commerce integration and resolved financial rounding discrepancies.',
      },
      {
        es: 'Desarrollo de interfaces administrativas con Angular y PrimeNG, optimización de tiempos de respuesta en APIs y automatización de procesos internos.',
        en: 'Developed internal admin interfaces with Angular and PrimeNG, optimized API response times, and automated operational processes.',
      },
      {
        es: 'Participación en despliegues sobre AWS, diagnóstico de incidencias en producción con CloudWatch y colaboración en sistemas empresariales que reúnen alrededor de 600.000 clientes.',
        en: 'Participated in AWS deployments, diagnosed production incidents via CloudWatch, and collaborated on enterprise platforms totaling ~600,000 customers.',
      },
    ],
    technologies: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'TypeORM',
      'Angular',
      'PrimeNG',
      'VTEX',
      'Docker',
      'AWS',
      'CloudWatch',
    ],
  },
  {
    id: 'intecruz',
    company: 'Intecruz',
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    period: {
      es: 'Agosto 2025 — Abril 2026',
      en: 'August 2025 — April 2026',
    },
    location: 'Santa Cruz de la Sierra, Bolivia',
    summary: {
      es: 'Desarrollo web y móvil para plataformas comerciales y operativas; evolución desde pasantía hasta posición fija dentro del equipo.',
      en: 'Web and mobile development for commercial and operational platforms; progressed from internship to a full-time engineering role.',
    },
    highlights: [
      {
        es: 'Desarrollo de aplicaciones empresariales y mantenimiento evolutivo con PHP, Laravel y Vue.js.',
        en: 'Developed and maintained enterprise web applications using PHP, Laravel, and Vue.js.',
      },
      {
        es: 'Migración y actualización progresiva de tecnologías junto con optimización de consultas y vistas SQL.',
        en: 'Executed incremental technology upgrades alongside SQL query and database view optimizations.',
      },
      {
        es: 'Implementación de funcionalidades clave para sistemas especializados de gestión y control de plagas (Sistema MIP).',
        en: 'Delivered core operational features for specialized pest control management platforms (Sistema MIP).',
      },
      {
        es: 'Desarrollo móvil con Flutter y participación activa en la publicación oficial de Círculo Rojo en Google Play y App Store.',
        en: 'Built mobile features in Flutter and contributed to the official release of Círculo Rojo on Google Play and the Apple App Store.',
      },
    ],
    technologies: ['PHP', 'Laravel', 'Vue.js', 'Flutter', 'Dart', 'SQL', 'Firebase', 'REST APIs'],
  },
  {
    id: 'polikratos',
    company: 'Consultora Polikratos',
    role: {
      es: 'Pasantía en Análisis de Datos',
      en: 'Data Analysis Intern',
    },
    period: {
      es: '2025',
      en: '2025',
    },
    location: 'Santa Cruz de la Sierra, Bolivia',
    summary: {
      es: 'Extracción, limpieza y análisis exploratorio de conjuntos de datos para respaldar informes y documentación técnica.',
      en: 'Data extraction, processing, and exploratory analysis to support business reports and technical documentation.',
    },
    highlights: [
      {
        es: 'Extracción, estructuración y procesamiento de datos provenientes de múltiples fuentes.',
        en: 'Extracted, cleaned, and structured datasets from multiple operational sources.',
      },
      {
        es: 'Análisis exploratorio con Python para detectar patrones y sintetizar hallazgos clave.',
        en: 'Performed exploratory data analysis in Python to surface patterns and key findings.',
      },
      {
        es: 'Elaboración de informes claros y documentación técnica reproducible para el equipo consultor.',
        en: 'Produced clear analytical reports and reproducible technical documentation.',
      },
    ],
    technologies: ['Python', 'Análisis exploratorio', 'Procesamiento de datos', 'Documentación técnica'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'multipuntos',
    index: '01',
    title: 'MultiPuntos',
    subtitle: {
      es: 'Plataforma de fidelización e integraciones transaccionales para Multicenter',
      en: 'Customer loyalty platform & transactional integrations for Multicenter',
    },
    category: 'production',
    categoryLabel: { es: 'Producción · Retail & Fintech', en: 'Production · Retail & Fintech' },
    featured: true,
    year: '2026',
    scopeBadge: { es: 'Responsable de desarrollo', en: 'Lead Developer / Owner' },
    context: {
      es: 'Multicenter necesitaba consolidar y evolucionar su programa de fidelización para aproximadamente 70.000 clientes, integrando acumulación, canje y reglas comerciales con sus canales de venta físicos y digitales.',
      en: 'Multicenter needed to build and evolve its loyalty program serving ~70,000 customers, integrating point accrual, redemption, and commercial rules across retail and e-commerce channels.',
    },
    problem: {
      es: 'La gestión de puntos exigía consistencia transaccional estricta frente a compras con pagos mixtos (QR y Multicard en VTEX), reglas de negocio variables y diferencias de redondeo que podían afectar la conciliación financiera.',
      en: 'Managing loyalty balances required strict transactional consistency across mixed-payment orders (QR and Multicard on VTEX), evolving business rules, and rounding edge cases that risked financial discrepancies.',
    },
    responsibility: {
      es: 'Responsable principal del desarrollo backend y panel administrativo de MultiPuntos: diseño de microservicios desde cero, persistencia transaccional, integración con VTEX, optimización de APIs y soporte en despliegues sobre AWS.',
      en: 'Primary developer for MultiPuntos backend services and admin portal: building microservices from scratch, transactional persistence, VTEX payment integration, API optimization, and AWS deployment support.',
    },
    solution: {
      es: 'Arquitectura distribuida de microservicios en NestJS y TypeScript respaldada por PostgreSQL y TypeORM, integrada con VTEX para prorrateo de pagos mixtos y acompañada de un módulo administrativo en Angular y PrimeNG con observabilidad en AWS CloudWatch.',
      en: 'Distributed NestJS/TypeScript microservices architecture backed by PostgreSQL and TypeORM, integrated with VTEX for mixed-payment proration, paired with an Angular + PrimeNG admin portal and AWS CloudWatch diagnostics.',
    },
    technicalDecisions: [
      {
        es: 'Separación modular por responsabilidades de negocio en microservicios NestJS para aislar acumulación, canje y administración de clientes.',
        en: 'Modular domain separation across NestJS microservices to isolate point accrual, redemption, and customer administration.',
      },
      {
        es: 'Cálculo determinístico de prorrateo para pagos mixtos (QR + Multicard) y corrección de precisión decimal para eliminar descuadres de redondeo.',
        en: 'Deterministic proration algorithm for mixed QR + Multicard payments with decimal precision safeguards to eliminate rounding drift.',
      },
      {
        es: 'Optimización de consultas e índices en PostgreSQL/TypeORM y monitoreo de incidencias reales en producción mediante CloudWatch.',
        en: 'PostgreSQL/TypeORM query and index optimization paired with production incident triage in AWS CloudWatch.',
      },
    ],
    impact: {
      es: 'Plataforma operativa en producción dando soporte a ~70.000 clientes, con conciliación financiera más consistente, menor latencia en endpoints críticos y procesos administrativos automatizados.',
      en: 'Running in production for ~70,000 customers with consistent financial reconciliation, faster critical API responses, and automated admin workflows.',
    },
    technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Angular', 'PrimeNG', 'Docker', 'AWS'],
    visualKind: 'architecture',
    visualCaption: {
      es: 'Esquema conceptual de arquitectura (sin datos ni endpoints privados)',
      en: 'Conceptual architecture diagram (no private data or endpoints)',
    },
    links: [
      {
        label: { es: 'Ver referencia pública en Multicenter', en: 'View public reference at Multicenter' },
        url: 'https://www.multicenter.com/medios-de-pago',
        kind: 'primary',
      },
    ],
  },
  {
    id: 'circulo-rojo',
    index: '02',
    title: 'Círculo Rojo',
    subtitle: {
      es: 'Aplicación móvil comercial en Flutter y plataforma web operativa',
      en: 'Commercial Flutter mobile application & operational web platform',
    },
    category: 'mobile',
    categoryLabel: { es: 'Producción · Mobile & Web', en: 'Production · Mobile & Web' },
    featured: true,
    year: '2025 — 2026',
    scopeBadge: { es: 'Desarrollo móvil y publicación', en: 'Mobile Development & Release' },
    context: {
      es: 'Producto comercial desarrollado durante mi etapa en Intecruz para brindar a clientes y miembros acceso directo desde sus teléfonos a servicios, beneficios y comunicación en tiempo real.',
      en: 'Commercial product developed during my tenure at Intecruz to give customers and members direct mobile access to services, benefits, and real-time updates.',
    },
    problem: {
      es: 'Se requería llevar la experiencia de la plataforma a iOS y Android con una base de código unificada, integración confiable con APIs REST existentes y notificaciones push estables cumpliendo los requisitos de publicación de ambas tiendas.',
      en: 'The platform needed a unified iOS and Android experience integrated reliably with existing REST APIs, stable push notifications, and full compliance with Apple App Store and Google Play review guidelines.',
    },
    responsibility: {
      es: 'Desarrollo de vistas y flujos móviles en Flutter/Dart, consumo de APIs REST, configuración de notificaciones con Firebase y participación en el proceso de empaquetado y publicación en Google Play y App Store.',
      en: 'Built Flutter/Dart mobile screens and flows, integrated REST APIs, configured Firebase push notifications, and participated in packaging and releasing to Google Play and App Store.',
    },
    solution: {
      es: 'Aplicación multiplataforma en Flutter conectada a la API comercial, con notificaciones push vía Firebase y acompañamiento de la plataforma web para la gestión integral de miembros.',
      en: 'Cross-platform Flutter app connected to the commercial REST backend with Firebase push notifications, complemented by the web platform for member operations.',
    },
    technicalDecisions: [
      {
        es: 'Código único en Flutter y Dart para mantener paridad visual y reducir tiempos de mantenimiento entre Android e iOS.',
        en: 'Single Flutter/Dart codebase to maintain visual parity and lower maintenance overhead across Android and iOS.',
      },
      {
        es: 'Integración estructurada con Firebase Cloud Messaging y manejo limpio de estados de red y sesión.',
        en: 'Structured Firebase Cloud Messaging integration with resilient network and session state handling.',
      },
    ],
    impact: {
      es: 'Aplicación publicada y disponible públicamente tanto en Google Play como en Apple App Store.',
      en: 'Successfully released and publicly available on both Google Play and the Apple App Store.',
    },
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Push Notifications', 'iOS & Android'],
    visualKind: 'mobile-suite',
    visualCaption: {
      es: 'Mockup editorial conceptual · Enlaces oficiales a tiendas verificados',
      en: 'Conceptual editorial device mockup · Verified official store links',
    },
    links: [
      {
        label: { es: 'Google Play', en: 'Google Play' },
        url: 'https://play.google.com/store/apps/details?id=com.circulorojo.intecruz',
        kind: 'store-play',
      },
      {
        label: { es: 'App Store', en: 'App Store' },
        url: 'https://apps.apple.com/bo/app/circulo-rojo/id6759011308',
        kind: 'store-apple',
      },
      {
        label: { es: 'Sitio web', en: 'Website' },
        url: 'https://circulorojo.com.bo/',
        kind: 'web',
      },
    ],
  },
  {
    id: 'coach-virtual',
    index: '03',
    title: 'Coach Virtual con IA',
    subtitle: {
      es: 'Análisis biomecánico y reconocimiento de postura en ejercicios físicos',
      en: 'Biomechanical analysis & posture recognition for physical exercise',
    },
    category: 'ai-academic',
    categoryLabel: { es: 'Proyecto Académico · Visión por Computadora', en: 'Academic Project · Computer Vision' },
    featured: true,
    year: '2025',
    scopeBadge: { es: 'Full Stack & Integración IA', en: 'Full Stack & AI Integration' },
    context: {
      es: 'Proyecto académico enfocado en acercar retroalimentación postural accesible para entrenamiento físico y fisioterapia utilizando visión por computadora desde el navegador.',
      en: 'Academic project focused on delivering accessible posture feedback for fitness and physiotherapy using computer vision directly from the web.',
    },
    problem: {
      es: 'Ejecutar ejercicios sin supervisión aumenta el riesgo de mala postura o lesiones, mientras que el análisis biomecánico tradicional requiere equipamiento costoso.',
      en: 'Performing exercises unsupervised increases the risk of poor form or injury, while traditional biomechanical analysis requires expensive specialized hardware.',
    },
    responsibility: {
      es: 'Diseño e integración de la aplicación web, procesamiento de puntos corporales y ángulos articulares, persistencia de sesiones y presentación de recomendaciones de mejora.',
      en: 'Designed and integrated the web application, body-keypoint and joint-angle processing pipeline, session persistence, and actionable posture recommendations.',
    },
    solution: {
      es: 'Aplicación web en React conectada a un backend Python con FastAPI y PostgreSQL, integrando detección de puntos clave corporales (MediaPipe / MoveNet) para evaluar postura, registrar sesiones y guiar al usuario.',
      en: 'React web application backed by Python/FastAPI and PostgreSQL, integrating body-keypoint detection (MediaPipe / MoveNet) to evaluate form, track progress, and provide feedback.',
    },
    technicalDecisions: [
      {
        es: 'Evaluación geométrica de ángulos articulares a partir de keypoints detectados en video para ofrecer métricas interpretables.',
        en: 'Geometric joint-angle calculation from video keypoints to generate clear, interpretable posture feedback.',
      },
      {
        es: 'Separación entre interfaz reactiva (React) y API de procesamiento y seguimiento (FastAPI + PostgreSQL).',
        en: 'Clean separation between the responsive React frontend and the FastAPI + PostgreSQL tracking backend.',
      },
    ],
    impact: {
      es: 'Demostración funcional desplegada en línea que valida análisis de movimiento, seguimiento de progreso y recomendaciones personalizadas.',
      en: 'Live deployed web prototype validating movement analysis, progress tracking, and personalized exercise guidance.',
    },
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'MediaPipe', 'MoveNet'],
    visualKind: 'pose-ai',
    visualCaption: {
      es: 'Ilustración conceptual del análisis de keypoints biomecánicos',
      en: 'Conceptual illustration of biomechanical keypoint analysis',
    },
    links: [
      {
        label: { es: 'Abrir demostración en vivo', en: 'Open live demo' },
        url: 'https://coachvirtualfis.netlify.app/',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'sistema-mip',
    index: '04',
    title: 'Sistema MIP',
    subtitle: {
      es: 'Plataforma empresarial de gestión y control integrado de plagas',
      en: 'Enterprise integrated pest management platform',
    },
    category: 'production',
    categoryLabel: { es: 'Producción · Software Empresarial', en: 'Production · Enterprise Software' },
    featured: false,
    year: '2025 — 2026',
    scopeBadge: { es: 'Evolución, migración y SQL', en: 'Feature Delivery & SQL Optimization' },
    context: {
      es: 'Sistema operativo privado desarrollado en Intecruz para gestionar inspecciones técnicas, clientes industriales, historial de servicios y reportes de control de plagas.',
      en: 'Private operational system built at Intecruz to manage technical inspections, industrial clients, service history, and pest control reporting.',
    },
    problem: {
      es: 'El crecimiento operativo exigía incorporar nuevas funcionalidades, modernizar componentes heredados y mejorar el rendimiento de consultas y vistas SQL con alto volumen histórico.',
      en: 'Operational growth demanded new workflows, gradual modernization of legacy modules, and faster SQL queries and views over growing historical tables.',
    },
    responsibility: {
      es: 'Desarrollo de nuevos módulos funcionales en Laravel y Vue.js, mantenimiento correctivo y evolutivo, migración tecnológica incremental y optimización de consultas SQL.',
      en: 'Delivered new feature modules in Laravel and Vue.js, handled ongoing maintenance, drove incremental technology upgrades, and optimized SQL queries.',
    },
    solution: {
      es: 'Refactorización de vistas y consultas SQL críticas, actualización controlada de dependencias y extensión de módulos administrativos sin interrumpir la operación diaria.',
      en: 'Refactored heavy SQL views and queries, upgraded core dependencies safely, and extended operational modules without disrupting day-to-day business continuity.',
    },
    technicalDecisions: [
      {
        es: 'Migración incremental por módulos para minimizar regresiones en un sistema activo en producción.',
        en: 'Incremental module-by-module modernization to avoid regressions on a live production platform.',
      },
      {
        es: 'Optimización directa de vistas y consultas SQL para agilizar la generación de reportes operativos.',
        en: 'Direct optimization of SQL views and queries to speed up operational reporting.',
      },
    ],
    impact: {
      es: 'Operación más ágil para el equipo técnico y administrativo, con tiempos de consulta reducidos y base tecnológica actualizada.',
      en: 'Smoother daily operations for field and admin teams with faster reporting queries and an updated tech baseline.',
    },
    technologies: ['PHP', 'Laravel', 'Vue.js', 'SQL', 'REST APIs'],
    visualKind: 'enterprise-ops',
    visualCaption: {
      es: 'Representación conceptual · Sistema privado sin demo pública',
      en: 'Conceptual representation · Private system with no public demo',
    },
    isPrivate: true,
    privateNote: {
      es: 'Sistema interno desarrollado para operación empresarial privada; por confidencialidad no cuenta con acceso público.',
      en: 'Internal system built for private corporate operations; no public demo is available due to confidentiality.',
    },
    links: [],
  },
  {
    id: 'real-estate-microservices',
    index: '05',
    title: 'Plataforma Inmobiliaria en Microservicios',
    subtitle: {
      es: 'Arquitectura distribuida políglota con GraphQL, Docker y clientes web/móvil',
      en: 'Polyglot distributed architecture with GraphQL, Docker, and web/mobile clients',
    },
    category: 'ai-academic',
    categoryLabel: { es: 'Proyecto Académico · Sistemas Distribuidos', en: 'Academic Project · Distributed Systems' },
    featured: false,
    year: '2025',
    scopeBadge: { es: 'Arquitectura distribuida', en: 'Distributed Architecture' },
    context: {
      es: 'Proyecto universitario de arquitectura de software enfocado en diseñar y containerizar un ecosistema inmobiliario multi-servicio con distintas tecnologías especializadas por dominio.',
      en: 'University software architecture project focused on designing and containerizing a multi-service real-estate ecosystem using specialized technologies per service.',
    },
    problem: {
      es: 'Explorar en práctica cómo coordinar múltiples servicios independientes escritos en diferentes lenguajes, exponiendo contratos claros hacia clientes web y móviles.',
      en: 'Practically exploring how to coordinate independent services written in different languages while exposing clean contracts to web and mobile clients.',
    },
    responsibility: {
      es: 'Diseño e implementación de servicios distribuidos, integración mediante GraphQL y orquestación de contenedores con Docker para desarrollo reproducible.',
      en: 'Designed and implemented distributed backend services, GraphQL integration layer, and Docker container orchestration for reproducible local environments.',
    },
    solution: {
      es: 'Conjunto de microservicios desacoplados en NestJS, Go y Django sobre PostgreSQL, containerizados con Docker y consumidos desde clientes en Angular y React Native mediante GraphQL.',
      en: 'Decoupled microservices in NestJS, Go, and Django backed by PostgreSQL, containerized with Docker and consumed by Angular and React Native clients over GraphQL.',
    },
    technicalDecisions: [
      {
        es: 'Selección políglota de servicios (NestJS, Go, Django) comunicados con contratos tipados en GraphQL.',
        en: 'Polyglot service design (NestJS, Go, Django) unified behind typed GraphQL schemas.',
      },
      {
        es: 'Entorno completamente reproducible con Docker y bases de datos PostgreSQL aisladas por servicio.',
        en: 'Reproducible containerized stack with Docker and service-isolated PostgreSQL databases.',
      },
    ],
    impact: {
      es: 'Consolidó experiencia práctica en interoperabilidad entre runtimes, GraphQL y despliegue basado en contenedores.',
      en: 'Strengthened hands-on experience in cross-runtime interoperability, GraphQL federation concepts, and containerized deployments.',
    },
    technologies: ['NestJS', 'Go', 'Django', 'Angular', 'GraphQL', 'Docker', 'PostgreSQL', 'React Native'],
    visualKind: 'polyglot-mesh',
    visualCaption: {
      es: 'Diagrama conceptual de topología políglota implementada',
      en: 'Conceptual topology diagram of the implemented polyglot services',
    },
    links: [],
  },
];

export const AI_WORKFLOW_STAGES: AiWorkflowStage[] = [
  {
    id: 'developer',
    step: '01',
    shortTitle: { es: 'Desarrollador', en: 'Engineer' },
    title: { es: 'Definición, criterio y arquitectura', en: 'Problem framing & architecture' },
    role: { es: 'Control técnico', en: 'Technical ownership' },
    description: {
      es: 'Todo comienza definiendo el alcance real, las reglas de negocio, los límites de seguridad y la arquitectura esperada antes de delegar cualquier tarea.',
      en: 'Every task starts by defining business rules, security boundaries, and target architecture before delegating execution.',
    },
    tools: ['Diseño técnico', 'Especificación de requisitos', 'Orca'],
    practices: [
      {
        es: 'Descomposición de problemas complejos en tareas acotadas y verificables.',
        en: 'Breaking complex problems into scoped, verifiable tasks.',
      },
      {
        es: 'Coordinación de múltiples frentes de trabajo en paralelo con Orca.',
        en: 'Coordinating parallel workstreams cleanly with Orca.',
      },
    ],
  },
  {
    id: 'agents',
    step: '02',
    shortTitle: { es: 'Agentes de IA', en: 'AI Agents' },
    title: { es: 'Orquestación de agentes de programación', en: 'Coding agent orchestration' },
    role: { es: 'Ejecución asistida', en: 'Assisted execution' },
    description: {
      es: 'Selecciono el agente adecuado según la tarea —exploración de código, refactorización, pruebas o diagnóstico— ejecutando tareas independientes en paralelo.',
      en: 'Selecting the right coding agent per task—codebase exploration, refactoring, testing, or debugging—and running independent tasks in parallel.',
    },
    tools: ['OpenCode', 'Codex', 'Antigravity', 'Claude Code', 'Gemini CLI'],
    practices: [
      {
        es: 'Uso complementario de distintos agentes CLI/IDE según profundidad de razonamiento y contexto.',
        en: 'Complementary use of CLI and IDE coding agents based on reasoning depth and codebase context.',
      },
      {
        es: 'Aislamiento de tareas para evitar conflictos entre cambios concurrentes.',
        en: 'Isolating task boundaries to prevent conflicts across concurrent edits.',
      },
    ],
  },
  {
    id: 'mcp',
    step: '03',
    shortTitle: { es: 'Protocolo MCP', en: 'MCP Layer' },
    title: { es: 'Integración de contexto mediante MCP', en: 'Context integration via MCP' },
    role: { es: 'Puente estandarizado', en: 'Standardized bridge' },
    description: {
      es: 'Conecto los agentes con herramientas externas mediante Model Context Protocol (MCP) para que consulten contexto real sin copiar y pegar información manualmente.',
      en: 'Connecting agents to external tools via Model Context Protocol (MCP) so they can inspect real project context without manual copy-paste.',
    },
    tools: ['Model Context Protocol (MCP)', 'Servidores MCP locales'],
    practices: [
      {
        es: 'Lectura estructurada de documentación técnica y notas de arquitectura bajo demanda.',
        en: 'On-demand structured lookup of architecture notes and technical documentation.',
      },
      {
        es: 'Acceso controlado a contratos de APIs y colecciones de pruebas.',
        en: 'Controlled access to API contracts and test collections.',
      },
    ],
  },
  {
    id: 'knowledge',
    step: '04',
    shortTitle: { es: 'Herramientas & Docs', en: 'Tools & Docs' },
    title: { es: 'Memoria técnica, APIs y versionado', en: 'Technical memory, APIs & Git' },
    role: { es: 'Fuente de verdad', en: 'Source of truth' },
    description: {
      es: 'Mantengo un registro vivo de decisiones arquitectónicas, errores resueltos, colecciones de endpoints y código sincronizado para no perder conocimiento entre sesiones.',
      en: 'Maintaining a living record of architecture decisions, resolved bugs, API collections, and versioned code so knowledge persists across sessions.',
    },
    tools: ['Obsidian', 'Postman', 'GitHub'],
    practices: [
      {
        es: 'Registro de ADRs, causas raíz de bugs y reglas de negocio en Obsidian sincronizado con GitHub.',
        en: 'Logging ADRs, root-cause analyses, and business rules in Obsidian synced via GitHub.',
      },
      {
        es: 'Validación de endpoints y flujos HTTP reales utilizando colecciones de Postman.',
        en: 'Verifying real HTTP endpoints and payloads through Postman collections.',
      },
    ],
  },
  {
    id: 'review',
    step: '05',
    shortTitle: { es: 'Revisión de Código', en: 'Code Review' },
    title: { es: 'Validación humana y entrega a producción', en: 'Human review & production readiness' },
    role: { es: 'Garantía de calidad', en: 'Quality gate' },
    description: {
      es: 'Ningún cambio generado por un agente entra sin inspección de diffs, verificación de rendimiento, seguridad, pruebas y cumplimiento de convenciones del equipo.',
      en: 'No agent-generated change ships without diff inspection, performance and security checks, automated tests, and team convention verification.',
    },
    tools: ['Code Review', 'Pruebas automatizadas', 'Diagnóstico en producción'],
    practices: [
      {
        es: 'Audito cada propuesta verificando efectos secundarios, contratos de API y mantenibilidad.',
        en: 'Auditing every proposal for side effects, API contract stability, and long-term maintainability.',
      },
      {
        es: 'Iteración rápida respaldada por builds reproducibles y evidencia real.',
        en: 'Fast iteration backed by reproducible builds and real verification evidence.',
      },
    ],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'backend',
    title: { es: 'Backend', en: 'Backend' },
    subtitle: { es: 'Servicios, APIs y lógica transaccional', en: 'Services, APIs & transactional logic' },
    items: [
      { name: 'NestJS', tier: 'production', iconClass: 'devicon-nestjs-original' },
      { name: 'Node.js', tier: 'production', iconClass: 'devicon-nodejs-plain' },
      { name: 'TypeScript', tier: 'production', iconClass: 'devicon-typescript-plain' },
      { name: 'PHP', tier: 'production', iconClass: 'devicon-php-plain' },
      { name: 'Laravel', tier: 'production', iconClass: 'devicon-laravel-original' },
      { name: 'REST APIs', tier: 'production' },
      { name: 'Python', tier: 'applied', iconClass: 'devicon-python-plain' },
      { name: 'FastAPI', tier: 'applied', iconClass: 'devicon-fastapi-plain' },
      { name: 'Django', tier: 'applied', iconClass: 'devicon-django-plain' },
      { name: 'GraphQL', tier: 'applied', iconClass: 'devicon-graphql-plain' },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    subtitle: { es: 'Interfaces empresariales y web moderna', en: 'Enterprise UIs & modern web' },
    items: [
      { name: 'Angular', tier: 'production', iconClass: 'devicon-angular-plain' },
      { name: 'TypeScript', tier: 'production', iconClass: 'devicon-typescript-plain' },
      { name: 'Vue.js', tier: 'production', iconClass: 'devicon-vuejs-plain' },
      { name: 'PrimeNG', tier: 'production' },
      { name: 'Tailwind CSS', tier: 'production', iconClass: 'devicon-tailwindcss-original' },
      { name: 'HTML / CSS', tier: 'production', iconClass: 'devicon-html5-plain' },
      { name: 'JavaScript', tier: 'production', iconClass: 'devicon-javascript-plain' },
      { name: 'React', tier: 'applied', iconClass: 'devicon-react-original' },
    ],
  },
  {
    id: 'mobile',
    title: { es: 'Mobile', en: 'Mobile' },
    subtitle: { es: 'Apps nativas multiplataforma', en: 'Cross-platform native apps' },
    items: [
      { name: 'Flutter', tier: 'production', iconClass: 'devicon-flutter-plain' },
      { name: 'Dart', tier: 'production', iconClass: 'devicon-dart-plain' },
      { name: 'React Native', tier: 'applied', iconClass: 'devicon-react-original' },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de datos', en: 'Databases' },
    subtitle: { es: 'Modelado relacional, ORM y BaaS', en: 'Relational modeling, ORM & BaaS' },
    items: [
      { name: 'PostgreSQL', tier: 'production', iconClass: 'devicon-postgresql-plain' },
      { name: 'TypeORM', tier: 'production' },
      { name: 'MySQL', tier: 'production', iconClass: 'devicon-mysql-plain' },
      { name: 'SQL Server', tier: 'production', iconClass: 'devicon-microsoftsqlserver-plain' },
      { name: 'Firebase', tier: 'production', iconClass: 'devicon-firebase-plain' },
      { name: 'Supabase', tier: 'applied', iconClass: 'devicon-supabase-plain' },
    ],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud e infraestructura', en: 'Cloud & Infrastructure' },
    subtitle: { es: 'Despliegue, observabilidad e IaC', en: 'Deployment, observability & IaC' },
    items: [
      { name: 'AWS', tier: 'production', iconClass: 'devicon-amazonwebservices-plain-wordmark' },
      { name: 'CloudWatch', tier: 'production' },
      { name: 'Docker', tier: 'production', iconClass: 'devicon-docker-plain' },
      { name: 'Docker Compose', tier: 'production' },
      { name: 'Linux', tier: 'production', iconClass: 'devicon-linux-plain' },
      { name: 'Nginx', tier: 'production', iconClass: 'devicon-nginx-original' },
      { name: 'DigitalOcean', tier: 'applied', iconClass: 'devicon-digitalocean-original' },
      { name: 'Terraform / OpenTofu', tier: 'applied', iconClass: 'devicon-terraform-plain' },
      { name: 'Packer', tier: 'applied' },
    ],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas', en: 'Workflow Tools' },
    subtitle: { es: 'Versionado, pruebas de API y documentación', en: 'Version control, API testing & docs' },
    items: [
      { name: 'Git', tier: 'production', iconClass: 'devicon-git-plain' },
      { name: 'GitHub', tier: 'production', iconClass: 'devicon-github-original' },
      { name: 'Bitbucket', tier: 'production', iconClass: 'devicon-bitbucket-original' },
      { name: 'GitLab', tier: 'production', iconClass: 'devicon-gitlab-plain' },
      { name: 'Postman', tier: 'production', iconClass: 'devicon-postman-plain' },
      { name: 'Swagger / OpenAPI', tier: 'production', iconClass: 'devicon-swagger-plain' },
      { name: 'DBeaver', tier: 'production' },
      { name: 'Obsidian', tier: 'production' },
    ],
  },
  {
    id: 'architecture',
    title: { es: 'Arquitectura y prácticas', en: 'Architecture & Practices' },
    subtitle: { es: 'Fundamentos de diseño mantenible', en: 'Foundations of maintainable software' },
    items: [
      { name: 'Microservicios', tier: 'production' },
      { name: 'Clean Architecture', tier: 'production' },
      { name: 'SOLID', tier: 'production' },
      { name: 'Clean Code', tier: 'production' },
      { name: 'POO', tier: 'production' },
      { name: 'Arquitectura distribuida', tier: 'applied' },
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'uagrm',
    institution: 'Universidad Autónoma Gabriel René Moreno (UAGRM)',
    degree: {
      es: 'Ingeniería en Sistemas',
      en: 'B.Sc. in Systems Engineering',
    },
    status: {
      es: 'Materias concluidas en 2026 · Titulación en proceso',
      en: 'Coursework completed in 2026 · Degree conferral in progress',
    },
    period: {
      es: 'Egresado · 2026',
      en: 'Graduate · 2026',
    },
    focus: {
      es: 'Formación en ingeniería de software, bases de datos, redes, sistemas distribuidos y arquitectura de aplicaciones.',
      en: 'Grounded in software engineering, database systems, networking, distributed systems, and application architecture.',
    },
  },
  {
    id: 'devsecops',
    institution: 'Diplomado de Especialización',
    degree: {
      es: 'Diplomado en Cloud Infrastructure & DevSecOps',
      en: 'Postgraduate Diploma in Cloud Infrastructure & DevSecOps',
    },
    status: {
      es: 'En curso',
      en: 'In progress',
    },
    period: {
      es: '2026 — En curso',
      en: '2026 — Present',
    },
    focus: {
      es: 'Profundización en infraestructura cloud, seguridad aplicada al ciclo de despliegue, automatización e infraestructura como código (Terraform/OpenTofu, Packer).',
      en: 'Deepening expertise in cloud infrastructure, deployment security, automation, and Infrastructure as Code (Terraform/OpenTofu, Packer).',
    },
  },
];
