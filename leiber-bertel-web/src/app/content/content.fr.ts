import { PortfolioContent } from './content.model';

/**
 * French content, translated from `content.es.ts` (the source of truth, spec §6).
 * Only prose changes: slugs, links, featured cases and metric figures stay as in Spanish
 * (content.spec.ts checks it). Names of people, companies, products and technologies are not translated.
 * French typography: a non-breaking space (` `) goes before `:` and `%`.
 */
export const CONTENT_FR: PortfolioContent = {
  profile: {
    name: 'Leiber Bertel',
    fullName: 'Leiber Abraham Bertel Semprun',
    role: 'AI-First Full Stack Developer',
    valuePhrase:
      'Je conçois et développe des logiciels évolutifs avec des agents d’IA et l’automatisation : API, web et mobile.',
    heroStack: ['Java', 'Spring Boot', 'Flutter', 'Kotlin Multiplatform'],
    currentCompany: { name: 'Bizagi', since: '2026-11' },
    location: 'Medellín, Colombia',
    availability: 'Télétravail ou hybride',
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
      value: '−60 %',
      label: 'sur les délais de livraison des versions grâce à un système multi-agents piloté par SDD (Quipux)',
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
        'Application mobile de services de mobilité pour les citoyens de Côte d’Ivoire, sur Android et iOS : amendes, démarches, consultations, paiements et prise de rendez-vous.',
      problem: 'Les services à fort volume de données faisaient trop attendre les utilisateurs de l’application.',
      role: 'J’ai développé des fonctionnalités de l’application en Flutter et amélioré les performances des services qu’elle utilise.',
      decisions: [
        'Flutter, pour garder une seule base de code sur Android et iOS.',
        'Chargement progressif et pagination dans les services à fort volume de données.',
      ],
      stack: ['Flutter', 'Dart', 'Android', 'iOS'],
      result:
        'Les temps d’attente ont baissé de 40 %. C’est la seule de mes applications publiée sur l’App Store et Google Play.',
      metric: { value: '−40 %', label: 'sur les temps d’attente', source: 'cv' },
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
      title: 'Modernisation de la plateforme',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'Produits web en production avec un backend en Java 8 et un frontend en AngularJS 1.5.3.',
      problem:
        'Des versions qui n’étaient plus maintenues, des requêtes SQL pouvant prendre jusqu’à 4 minutes dans des services à fort volume de données et des tâches de versionnage manuelles.',
      role: 'J’ai dirigé la migration technique et l’optimisation des performances, et automatisé le versionnage.',
      decisions: [
        'Migrer l’ensemble du système de Java 8 vers Java 21, avec des tests approfondis et la mise à jour des dépendances.',
        'Migrer les produits d’AngularJS 1.5.3 vers Angular 19 avec une architecture Module Federation.',
        'Tuning et optimisation des requêtes SQL en production.',
        'Automatiser en Python la gestion des baselines de versions sur plusieurs produits.',
        'Tests unitaires et d’intégration dans les pipelines CI/CD.',
      ],
      stack: ['Java 21', 'Angular 19', 'Module Federation', 'SQL', 'Python', 'CI/CD'],
      result:
        'Des requêtes qui prenaient jusqu’à 4 minutes s’exécutent en moins de 5 secondes, et un processus manuel de 4 heures ne prend plus que 2 minutes.',
      metric: { value: '4 min → <5 s', label: 'sur le temps de réponse des requêtes', source: 'cv' },
      confidentialityNote: 'Système interne : ni captures d’écran ni code propriétaire.',
      links: [],
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'multiagentes-sdd',
      title: 'Multi-agents à skills pilotés par SDD',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'L’équipe de développement de Quipux, qui livre des versions de plusieurs produits de mobilité.',
      problem:
        'Chaque version passait par une analyse, une implémentation et des tests faits à la main, ce qui allongeait la livraison.',
      role: 'J’ai conçu et mis en place un système d’agents d’IA dotés de skills spécialisées, piloté par le Spec-Driven Development, et formé l’équipe à son utilisation.',
      decisions: [
        'La spec est la source de vérité : un agent la rédige à partir de l’analyse et les autres travaillent à partir d’elle.',
        'Un agent spécialisé par étape (spec, implémentation, revue et conformité) plutôt qu’un assistant généraliste.',
        'L’agent de test génère les cas de test et exécute les tests automatisés.',
        'Compatible avec Claude Code, GitHub Copilot et OpenCode.',
      ],
      stack: ['Claude Code', 'GitHub Copilot', 'OpenCode', 'Agents d’IA', 'SDD'],
      result: 'Les délais de livraison des versions ont baissé de 60 %.',
      metric: { value: '−60 %', label: 'sur les délais de livraison des versions', source: 'cv' },
      confidentialityNote: 'Outil interne : description uniquement, sans code ni captures d’écran.',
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
      context: 'Application Android native pour gérer et enregistrer les opérations de dépannage et de fourrière.',
      problem: 'Il fallait refondre toute l’application, et la migration était estimée à 3 semaines.',
      role: 'J’ai refondu toute l’application en m’appuyant sur un système d’agents d’IA.',
      decisions: [
        'Un système d’agents d’IA pour mener la refonte et la migration.',
        'Kotlin natif avec Jetpack Compose pour l’interface.',
        'Stockage local avec SQLite pour les consultations fréquentes : des réponses plus rapides, disponibles sans dépendre du réseau.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Android', 'SQLite', 'Agents d’IA'],
      result: 'La migration, estimée à 3 semaines, a été terminée en 1 semaine.',
      metric: { value: '3 → 1 semaines', label: 'par rapport à l’estimation de la migration', source: 'owner' },
      confidentialityNote:
        'Distribuée en APK, hors des stores d’applications : description uniquement, sans captures d’écran.',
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
        'Application Android native pour la consultation numérique et la lecture NFC de documents officiels délivrés par le secrétariat à la mobilité de Côte d’Ivoire.',
      problem: 'Les documents officiels devaient pouvoir être consultés et vérifiés depuis un mobile.',
      role: 'J’ai développé des fonctionnalités de l’application, dont la consultation des titres par NFC.',
      decisions: [
        'Kotlin natif avec Jetpack Compose pour l’interface.',
        'Consultation par NFC des titres et d’autres documents sur les terminaux Famoco utilisés en Côte d’Ivoire.',
        'Intégration résiliente avec un service externe national souvent défaillant : timeouts, retries et circuit breaker pour que ses erreurs restent isolées, que le reste de l’application continue de fonctionner et que l’utilisateur reçoive un message clair.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'NFC', 'Famoco', 'Android'],
      result: 'Les documents se consultent par lecture NFC sur les terminaux Famoco en Côte d’Ivoire.',
      confidentialityNote:
        'Distribuée en APK, hors des stores d’applications : description uniquement, sans captures d’écran.',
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
      context:
        'Système de facturation et de gestion de stock multi-tenant (SaaS) pour des commerces comme des bars et des boutiques.',
      problem:
        'Chaque commerce doit pouvoir facturer, gérer son stock et émettre des factures électroniques sans voir les données des autres.',
      role: 'Je l’ai conçu et développé.',
      decisions: [
        'Angular 21 standalone et zoneless côté frontend.',
        'Supabase (Postgres, Auth, Storage, Edge Functions et Realtime) comme backend.',
        'Multi-tenant avec Row Level Security dans Postgres et identité issue de la session côté serveur.',
        'Facturation électronique avec Factus (sandbox) depuis des Edge Functions.',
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
      context: 'Application mobile qui calcule les macros de chaque repas pour mieux s’alimenter.',
      problem: 'Calculer à la main les calories et les macros de chaque repas prend du temps.',
      role: 'Je l’ai conçue et développée.',
      decisions: [
        'Photo du repas analysée par Gemini : il détecte plusieurs aliments et estime le poids, les calories et les macros de chacun.',
        'Local-first : le journal alimentaire est stocké sur l’appareil avec Hive.',
        'Objectifs quotidiens calculés avec Mifflin-St Jeor selon le niveau d’activité et l’objectif, ou fixés à la main.',
        'Chaque résultat peut être vérifié et modifié avant d’être enregistré.',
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
      location: 'Télétravail',
      start: '2026-11',
      end: null,
      summary:
        'Je conçois des workflows de développement assistés par l’IA pour les équipes d’ingénierie : orchestration d’agents, intégrations MCP et RAG.',
      highlights: ['Stack : Angular, React, C#/.NET et Azure.'],
    },
    {
      company: 'Quipux',
      role: 'Développeur logiciel (Web et Mobile)',
      location: 'Medellín, Colombia',
      start: '2023-12',
      end: '2026-10',
      summary:
        'Backend, web et mobile pour des produits de mobilité destinés aux citoyens, dont une application pour la Côte d’Ivoire.',
      highlights: [
        'J’ai mis en place un système multi-agents à skills spécialisées piloté par SDD : −60 % sur les délais de livraison des versions.',
        'J’ai ramené à moins de 5 secondes des requêtes SQL en production qui prenaient jusqu’à 4 minutes.',
        'J’ai automatisé en Python la gestion des baselines de versions : de 4 heures à 2 minutes.',
        'J’ai migré le système de Java 8 vers Java 21, et des produits d’AngularJS 1.5.3 vers Angular 19 avec Module Federation.',
        'J’ai piloté l’adoption des tests unitaires et d’intégration dans les pipelines CI/CD.',
        'J’ai développé des fonctionnalités pour trois applications mobiles : une en Flutter (Android et iOS) et deux natives en Kotlin avec Jetpack Compose.',
      ],
      metric: { value: '−60 %', label: 'sur les délais de livraison des versions', source: 'cv' },
    },
    {
      company: 'Projets indépendants',
      role: 'Développeur Full Stack',
      start: '2023-05',
      end: null,
      summary: 'Des API, des backends et des applications web personnels pour pratiquer et élargir ma stack.',
      highlights: [
        'API REST en Java (Spring Data, Spring Security) et Node.js (Express, Sequelize, Passport, TypeScript), documentées avec Swagger UI.',
        'Backends en Python (Django, FastAPI, SQLAlchemy) et PHP.',
        'Bases de données MySQL, PostgreSQL et MongoDB, et infrastructure sur AWS.',
      ],
    },
  ],

  stack: [
    {
      domain: 'AI Engineering',
      items: ['Agents d’IA', 'RAG', 'MCP', 'Azure AI Search', 'Azure AI Foundry'],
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
    { domain: 'Pratiques', items: ['Clean Architecture', 'DDD', 'SDD', 'Tests unitaires et d’intégration'] },
  ],

  teaching: [
    {
      title: 'Formations internes à l’IA',
      organization: 'Quipux',
      period: 'févr. 2025 – oct. 2026',
      description:
        'J’ai animé des formations pour l’équipe sur l’intelligence artificielle et les bonnes pratiques de développement.',
    },
    {
      title: 'Tuteur académique',
      organization: 'Universidad Católica de Oriente',
      period: '2024 – 2025',
      description:
        'J’ai accompagné des étudiants en analyse, conception, programmation et bases de données à travers des cas pratiques tournés vers le monde professionnel, en appui à l’enseignant principal.',
    },
  ],
};
