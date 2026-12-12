import { PortfolioContent } from './content.model';

/**
 * Spanish content (source of truth, spec §6). EN, PT and FR are generated from this file.
 * Sources: the owner's 2026 CV (`source: 'cv'`) and facts given by the owner (`source: 'owner'`).
 * Missing data is omitted or `null`, never invented.
 */
export const CONTENT_ES: PortfolioContent = {
  profile: {
    name: 'Leiber Bertel',
    fullName: 'Leiber Abraham Bertel Semprun',
    role: 'AI-First Full Stack Developer',
    valuePhrase:
      'Diseño y construyo software escalable con agentes de IA y automatización: APIs, web y mobile.',
    heroStack: ['Java', 'Spring Boot', 'Flutter', 'Kotlin Multiplatform'],
    currentCompany: { name: 'Bizagi', since: '2026-11' },
    location: 'Medellín, Colombia',
    availability: 'Remoto o híbrido',
    links: [
      { kind: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/leiber-bertel/' },
      { kind: 'github', label: 'GitHub', url: 'https://github.com/leiberbertel' },
      {
        kind: 'cv',
        label: 'Descargar CV',
        url: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/pdf/leiber_bertel_curriculum.pdf',
      },
    ],
  },

  heroMetrics: [
    {
      value: '−60 %',
      label: 'en tiempos de entrega de versiones con multi-agentes bajo SDD (Quipux)',
      source: 'cv',
    },
  ],

  cases: [
    {
      slug: 'cgi-servicios-digitales',
      title: 'CGI Servicios Digitales',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: true,
      context:
        'App móvil de movilidad ciudadana para Costa de Marfil, en Android e iOS: multas, trámites, consultas, pagos y gestión de citas.',
      problem:
        'Los servicios de alto flujo de datos hacían esperar demasiado a los usuarios de la app.',
      role: 'Desarrollé funcionalidades de la app en Flutter y mejoré el rendimiento de los servicios que consume.',
      decisions: [
        'Flutter para mantener una sola base de código en Android e iOS.',
        'Carga progresiva y paginación en los servicios de alto flujo de datos.',
      ],
      stack: ['Flutter', 'Dart', 'Android', 'iOS'],
      result: 'Los tiempos de espera bajaron un 40 %. Es la única de mis apps publicada en App Store y Play Store.',
      metric: { value: '−40 %', label: 'en tiempos de espera', source: 'cv' },
      links: [
        {
          kind: 'app-store',
          label: 'App Store',
          url: 'https://apps.apple.com/ci/app/cgi-digital/id1611186333',
        },
        {
          kind: 'play-store',
          label: 'Google Play',
          url: 'https://play.google.com/store/apps/details?id=com.quipux.app.ssdd.costa',
        },
      ],
      screenshots: [],
    },
    {
      slug: 'modernizacion-plataforma',
      title: 'Modernización de la plataforma',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context:
        'Productos web en producción con un backend en Java 8 y un frontend en AngularJS 1.5.3.',
      problem:
        'Versiones sin soporte, consultas SQL de hasta 4 minutos en servicios de alto flujo de datos y tareas de versionado manuales.',
      role: 'Lideré la migración técnica y la optimización de rendimiento, y automaticé el versionado.',
      decisions: [
        'Migrar el sistema completo de Java 8 a Java 21 con pruebas exhaustivas y ajuste de dependencias.',
        'Migrar los productos de AngularJS 1.5.3 a Angular 19 con arquitectura de módulos federados.',
        'Tuning y optimización de consultas SQL en producción.',
        'Automatizar con Python la gestión de líneas base de versiones en varios productos.',
        'Pruebas unitarias y de integración dentro de los pipelines de CI/CD.',
      ],
      stack: ['Java 21', 'Angular 19', 'Module Federation', 'SQL', 'Python', 'CI/CD'],
      result:
        'Consultas de hasta 4 minutos pasaron a menos de 5 segundos, y un proceso manual de 4 horas pasó a 2 minutos.',
      metric: { value: '4 min → <5 s', label: 'en tiempo de respuesta de consultas', source: 'cv' },
      confidentialityNote: 'Sistema interno: sin capturas ni código propietario.',
      links: [],
      screenshots: [],
    },
    {
      slug: 'multiagentes-sdd',
      title: 'Multi-agentes con skills bajo SDD',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'Equipo de desarrollo que entrega versiones de varios productos.',
      problem: 'La entrega de cada versión tomaba demasiado tiempo.',
      role: 'Implementé el sistema de multi-agentes y capacité al equipo en IA.',
      decisions: [
        'Agentes con skills especializadas en lugar de un solo asistente general.',
        'Spec-Driven Development (SDD) como metodología de trabajo con los agentes.',
      ],
      stack: ['Agentes de IA', 'SDD'],
      result: 'Los tiempos de entrega de versiones bajaron un 60 %.',
      metric: { value: '−60 %', label: 'en tiempos de entrega de versiones', source: 'cv' },
      confidentialityNote: 'Herramienta interna: solo descripción, sin código ni capturas.',
      links: [],
      screenshots: [],
    },
    {
      slug: 'patios-y-gruas',
      title: 'Patios y Grúas (Fourrière)',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'App nativa Android para la gestión y el registro de operaciones de grúas y patios.',
      problem: 'Las operaciones de grúas y patios necesitaban registrarse desde el móvil.',
      role: 'Desarrollé funcionalidades de la app.',
      decisions: ['Kotlin nativo con Jetpack Compose para la interfaz.'],
      stack: ['Kotlin', 'Jetpack Compose', 'Android'],
      result: null,
      confidentialityNote:
        'Se distribuye por APK, fuera de las tiendas: solo descripción. Capturas únicamente con permiso.',
      links: [],
      screenshots: [],
    },
    {
      slug: 'appdocku',
      title: 'AppDocku',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context:
        'App nativa Android para consultas digitales y escaneo NFC de documentos legales de la Secretaría de Transporte.',
      problem: 'Los documentos legales debían consultarse y verificarse desde el móvil.',
      role: 'Desarrollé funcionalidades de la app.',
      decisions: [
        'Kotlin nativo con Jetpack Compose para la interfaz.',
        'Lectura NFC para escanear los documentos.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'NFC', 'Android'],
      result: null,
      confidentialityNote:
        'Se distribuye por APK, fuera de las tiendas: solo descripción. Capturas únicamente con permiso.',
      links: [],
      screenshots: [],
    },
    {
      slug: 'factu-web',
      title: 'FactuWeb',
      company: 'Proyecto propio',
      origin: 'own',
      featured: false,
      public: true,
      context: 'Sistema de facturación e inventario multitenant (SaaS) para negocios como bares y tiendas.',
      problem:
        'Cada negocio necesita facturar, llevar inventario y emitir factura electrónica sin ver los datos de los demás.',
      role: 'Lo diseñé y lo construí.',
      decisions: [
        'Angular 21 standalone y zoneless en el frontend.',
        'Supabase (Postgres, Auth, Storage, Edge Functions y Realtime) como backend.',
        'Multitenancy con Row Level Security en Postgres e identidad tomada de la sesión en el servidor.',
        'Facturación electrónica con Factus (sandbox) desde Edge Functions.',
      ],
      stack: ['Angular 21', 'TypeScript', 'Supabase', 'PostgreSQL'],
      result: null,
      links: [{ kind: 'demo', label: 'Demo', url: 'https://factu-web.vercel.app/login' }],
      screenshots: [],
    },
    {
      slug: 'vibesec',
      title: 'VibeSec',
      company: 'Proyecto propio',
      origin: 'own',
      featured: false,
      public: true,
      context: 'Chequeo de seguridad básico para apps web públicas antes de lanzarlas.',
      problem:
        'Muchas apps salen a producción con errores comunes: cabeceras de seguridad, cookies, CORS o rutas sensibles expuestas.',
      role: 'Lo diseñé y lo construí.',
      decisions: [
        'Solo comprobaciones acotadas y no destructivas a partir de una URL; no es un pentest.',
        'Confirmación de autorización y verificación de dominio antes de escanear.',
        'Informe con puntuación, evidencia, impacto y recomendaciones.',
        'Rate limiting persistente con Upstash Redis.',
      ],
      stack: ['Next.js', 'TypeScript', 'Upstash Redis', 'Vercel'],
      result: null,
      links: [{ kind: 'demo', label: 'Demo', url: 'https://vibe-sec.vercel.app/' }],
      screenshots: [],
    },
    {
      slug: 'leiber-langchain-films',
      title: 'Leiber LangChain Films',
      company: 'Proyecto propio',
      origin: 'own',
      featured: false,
      public: true,
      context: 'Laboratorio para integrar modelos de lenguaje en una API de gestión de películas.',
      problem: 'Probar cómo encadenar tareas de un LLM dentro de un backend Java real.',
      role: 'Lo diseñé y lo construí.',
      decisions: [
        'Spring Boot para la API REST.',
        'LangChain4j para encadenar tareas del modelo de lenguaje.',
        'Docker y Docker Compose para el despliegue.',
      ],
      stack: ['Java', 'Spring Boot', 'LangChain4j', 'Gradle', 'Docker'],
      result: null,
      links: [
        { kind: 'repo', label: 'Repositorio', url: 'https://github.com/leiberbertel/leiber-langchain-films' },
        {
          kind: 'demo',
          label: 'API (Swagger)',
          url: 'https://leiberplay.onrender.com/leiber-play/api/swagger-ui/index.html',
        },
      ],
      screenshots: [],
    },
    {
      slug: 'compartelo',
      title: 'Compartelo',
      company: 'Proyecto propio',
      origin: 'own',
      featured: false,
      public: true,
      context: 'Plataforma web para compartir suscripciones digitales y dividir costos, pensada primero para Colombia.',
      problem: 'Dividir el costo de una suscripción entre varias personas de forma segura.',
      role: 'Lo diseñé y lo construí.',
      decisions: [
        'Supabase como backend con Row Level Security en todas las tablas.',
        'Pagos agnósticos al proveedor para integrar Wompi, Mercado Pago o Stripe sin rediseñar el flujo.',
        'Credenciales compartidas guardadas en campos cifrados.',
        'Capas separadas: dominio, aplicación, datos y presentación.',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Tailwind CSS'],
      result: null,
      links: [{ kind: 'demo', label: 'Demo', url: 'https://compartelo.vercel.app/' }],
      screenshots: [],
    },
  ],

  experience: [
    {
      company: 'Bizagi',
      role: 'AI-First Full Stack Developer',
      start: '2026-11',
      end: null,
      summary:
        'Diseño flujos de desarrollo asistidos por IA para equipos de ingeniería: orquestación de agentes, integraciones MCP y RAG.',
      highlights: ['Stack: Angular, React, C#/.NET y Azure.'],
    },
    {
      company: 'Quipux',
      role: 'Analista Desarrollador (Web y Mobile)',
      location: 'Medellín, Colombia',
      start: '2023-12',
      end: '2026-10',
      summary:
        'Backend, web y mobile para productos de movilidad ciudadana, incluida una app para Costa de Marfil.',
      highlights: [
        'Implementé multi-agentes con skills especializadas bajo SDD: −60 % en tiempos de entrega de versiones.',
        'Bajé consultas SQL en producción de hasta 4 minutos a menos de 5 segundos.',
        'Automaticé con Python la gestión de líneas base de versiones: de 4 horas a 2 minutos.',
        'Migré el sistema de Java 8 a Java 21 y productos de AngularJS 1.5.3 a Angular 19 con módulos federados.',
        'Lideré la adopción de pruebas unitarias y de integración en los pipelines de CI/CD.',
        'Desarrollé funcionalidades en tres apps móviles: una en Flutter (Android e iOS) y dos nativas en Kotlin con Jetpack Compose.',
      ],
      metric: { value: '−60 %', label: 'en tiempos de entrega de versiones', source: 'cv' },
    },
    {
      company: 'Proyectos independientes',
      role: 'Desarrollador Full Stack',
      start: '2023-05',
      end: null,
      summary: 'APIs, backends y apps web propias para practicar y ampliar mi stack.',
      highlights: [
        'APIs REST con Java (Spring Data, Spring Security) y Node.js (Express, Sequelize, Passport, TypeScript), documentadas con Swagger UI.',
        'Backends en Python (Django, FastAPI, SQLAlchemy) y PHP.',
        'Bases de datos MySQL, PostgreSQL y MongoDB, e infraestructura en AWS.',
      ],
    },
  ],

  stack: [
    {
      domain: 'AI Engineering',
      items: ['Agentes de IA', 'RAG', 'MCP', 'Azure AI Search', 'Azure AI Foundry'],
    },
    {
      domain: 'Backend',
      items: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'C# / .NET',
        'Python (FastAPI, Django)',
        'Node.js (Express)',
        'PostgreSQL',
        'MySQL',
        'MongoDB',
      ],
    },
    { domain: 'Frontend', items: ['Angular', 'React', 'TypeScript'] },
    { domain: 'Mobile', items: ['Flutter', 'Kotlin Multiplatform', 'Kotlin + Jetpack Compose'] },
    { domain: 'Cloud / DevOps', items: ['AWS', 'Azure', 'Docker', 'CI/CD'] },
    { domain: 'Prácticas', items: ['Clean Architecture', 'DDD', 'SDD', 'Pruebas unitarias y de integración'] },
  ],

  teaching: [
    {
      title: 'Capacitaciones internas en IA',
      organization: 'Quipux',
      period: null,
      description: 'Dicté capacitaciones al equipo sobre inteligencia artificial y buenas prácticas de desarrollo.',
    },
    {
      title: 'Monitor académico',
      organization: 'Universidad Católica de Oriente',
      period: '2024 – 2025',
      description:
        'Acompañé a estudiantes en análisis, diseño, programación y bases de datos con casos prácticos orientados al trabajo, apoyando al docente principal.',
    },
  ],
};
