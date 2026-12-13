import { PortfolioContent } from './content.model';

/**
 * Spanish content (source of truth, spec §6). `content.{en,pt,fr}.ts` translate its prose.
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
      { kind: 'linkedin', url: 'https://www.linkedin.com/in/leiber-bertel/' },
      { kind: 'github', url: 'https://github.com/leiberbertel' },
      { kind: 'twitter', url: 'https://twitter.com/BertelLeiber' },
      { kind: 'platzi', url: 'https://platzi.com/p/leiberbertel/' },
      {
        kind: 'cv',
        url: 'https://plhmjzol7fhqdza8.public.blob.vercel-storage.com/pdf/leiber_bertel_curriculum.pdf',
      },
    ],
    contactChannels: ['linkedin', 'form'],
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
          url: 'https://apps.apple.com/ci/app/cgi-digital/id1611186333',
        },
        {
          kind: 'play-store',
          url: 'https://play.google.com/store/apps/details?id=com.quipux.app.ssdd.costa',
        },
      ],
      screenshotsAllowed: true,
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
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'multiagentes-sdd',
      title: 'Multi-agentes con skills bajo SDD',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'Equipo de desarrollo de Quipux que entrega versiones de varios productos de movilidad.',
      problem:
        'Cada versión pasaba por análisis, implementación y pruebas hechos a mano, y eso alargaba la entrega.',
      role: 'Diseñé e implementé un sistema de agentes de IA con skills especializadas, guiado por Spec-Driven Development, y capacité al equipo para usarlo.',
      decisions: [
        'La spec es la fuente de verdad: un agente la genera a partir del análisis y los demás trabajan sobre ella.',
        'Agentes especializados por etapa: spec, implementación, revisión y cumplimiento, en vez de un asistente general.',
        'El agente de pruebas genera los casos de prueba y ejecuta las pruebas automatizadas.',
        'Funciona con Claude Code, GitHub Copilot y OpenCode.',
      ],
      stack: ['Claude Code', 'GitHub Copilot', 'OpenCode', 'Agentes de IA', 'SDD'],
      result: 'Los tiempos de entrega de versiones bajaron un 60 %.',
      metric: { value: '−60 %', label: 'en tiempos de entrega de versiones', source: 'cv' },
      confidentialityNote: 'Herramienta interna: solo descripción, sin código ni capturas.',
      links: [],
      screenshotsAllowed: false,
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
      problem:
        'Había que rediseñar la app completa, y la migración se estimó en 3 semanas.',
      role: 'Rediseñé la app completa apoyándome en un sistema de agentes de IA.',
      decisions: [
        'Un sistema de agentes de IA para hacer el rediseño y la migración.',
        'Kotlin nativo con Jetpack Compose para la interfaz.',
        'Almacenamiento local con SQLite para consultas frecuentes: respuestas más rápidas y disponibles sin depender de la red.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Android', 'SQLite', 'Agentes de IA'],
      result: 'La migración, estimada en 3 semanas, quedó lista en 1.',
      metric: { value: '3 → 1 semanas', label: 'en el tiempo estimado de la migración', source: 'owner' },
      confidentialityNote:
        'Se distribuye por APK, fuera de las tiendas: solo descripción, sin capturas.',
      links: [],
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'appdocku',
      title: 'AppDocku',
      company: 'Quipux',
      origin: 'work',
      featured: false,
      public: false,
      context:
        'App nativa Android para consultas digitales y escaneo NFC de documentos legales expedidos por la Secretaría de Movilidad de Costa de Marfil.',
      problem: 'Los documentos legales debían consultarse y verificarse desde el móvil.',
      role: 'Desarrollé funcionalidades de la app, entre ellas la consulta de títulos por NFC.',
      decisions: [
        'Kotlin nativo con Jetpack Compose para la interfaz.',
        'Consulta por NFC de títulos y otros documentos en los dispositivos Famoco que se usan en Costa de Marfil.',
        'Integración resiliente con un servicio externo nacional que fallaba con frecuencia: timeouts, reintentos y circuit breaker para que sus errores quedaran aislados, el resto de la app siguiera funcionando y el usuario recibiera un aviso claro.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'NFC', 'Famoco', 'Android'],
      result: 'Los documentos se consultan leyéndolos por NFC desde los dispositivos Famoco en Costa de Marfil.',
      confidentialityNote:
        'Se distribuye por APK, fuera de las tiendas: solo descripción, sin capturas.',
      links: [],
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'factu-web',
      title: 'FactuWeb',
      company: null,
      origin: 'own',
      featured: true,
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
      links: [{ kind: 'demo', url: 'https://factu-web.vercel.app/login' }],
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'foodscan',
      title: 'Foodscan',
      company: null,
      origin: 'own',
      featured: true,
      public: true,
      context: 'App móvil para calcular los macros de cada comida y mejorar la alimentación.',
      problem: 'Calcular a mano las calorías y los macros de cada comida es lento.',
      role: 'La diseñé y la construí.',
      decisions: [
        'Foto de la comida analizada con Gemini: detecta varios alimentos y estima peso, calorías y macros de cada uno.',
        'Local-first: el diario nutricional se guarda en el dispositivo con Hive.',
        'Metas diarias calculadas con Mifflin-St Jeor según actividad y objetivo, o fijadas a mano.',
        'Revisión y edición de cada resultado antes de guardarlo.',
      ],
      stack: ['Flutter', 'Dart', 'Gemini', 'Hive'],
      result: null,
      links: [],
      screenshotsAllowed: false,
      screenshots: [],
    },
  ],

  experience: [
    {
      company: 'Bizagi',
      role: 'AI-First Full Stack Developer',
      location: 'Remoto',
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
      period: 'feb. 2025 – oct. 2026',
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
