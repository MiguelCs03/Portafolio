import { Injectable, computed, effect, signal } from '@angular/core';
import { Locale, LocalizedText } from '../models/portfolio.models';

const LANG_STORAGE_KEY = 'portfolio:lang';

const legacyTranslations = {
  es: {
    nav: {
      tech: 'Tech',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto',
      resume: 'Resume',
    },
    hero: {
      badge: 'MIGUEL ANGEL CESARY • FULL STACK DEVELOPER',
      subtitle: 'INGENIERO DE SISTEMAS | FULL STACK DEVELOPER',
      titleLine1: 'SOLUCIONES INTELIGENTES,',
      titleGlow: 'ARQUITECTURAS ROBUSTAS.',
      desc: 'Desarrollador Full Stack diseñando y construyendo aplicaciones web, móviles y microservicios escalables con NestJS, Angular, Node.js, Laravel, AWS y Flutter.',
      btnProjects: 'EXPLORAR PROYECTOS',
      btnHire: 'CONTACTAR AHORA',
    },
    tech: {
      title: 'Tech Stack',
      desc: 'Tecnologías de vanguardia para arquitecturas robustas.',
    },
    experience: {
      title: 'Experiencia Profesional',
      period1: 'Abril 2026 - Actualidad',
      desc1:
        'Desarrollador Full Stack a cargo del desarrollo de MultiPuntos Multicenter, microservicios con NestJS y TypeScript, PostgreSQL/TypeORM, Angular y despliegues sobre AWS.',
      period2: 'Agosto 2025 - Abril 2026',
      desc2:
        'Desarrollador Full Stack en aplicaciones web y móviles con PHP, Laravel, Vue.js y Flutter, optimización SQL y publicación de Círculo Rojo.',
    },
    projects: {
      title: 'Proyectos Destacados',
      desc: 'Sistemas transaccionales, móviles y web desarrollados con estándares de calidad y alto rendimiento.',
      detailsBtn: 'Ver Detalles',
      previewBtn: 'Previsualizar',
      proj1Desc: 'Sistema empresarial de gestión y control de plagas.',
      proj2WebDesc: 'Sistema de gestión web para administración de clientes y comunidad.',
      proj2AppDesc: 'Aplicación móvil comercial en Flutter publicada en Google Play y App Store.',
      proj3Desc: 'Proyecto académico de análisis biomecánico de ejercicios con IA.',
      proj4Desc: 'Plataforma de fidelización y microservicios transaccionales MultiPuntos.',
      proj5Desc: 'Sistema empresarial con reportes y optimización de consultas.',
    },
    contact: {
      title: '¿Listo para colaborar?',
      desc: 'Envíame un mensaje directo. Me llegará una notificación de inmediato a mi correo personal.',
      labelName: 'Nombre Completo',
      labelEmail: 'Correo Electrónico',
      labelMsg: 'Mensaje',
      placeholderMsg: 'Hola Miguel, me gustaría conversar sobre...',
      btnSend: 'ENVIAR MENSAJE AL CORREO',
      sendingBtn: 'ENVIANDO MENSAJE...',
      validationName: 'Por favor ingresa tu nombre.',
      validationEmail: 'Ingresa un correo electrónico válido.',
      validationMsg: 'Por favor escribe un mensaje.',
      sentTitle: '¡Mensaje Enviado!',
      sentDesc:
        'Tu mensaje se ha enviado exitosamente a mangelcs2003@gmail.com. Te responderé muy pronto.',
    },
    footer: {
      copyright: '© 2026 Miguel Angel Cesary Sorioco • Full Stack Developer',
    },
  },
  en: {
    nav: {
      tech: 'Tech',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      resume: 'Resume',
    },
    hero: {
      badge: 'MIGUEL ANGEL CESARY • FULL STACK DEVELOPER',
      subtitle: 'SYSTEMS ENGINEER | FULL STACK DEVELOPER',
      titleLine1: 'INTELLIGENT SOLUTIONS,',
      titleGlow: 'ROBUST ARCHITECTURES.',
      desc: 'Full Stack Developer designing and building web apps, mobile apps, and scalable microservices with NestJS, Angular, Node.js, Laravel, AWS, and Flutter.',
      btnProjects: 'EXPLORE PROJECTS',
      btnHire: 'CONTACT NOW',
    },
    tech: {
      title: 'Tech Stack',
      desc: 'Cutting-edge technologies for robust architectures.',
    },
    experience: {
      title: 'Professional Experience',
      period1: 'April 2026 - Present',
      desc1:
        'Full Stack Developer responsible for MultiPuntos at Multicenter, NestJS/TypeScript microservices, PostgreSQL/TypeORM, Angular interfaces, and AWS deployments.',
      period2: 'August 2025 - April 2026',
      desc2:
        'Full Stack Developer building web and mobile platforms with PHP, Laravel, Vue.js, and Flutter, SQL optimization, and Círculo Rojo store releases.',
    },
    projects: {
      title: 'Featured Projects',
      desc: 'Transactional, mobile, and web systems built with high performance and quality standards.',
      detailsBtn: 'View Details',
      previewBtn: 'Preview Website',
      proj1Desc: 'Enterprise pest control management system.',
      proj2WebDesc: 'Web management system for member administration and operations.',
      proj2AppDesc: 'Commercial Flutter mobile app published on Google Play and App Store.',
      proj3Desc: 'Academic biomechanical exercise analysis platform powered by computer vision.',
      proj4Desc: 'Loyalty platform and transactional microservices ecosystem for MultiPuntos.',
      proj5Desc: 'Enterprise system with reporting and query optimization.',
    },
    contact: {
      title: 'Ready to collaborate?',
      desc: 'Send me a direct message. I will receive an instant notification in my personal email inbox.',
      labelName: 'Full Name',
      labelEmail: 'Email Address',
      labelMsg: 'Message',
      placeholderMsg: 'Hi Miguel, I would like to talk about...',
      btnSend: 'SEND MESSAGE TO EMAIL',
      sendingBtn: 'SENDING MESSAGE...',
      validationName: 'Please enter your name.',
      validationEmail: 'Enter a valid email address.',
      validationMsg: 'Please write a message.',
      sentTitle: 'Message Sent!',
      sentDesc:
        'Your message was sent successfully to mangelcs2003@gmail.com. I will reply shortly.',
    },
    footer: {
      copyright: '© 2026 Miguel Angel Cesary Sorioco • Full Stack Developer',
    },
  },
};

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  readonly currentLang = signal<Locale>(this.resolveInitialLang());

  /** Conservado para compatibilidad con la vista /legacy. */
  readonly t = computed(() => legacyTranslations[this.currentLang()]);

  constructor() {
    effect(() => {
      const lang = this.currentLang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      }
    });
  }

  toggleLanguage(): void {
    this.currentLang.set(this.currentLang() === 'es' ? 'en' : 'es');
  }

  setLanguage(lang: Locale): void {
    this.currentLang.set(lang);
  }

  pick(text: LocalizedText): string {
    return text[this.currentLang()];
  }

  private resolveInitialLang(): Locale {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'es' || stored === 'en') {
        return stored;
      }
    }
    return 'es';
  }
}
