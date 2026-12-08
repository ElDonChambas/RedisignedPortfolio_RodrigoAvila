import { Injectable, computed, signal } from '@angular/core';

export type Language = 'ES' | 'EN';

export type CategoriaTrabajo = 'all' | 'fullstack' | 'ecommerce' | 'apps' | 'backend' | 'frontend';
export type ProyectoId = 'palomo' | 'huellitas' | 'chatbot' | 'modulos' | 'calcKROK' | 'creemosvideojuegos';
export type ExperienciaId =
  | 'palomo'
  | 'foundever'
  | 'seniorstar'
  | 'voluntariado'
  | 'ufg'
  | 'superate'
  | 'bachillerato';
export type HabilidadKey =
  | 'angular'
  | 'nodejs'
  | 'typescript'
  | 'sql'
  | 'python'
  | 'liquid'
  | 'html5'
  | 'css3'
  | 'ps'
  | 'video'
  | 'ingles'
  | 'shopify';

export interface ServicioTranslation {
  title: string;
  subtitle: string;
  content: string;
}

export interface ProyectoTranslation {
  titulo: string;
  empresa: string;
  descripcionCorta: string;
  descripcionLarga: string;
}

export interface ExperienciaTranslation {
  titulo: string;
  lugar: string;
  fecha: string;
  descripcion: string;
}

export interface Translations {
  NAVBAR: {
    servicios: string;
    proyectos: string;
    experiencia: string;
    contactame: string;
  };
  HERO_BANNER: {
    saludo: string;
    rolLinea1: string;
    rolLinea2: string;
    descripcion: string;
    badgeFullStack: string;
    badgeEcommerce: string;
    badgeCertificaciones: string;
  };
  SERVICIOS: {
    titulo: string;
    items: ServicioTranslation[];
  };
  TRABAJOS: {
    titulo: string;
    tecnologiasUsadas: string;
    categorias: Record<CategoriaTrabajo, string>;
    proyectos: Record<ProyectoId, ProyectoTranslation>;
  };
  EXPERIENCIA: {
    titulo: string;
    subtituloRemunerados: string;
    subtituloOtras: string;
    subtituloFormacion: string;
    items: Record<ExperienciaId, ExperienciaTranslation>;
  };
  HABILIDADES: {
    titulo: string;
    items: Record<HabilidadKey, string>;
  };
  CERTIFICACIONES: {
    titulo: string;
    subtitulo: string;
    descripcion: string;
    qrAlt: string;
  };
  CONTACTO: {
    tituloLinea1: string;
    tituloLinea2: string;
    nombrePlaceholder: string;
    correoPlaceholder: string;
    mensajePlaceholder: string;
    enviarBtn: string;
    telefonoLabel: string;
    correoLabel: string;
    ubicacionLabel: string;
  };
  FOOTER: {
    copyright: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly _currentLanguage = signal<Language>('ES');

  private readonly dictionary: Record<Language, Translations> = {
    ES: {
      NAVBAR: {
        servicios: 'Servicios',
        proyectos: 'Proyectos',
        experiencia: 'Experiencia',
        contactame: 'Contáctame',
      },
      HERO_BANNER: {
        saludo: 'Hola, soy',
        rolLinea1: 'Ingeniería en Desarrollo de Software &',
        rolLinea2: 'Especialista en E-commerce',
        descripcion:
          'Estudiante avanzado con fuerte enfoque en soluciones robustas y escalables. Apasionado por el desarrollo de software con experiencia en Angular, Node.js y TypeScript. Combino esta formación con experiencia continua en optimización y rendimiento de e-commerce para elevar la experiencia del usuario.',
        badgeFullStack: 'Desarrollador Full-Stack',
        badgeEcommerce: 'Optimización E-commerce',
        badgeCertificaciones: 'Certificaciones Verificadas',
      },
      SERVICIOS: {
        titulo: 'Mis Servicios Técnicos de Calidad',
        items: [
          {
            title: 'Desarrollo Web con Angular y TypeScript',
            subtitle: 'Desarrollo Frontend | Angular, preparación online, composición, habilidades',
            content: 'DETALLAR PROYECTOS',
          },
          {
            title: 'Arquitectura de Backend con Node.js & TypeScript',
            subtitle: 'Desarrollo Backend | Preparación y proceso de datos estructurados.',
            content:
              'Explica cómo estructuras tus servidores, creas APIs robustas y manejas la lógica de negocio.',
          },
          {
            title: 'Integración de Bases de Datos & SQL',
            subtitle: 'Integración de esquemas, perfiles, orientadas a arquitectura de software.',
            content:
              'Detalla tu experiencia en diseño de bases de datos relacionales, consultas optimizadas y gestión de datos.',
          },
          {
            title: 'Optimización & Personalización de E-commerce (Shopify/Liquid)',
            subtitle: 'Personalización avanzada, gestión de temas y mejora de rendimiento.',
            content:
              'Menciona tu habilidad para modificar el código fuente de tiendas, integraciones y mejoras en la conversión de ventas.',
          },
        ],
      },
      TRABAJOS: {
        titulo: 'Mis Trabajos Recientes',
        tecnologiasUsadas: 'Tecnologías usadas:',
        categorias: {
          all: 'Todos',
          fullstack: 'Full-Stack',
          ecommerce: 'E-commerce',
          apps: 'Aplicaciones',
          backend: 'Backend',
          frontend: 'Frontend',
        },
        proyectos: {
          palomo: {
            titulo: 'Optimización E-commerce (Shopify)',
            empresa: 'Palomo 1953',
            descripcionCorta: 'Sistema de notificaciones para pre-órdenes y backorder.',
            descripcionLarga:
              'Desarrollo e implementación de un sistema personalizado de notificaciones de "backorder" y pre-órdenes en la tienda de Shopify usando Liquid. La lógica permite mostrar tiempos de envío específicos basados en los límites de producción de fábrica y los niveles de inventario en tiempo real.',
          },
          huellitas: {
            titulo: 'Huellitas Seguras',
            empresa: 'Producto Final (MVP)',
            descripcionCorta: 'Aplicación para recordatorios de citas y vacunas de mascotas.',
            descripcionLarga:
              'Producto final enfocado directamente en la experiencia del usuario. Es una aplicación (MVP) diseñada para enviar recordatorios precisos y oportunos a los dueños de mascotas sobre calendarios de vacunación y próximas citas veterinarias.',
          },
          chatbot: {
            titulo: 'Chatbot Multi-Tienda (Búsqueda Inteligente)',
            empresa: 'Mercado Salvadoreño',
            descripcionCorta: 'Motor de búsqueda con tolerancia a errores ortográficos.',
            descripcionLarga:
              'Implementación de un chatbot con navegación por grafos y mecanismos de fallback local. Destaca la integración del algoritmo de distancia de Levenshtein en los módulos ChatFacade y SearchEngine para manejar eficientemente errores ortográficos y sinónimos de los usuarios.',
          },
          modulos: {
            titulo: 'Módulos de Acceso Privado E-commerce',
            empresa: 'Proyectos Varios',
            descripcionCorta: 'Customización avanzada de vistas privadas en tiendas online.',
            descripcionLarga:
              'Desarrollo de interfaces de usuario para portales de clientes, aplicando restricciones de acceso, gestión de sesiones y personalización profunda de la experiencia post-compra sin depender de aplicaciones de terceros.',
          },
          calcKROK: {
            titulo: 'Calculadora KROK',
            empresa: 'Proyecto E-commerce',
            descripcionCorta: 'Descripción corta del proyecto calcKROK.',
            descripcionLarga:
              'Descripción detallada del proyecto calcKROK (edita este texto en language.service.ts).',
          },
          creemosvideojuegos: {
            titulo: 'Creemos Videojuegos',
            empresa: 'Proyecto E-commerce',
            descripcionCorta: 'Descripción corta del proyecto calcKROK.',
            descripcionLarga:
              'Descripción detallada del proyecto calcKROK (edita este texto en language.service.ts).',
          },
        },
      },
      EXPERIENCIA: {
        titulo: 'Mi Experiencia Laboral y Formación Académica',
        subtituloRemunerados: 'Trabajos Remunerados',
        subtituloOtras: 'Otras Experiencias',
        subtituloFormacion: 'Formación Académica',
        items: {
          palomo: {
            titulo: 'Especialista E-commerce (Shopify)',
            lugar: 'Palomo 1953',
            fecha: 'Feb 2025 - Actualidad',
            descripcion:
              'Gestión integral de la tienda en Shopify. Encargado del desarrollo y personalización de la plataforma usando Liquid y CSS. Responsable de la logística de despachos diarios, coordinación directa con aliados logísticos (GLC), seguimiento de métricas de ventas y facturación mensual.',
          },
          foundever: {
            titulo: 'Agente de Servicio al Cliente',
            lugar: 'Foundever',
            fecha: 'Ene 2023 - Dic 2024',
            descripcion:
              'Atención al cliente de primer nivel, resolución de problemas y manejo de métricas de calidad. Desarrollo de habilidades de comunicación efectiva y trabajo bajo presión.',
          },
          seniorstar: {
            titulo: 'Emprendimiento de Ventas',
            lugar: 'SeniorStar',
            fecha: 'Jul 2021 - Sep 2021',
            descripcion:
              'Gestión de inventario, atención directa al cliente y estrategias de comercialización a pequeña escala para maximizar el margen de ganancia.',
          },
          voluntariado: {
            titulo: 'Facilitador Voluntario',
            lugar: 'Voluntariado',
            fecha: 'Jul 2021 - Sep 2021',
            descripcion:
              'Acompañamiento en el desarrollo de habilidades, preparación de materiales y apoyo directo a comunidades para fomentar valores y competencias.',
          },
          ufg: {
            titulo: 'Ingeniería en Desarrollo de Software',
            lugar: 'UFG',
            fecha: 'Ene 2023 - En curso',
            descripcion:
              'Enfoque profundo en arquitectura de software, algoritmos y desarrollo frontend con Angular. Investigación activa en estándares de seguridad (CWE, CVE, MITRE) y principios de clean architecture.',
          },
          superate: {
            titulo: 'Diplomado en Inglés, Computación y Valores',
            lugar: 'Centro ¡Supérate! ADOC',
            fecha: 'Ene 2020 - Dic 2022',
            descripcion:
              'Programa intensivo de alto rendimiento enfocado en el dominio del idioma inglés, certificaciones tecnológicas y desarrollo de habilidades blandas.',
          },
          bachillerato: {
            titulo: 'Bachillerato General',
            lugar: 'Centro Escolar Fabio Castillo',
            fecha: 'Ene 2022 - Nov 2022',
            descripcion:
              'Formación académica fundamental con excelencia destacada en áreas lógico-matemáticas.',
          },
        },
      },
      HABILIDADES: {
        titulo: 'Mis Habilidades Técnicas',
        items: {
          angular: 'Angular',
          nodejs: 'Node.js',
          typescript: 'TypeScript',
          sql: 'SQL',
          python: 'Python',
          liquid: 'Liquid',
          html5: 'HTML5',
          css3: 'CSS3',
          ps: 'Ps',
          video: 'Edición de Video',
          ingles: 'Inglés Avanzado',
          shopify: 'Shopify',
        },
      },
      CERTIFICACIONES: {
        titulo: 'Certificaciones y Diplomas Verificados',
        subtitulo: 'Escanear para ver diplomas o hacer clic directamente.',
        descripcion:
          'Accede a mi repositorio seguro de credenciales académicas y documentos de certificaciones profesionales, e-commerce, back-end, bases de datos y metodologías ágiles.',
        qrAlt: 'Código QR de Certificaciones',
      },
      CONTACTO: {
        tituloLinea1: '¿Tienes un proyecto en mente?',
        tituloLinea2: '¡Hablemos!',
        nombrePlaceholder: 'Nombre',
        correoPlaceholder: 'Correo',
        mensajePlaceholder: 'Mensaje',
        enviarBtn: 'Enviar Mensaje',
        telefonoLabel: 'Teléfono',
        correoLabel: 'Correo',
        ubicacionLabel: 'Ubicación',
      },
      FOOTER: {
        copyright: 'Copyright © 2026 Rodrigo Ávila. Todos los derechos reservados.',
      },
    },
    EN: {
      NAVBAR: {
        servicios: 'Services',
        proyectos: 'Projects',
        experiencia: 'Experience',
        contactame: 'Contact Me',
      },
      HERO_BANNER: {
        saludo: 'Hi, I am',
        rolLinea1: 'Software Development Engineering &',
        rolLinea2: 'E-commerce Specialist',
        descripcion:
          'Advanced student with a strong focus on robust and scalable solutions. Passionate about software development with experience in Angular, Node.js, and TypeScript. I combine this background with continuous experience in e-commerce optimization and performance to elevate the user experience.',
        badgeFullStack: 'Full-Stack Developer',
        badgeEcommerce: 'E-commerce Optimization',
        badgeCertificaciones: 'Verified Certifications',
      },
      SERVICIOS: {
        titulo: 'My Quality Technical Services',
        items: [
          {
            title: 'Web Development with Angular & TypeScript',
            subtitle: 'Frontend Development | Angular, scalable UI architecture, component design',
            content: 'PROJECT DETAILS',
          },
          {
            title: 'Backend Architecture with Node.js & TypeScript',
            subtitle: 'Backend Development | Structured data processing and robust APIs.',
            content:
              'Details how you structure servers, build resilient APIs, and manage core business logic.',
          },
          {
            title: 'Database Integration & SQL',
            subtitle: 'Schema design, query tuning, and data-driven software architecture.',
            content:
              'Highlights your experience in relational database design, optimized queries, and data management.',
          },
          {
            title: 'E-commerce Optimization & Customization (Shopify/Liquid)',
            subtitle: 'Advanced theme customization, store management, and performance tuning.',
            content:
              'Showcases your ability to modify store source code, build integrations, and improve sales conversion.',
          },
        ],
      },
      TRABAJOS: {
        titulo: 'My Recent Work',
        tecnologiasUsadas: 'Technologies used:',
        categorias: {
          all: 'All',
          fullstack: 'Full-Stack',
          ecommerce: 'E-commerce',
          apps: 'Applications',
          backend: 'Backend',
          frontend: 'Frontend',
        },
        proyectos: {
          palomo: {
            titulo: 'E-commerce Optimization (Shopify)',
            empresa: 'Palomo 1953',
            descripcionCorta: 'Notification system for pre-orders and backorders.',
            descripcionLarga:
              'Design and implementation of a custom backorder and pre-order notification system in a Shopify store using Liquid. The logic dynamically displays specific shipping timelines based on factory production limits and real-time inventory levels.',
          },
          huellitas: {
            titulo: 'Huellitas Seguras',
            empresa: 'Final Product (MVP)',
            descripcionCorta: 'Application for pet vaccination and appointment reminders.',
            descripcionLarga:
              'User-experience-focused final product. An MVP application built to send accurate and timely reminders to pet owners regarding vaccination schedules and upcoming veterinary appointments.',
          },
          chatbot: {
            titulo: 'Multi-Store Chatbot (Smart Search)',
            empresa: 'Mercado Salvadoreño',
            descripcionCorta: 'Search engine with typo tolerance.',
            descripcionLarga:
              'Implementation of a graph-navigation chatbot with local fallback mechanisms. Features the Levenshtein distance algorithm integrated into the ChatFacade and SearchEngine modules to accurately handle user typos and synonyms.',
          },
          modulos: {
            titulo: 'E-commerce Private Access Modules',
            empresa: 'Various Projects',
            descripcionCorta: 'Advanced customization of private views in online stores.',
            descripcionLarga:
              'Development of customer portal user interfaces featuring access restrictions, session management, and deep post-purchase experience customization without relying on third-party apps.',
          },
          calcKROK: {
            titulo: 'KROK Calculator',
            empresa: 'E-commerce Project',
            descripcionCorta: 'Short description of the calcKROK project.',
            descripcionLarga:
              'Detailed description of the calcKROK project (edit this text in language.service.ts).',
          },
          creemosvideojuegos: {
            titulo: 'Creemos Videojuegos',
            empresa: 'Proyecto Frontend',
            descripcionCorta: 'Short description of the creemosvideojuegos project.',
            descripcionLarga:
              'Detailed description of the creemosvideojuegos project (edit this text in language.service.ts).',
          },
        },
      },
      EXPERIENCIA: {
        titulo: 'Work Experience & Academic Background',
        subtituloRemunerados: 'Paid Work Experience',
        subtituloOtras: 'Other Experience',
        subtituloFormacion: 'Academic Background',
        items: {
          palomo: {
            titulo: 'E-commerce Specialist (Shopify)',
            lugar: 'Palomo 1953',
            fecha: 'Feb 2025 - Present',
            descripcion:
              'End-to-end Shopify store management. Responsible for platform development and customization using Liquid and CSS. In charge of daily dispatch logistics, direct coordination with logistics partners (GLC), sales metrics tracking, and monthly billing.',
          },
          foundever: {
            titulo: 'Customer Service Agent',
            lugar: 'Foundever',
            fecha: 'Jan 2023 - Dec 2024',
            descripcion:
              'First-tier customer support, issue resolution, and quality metrics management. Developed effective communication skills and high performance under pressure.',
          },
          seniorstar: {
            titulo: 'Sales Entrepreneurship',
            lugar: 'SeniorStar',
            fecha: 'Jul 2021 - Sep 2021',
            descripcion:
              'Inventory management, direct customer service, and small-scale sales strategies focused on maximizing profit margins.',
          },
          voluntariado: {
            titulo: 'Volunteer Facilitator',
            lugar: 'Volunteering',
            fecha: 'Jul 2021 - Sep 2021',
            descripcion:
              'Mentoring in skill development, preparing learning materials, and directly supporting communities to foster values and core competencies.',
          },
          ufg: {
            titulo: 'Software Development Engineering',
            lugar: 'UFG',
            fecha: 'Jan 2023 - In Progress',
            descripcion:
              'Deep focus on software architecture, algorithms, and frontend development with Angular. Active research in security standards (CWE, CVE, MITRE) and clean architecture principles.',
          },
          superate: {
            titulo: 'Diploma in English, Computing & Values',
            lugar: 'Centro ¡Supérate! ADOC',
            fecha: 'Jan 2020 - Dec 2022',
            descripcion:
              'Intensive high-performance program focused on English language mastery, technology certifications, and soft skills development.',
          },
          bachillerato: {
            titulo: 'General High School Diploma',
            lugar: 'Centro Escolar Fabio Castillo',
            fecha: 'Jan 2022 - Nov 2022',
            descripcion:
              'Foundational academic education with distinguished excellence in logical-mathematical areas.',
          },
        },
      },
      HABILIDADES: {
        titulo: 'My Technical Skills',
        items: {
          angular: 'Angular',
          nodejs: 'Node.js',
          typescript: 'TypeScript',
          sql: 'SQL',
          python: 'Python',
          liquid: 'Liquid',
          html5: 'HTML5',
          css3: 'CSS3',
          ps: 'Ps',
          video: 'Video Editing',
          ingles: 'Advanced English',
          shopify: 'Shopify',
        },
      },
      CERTIFICACIONES: {
        titulo: 'Verified Certifications & Diplomas',
        subtitulo: 'Scan to view diplomas or click directly.',
        descripcion:
          'Access my secure repository of academic credentials and professional certification documents across e-commerce, back-end, databases, and agile methodologies.',
        qrAlt: 'Certifications QR Code',
      },
      CONTACTO: {
        tituloLinea1: 'Have a project in mind?',
        tituloLinea2: "Let's talk!",
        nombrePlaceholder: 'Name',
        correoPlaceholder: 'Email',
        mensajePlaceholder: 'Message',
        enviarBtn: 'Send Message',
        telefonoLabel: 'Phone',
        correoLabel: 'Email',
        ubicacionLabel: 'Location',
      },
      FOOTER: {
        copyright: 'Copyright © 2026 Rodrigo Ávila. All rights reserved.',
      },
    },
  };

  readonly currentLanguage = this._currentLanguage.asReadonly();
  readonly t = computed(() => this.dictionary[this._currentLanguage()]);

  setLanguage(lang: Language): void {
    this._currentLanguage.set(lang);
  }
}
