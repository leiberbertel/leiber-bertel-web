import { PortfolioContent } from './content.model';

/**
 * Brazilian Portuguese content, translated from `content.es.ts` (the source of truth, spec §6).
 * Only prose changes: slugs, links, featured cases and metric figures stay as in Spanish
 * (content.spec.ts checks it). Names of people, companies, products and technologies are not translated.
 */
export const CONTENT_PT: PortfolioContent = {
  profile: {
    name: 'Leiber Bertel',
    fullName: 'Leiber Abraham Bertel Semprun',
    role: 'AI-First Full Stack Developer',
    valuePhrase:
      'Projeto e desenvolvo software escalável com agentes de IA e automação: APIs, web e mobile.',
    heroStack: ['Java', 'Spring Boot', 'Flutter', 'Kotlin Multiplatform'],
    currentCompany: { name: 'Bizagi', since: '2026-11' },
    location: 'Medellín, Colombia',
    availability: 'Remoto ou híbrido',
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
      value: '−60%',
      label: 'no tempo de entrega de versões com multiagentes guiados por SDD (Quipux)',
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
        'App mobile de mobilidade urbana para a Costa do Marfim, em Android e iOS: multas, serviços, consultas, pagamentos e agendamento.',
      problem: 'Os serviços com grande volume de dados faziam os usuários do app esperarem demais.',
      role: 'Desenvolvi funcionalidades do app em Flutter e melhorei o desempenho dos serviços que ele consome.',
      decisions: [
        'Flutter para manter uma única base de código em Android e iOS.',
        'Carregamento progressivo e paginação nos serviços com grande volume de dados.',
      ],
      stack: ['Flutter', 'Dart', 'Android', 'iOS'],
      result: 'O tempo de espera caiu 40%. É o único dos meus apps publicado na App Store e no Google Play.',
      metric: { value: '−40%', label: 'no tempo de espera', source: 'cv' },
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
      title: 'Modernização da plataforma',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'Produtos web em produção com backend em Java 8 e frontend em AngularJS 1.5.3.',
      problem:
        'Versões sem suporte, consultas SQL de até 4 minutos em serviços com grande volume de dados e tarefas manuais de versionamento.',
      role: 'Liderei a migração técnica e a otimização de desempenho, e automatizei o versionamento.',
      decisions: [
        'Migrar o sistema inteiro de Java 8 para Java 21, com testes abrangentes e atualização de dependências.',
        'Migrar os produtos de AngularJS 1.5.3 para Angular 19 com arquitetura de Module Federation.',
        'Tuning e otimização de consultas SQL em produção.',
        'Automatizar com Python a gestão das baselines de versões em vários produtos.',
        'Testes unitários e de integração nos pipelines de CI/CD.',
      ],
      stack: ['Java 21', 'Angular 19', 'Module Federation', 'SQL', 'Python', 'CI/CD'],
      result:
        'Consultas que levavam até 4 minutos passaram a levar menos de 5 segundos, e um processo manual de 4 horas passou a levar 2 minutos.',
      metric: { value: '4 min → <5 s', label: 'no tempo de resposta das consultas', source: 'cv' },
      confidentialityNote: 'Sistema interno: sem capturas de tela nem código proprietário.',
      links: [],
      screenshotsAllowed: false,
      screenshots: [],
    },
    {
      slug: 'multiagentes-sdd',
      title: 'Multiagentes com skills guiados por SDD',
      company: 'Quipux',
      origin: 'work',
      featured: true,
      public: false,
      context: 'Equipe de desenvolvimento da Quipux que entrega versões de vários produtos de mobilidade.',
      problem: 'Cada versão passava por análise, implementação e testes feitos à mão, o que atrasava a entrega.',
      role: 'Projetei e implementei um sistema de agentes de IA com skills especializadas, guiado por Spec-Driven Development, e treinei a equipe para usá-lo.',
      decisions: [
        'A spec é a fonte da verdade: um agente a gera a partir da análise e os demais trabalham sobre ela.',
        'Agentes especializados por etapa (spec, implementação, revisão e conformidade), em vez de um assistente genérico.',
        'O agente de testes gera os casos de teste e executa os testes automatizados.',
        'Funciona com Claude Code, GitHub Copilot e OpenCode.',
      ],
      stack: ['Claude Code', 'GitHub Copilot', 'OpenCode', 'Agentes de IA', 'SDD'],
      result: 'O tempo de entrega de versões caiu 60%.',
      metric: { value: '−60%', label: 'no tempo de entrega de versões', source: 'cv' },
      confidentialityNote: 'Ferramenta interna: apenas descrição, sem código nem capturas de tela.',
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
      context: 'App nativo Android para a gestão e o registro de operações de guinchos e pátios.',
      problem: 'Era preciso redesenhar o app inteiro, e a migração foi estimada em 3 semanas.',
      role: 'Redesenhei o app inteiro com o apoio de um sistema de agentes de IA.',
      decisions: [
        'Um sistema de agentes de IA para fazer o redesenho e a migração.',
        'Kotlin nativo com Jetpack Compose para a interface.',
        'Armazenamento local com SQLite para consultas frequentes: respostas mais rápidas e disponíveis sem depender da rede.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Android', 'SQLite', 'Agentes de IA'],
      result: 'A migração, estimada em 3 semanas, ficou pronta em 1.',
      metric: { value: '3 → 1 semanas', label: 'no tempo estimado da migração', source: 'owner' },
      confidentialityNote: 'Distribuído por APK, fora das lojas: apenas descrição, sem capturas de tela.',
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
        'App nativo Android para consultas digitais e leitura por NFC de documentos legais emitidos pela Secretaria de Mobilidade da Costa do Marfim.',
      problem: 'Os documentos legais precisavam ser consultados e verificados pelo celular.',
      role: 'Desenvolvi funcionalidades do app, entre elas a consulta de títulos por NFC.',
      decisions: [
        'Kotlin nativo com Jetpack Compose para a interface.',
        'Consulta por NFC de títulos e outros documentos nos dispositivos Famoco usados na Costa do Marfim.',
        'Integração resiliente com um serviço externo nacional que falhava com frequência: timeouts, retries e circuit breaker para que os erros ficassem isolados, o restante do app continuasse funcionando e o usuário recebesse um aviso claro.',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'NFC', 'Famoco', 'Android'],
      result: 'Os documentos são consultados por leitura NFC nos dispositivos Famoco na Costa do Marfim.',
      confidentialityNote: 'Distribuído por APK, fora das lojas: apenas descrição, sem capturas de tela.',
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
      context: 'Sistema de faturamento e estoque multitenant (SaaS) para negócios como bares e lojas.',
      problem:
        'Cada negócio precisa faturar, controlar o estoque e emitir fatura eletrônica sem ver os dados dos outros.',
      role: 'Projetei e desenvolvi o sistema.',
      decisions: [
        'Angular 21 standalone e zoneless no frontend.',
        'Supabase (Postgres, Auth, Storage, Edge Functions e Realtime) como backend.',
        'Multitenancy com Row Level Security no Postgres e identidade obtida da sessão no servidor.',
        'Faturamento eletrônico com Factus (sandbox) a partir de Edge Functions.',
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
      context: 'App mobile para calcular os macros de cada refeição e melhorar a alimentação.',
      problem: 'Calcular à mão as calorias e os macros de cada refeição é demorado.',
      role: 'Projetei e desenvolvi o app.',
      decisions: [
        'Foto da refeição analisada com Gemini: detecta vários alimentos e estima o peso, as calorias e os macros de cada um.',
        'Local-first: o diário alimentar fica salvo no dispositivo com Hive.',
        'Metas diárias calculadas com Mifflin-St Jeor conforme o nível de atividade e o objetivo, ou definidas manualmente.',
        'Revisão e edição de cada resultado antes de salvar.',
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
        'Projeto fluxos de desenvolvimento assistidos por IA para equipes de engenharia: orquestração de agentes, integrações MCP e RAG.',
      highlights: ['Stack: Angular, React, C#/.NET e Azure.'],
    },
    {
      company: 'Quipux',
      role: 'Desenvolvedor de Software (Web e Mobile)',
      location: 'Medellín, Colombia',
      start: '2023-12',
      end: '2026-10',
      summary:
        'Backend, web e mobile para produtos de mobilidade urbana, incluindo um app para a Costa do Marfim.',
      highlights: [
        'Implementei multiagentes com skills especializadas guiados por SDD: −60% no tempo de entrega de versões.',
        'Reduzi consultas SQL em produção de até 4 minutos para menos de 5 segundos.',
        'Automatizei com Python a gestão das baselines de versões: de 4 horas para 2 minutos.',
        'Migrei o sistema de Java 8 para Java 21 e produtos de AngularJS 1.5.3 para Angular 19 com Module Federation.',
        'Liderei a adoção de testes unitários e de integração nos pipelines de CI/CD.',
        'Desenvolvi funcionalidades em três apps mobile: um em Flutter (Android e iOS) e dois nativos em Kotlin com Jetpack Compose.',
      ],
      metric: { value: '−60%', label: 'no tempo de entrega de versões', source: 'cv' },
    },
    {
      company: 'Projetos independentes',
      role: 'Desenvolvedor Full Stack',
      start: '2023-05',
      end: null,
      summary: 'APIs, backends e aplicações web próprias para praticar e ampliar meu stack.',
      highlights: [
        'APIs REST com Java (Spring Data, Spring Security) e Node.js (Express, Sequelize, Passport, TypeScript), documentadas com Swagger UI.',
        'Backends em Python (Django, FastAPI, SQLAlchemy) e PHP.',
        'Bancos de dados MySQL, PostgreSQL e MongoDB, e infraestrutura na AWS.',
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
    { domain: 'Práticas', items: ['Clean Architecture', 'DDD', 'SDD', 'Testes unitários e de integração'] },
  ],

  teaching: [
    {
      title: 'Treinamentos internos em IA',
      organization: 'Quipux',
      period: 'fev. 2025 – out. 2026',
      description: 'Ministrei treinamentos para a equipe sobre inteligência artificial e boas práticas de desenvolvimento.',
    },
    {
      title: 'Monitor acadêmico',
      organization: 'Universidad Católica de Oriente',
      period: '2024 – 2025',
      description:
        'Acompanhei estudantes em análise, projeto, programação e bancos de dados com casos práticos voltados ao mercado de trabalho, apoiando o professor titular.',
    },
  ],
};
