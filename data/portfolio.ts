export type Locale = 'en' | 'pt';
export type ThemeMode = 'dark' | 'light';

export type PortfolioData = {
  brand: string;
  role: string;
  name: string;
  githubUsername: string;
  headlinePrefix: string;
  subtitle: string;
  description: string;
  welcome: string;
  location: string;
  status: string;
  statusCopy: string;
  navItems: Array<{ label: string; href: string }>;
  techStack: string[];
  project: {
    name: string;
    label: string;
    description: string;
    tags: string[];
    progress: number;
  };
  overview: Array<{ label: string; value: string; delta: string }>;
  activity: Array<{ title: string; time: string; tone: 'violet' | 'blue' | 'slate' | 'green' }>;
  lastUpdated: string;
  ui: {
    navigation: string;
    status: string;
    preferences: string;
    language: string;
    theme: string;
    dark: string;
    light: string;
    currentFocus: string;
    letsTalk: string;
    footer: string;
    techStack: string;
    viewProjects: string;
    contactMe: string;
    featuredProject: string;
    progress: string;
    previewTitle: string;
    previewDescription: string;
    currentWork: string;
    currentStatus: string;
    localTime: string;
    githubOverview: string;
    liveApi: string;
    snapshot: string;
    sourceLive: string;
    sourceSnapshot: string;
    recentActivity: string;
    activityTrend: string;
    repoBreakdown: string;
    commitsLabel: string;
  };
  pages: {
    projects: {
      eyebrow: string;
      title: string;
      description: string;
      dashboardTitle: string;
      dashboardSubtitle: string;
      labels: {
        project: string;
        category: string;
        status: string;
        progress: string;
        stack: string;
        openRepo: string;
        pipeline: string;
        activeModules: string;
      };
      stats: Array<{ label: string; value: string; delta: string }>;
      portfolio: Array<{
        name: string;
        href: string;
        siteHref?: string;
        createdAt?: string;
        category: string;
        status: string;
        stage: string;
        summary: string;
        stack: string[];
        image?: string;
        objective?: string;
        techDetails?: string[];
        highlights?: string[];
        progress: number;
        signal: 'green' | 'blue' | 'violet' | 'amber' | 'slate';
      }>;
      moreWork: string;
      workItems: string[];
      focus: string;
      focusItems: string[];
    };
    skills: {
      eyebrow: string;
      title: string;
      description: string;
      categories: Array<[string, string]>;
    };
    experience: {
      eyebrow: string;
      title: string;
      description: string;
      items: Array<[string, string]>;
    };
    activity: {
      eyebrow: string;
      title: string;
      description: string;
      items: string[];
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      contacts: Array<[string, string]>;
    };
  };
};

export const portfolioData: PortfolioData = {
  brand: 'FS',
  role: 'DEVELOPER',
  name: 'Felipe Sakai',
  githubUsername: 'FelipeSakai',
  headlinePrefix: "Hi, I'm",
  subtitle: 'Full Stack Developer',
  description: 'I build scalable, secure and reliable applications with clean code and great user experience.',
  welcome: 'Welcome to my portfolio',
  location: 'Sao Paulo, Brazil',
  status: 'Available',
  statusCopy: 'Studying front-end craft and specializing in backend, APIs, and data.',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Experience', href: '/experience' },
    { label: 'Activity', href: '/activity' },
    { label: 'Contact', href: '/contact' },
  ],
  techStack: ['Node.js', 'TypeScript', 'Laravel', 'PostgreSQL', 'Next.js', 'Fastify', 'Drizzle', 'Docker'],
  project: {
    name: 'CineSaaS',
    label: 'In Progress',
    description:
      'Backend SaaS multi-tenant for cinema operations, with IAM/Auth, RBAC, movies, rooms, sessions, seats, and real database tests.',
    tags: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'Vitest', 'Docker'],
    progress: 72,
  },
  overview: [
    { label: 'Public repos', value: '23', delta: 'GitHub' },
    { label: 'Commits this month', value: '64', delta: '30 days' },
    { label: 'Push events', value: '18', delta: '30 days' },
    { label: 'Active repos', value: '6', delta: 'Updated' },
  ],
  activity: [
    { title: 'Pushed 3 commits to CineSaaS', time: '2 hours ago', tone: 'violet' },
    { title: 'Implemented JWT refresh rotation', time: '5 hours ago', tone: 'blue' },
    { title: 'Optimized database queries', time: '1 day ago', tone: 'slate' },
    { title: 'Fixed minor bugs and improved performance', time: '2 days ago', tone: 'green' },
  ],
  lastUpdated: 'now',
  ui: {
    navigation: 'Navigation',
    status: 'Status',
    preferences: 'Preferences',
    language: 'Language',
    theme: 'Theme',
    dark: 'Dark',
    light: 'Light',
    currentFocus: 'Current Focus',
    letsTalk: "Let's talk",
    footer: 'Crafted with care.',
    techStack: 'Tech Stack',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    featuredProject: 'Featured Project',
    progress: 'Progress',
    previewTitle: 'CineSaaS Preview',
    previewDescription: 'Current streaming-style discovery layout used as visual inspiration for the platform.',
    currentWork: 'Current work',
    currentStatus: 'Current Status',
    localTime: 'Local time',
    githubOverview: 'GitHub Overview',
    liveApi: 'Live API',
    snapshot: 'Snapshot',
    sourceLive: 'Source: GitHub public API',
    sourceSnapshot: 'Fallback portfolio snapshot',
    recentActivity: 'Recent Activity',
    activityTrend: 'Activity Trend',
    repoBreakdown: 'Repo Breakdown',
    commitsLabel: 'commits',
  },
  pages: {
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work built like products',
      description: 'A focused view of the systems I have been shaping, with the CineSaaS platform as the main flagship and a few supporting initiatives around it.',
      dashboardTitle: 'Project Operations',
      dashboardSubtitle: 'A portfolio control room for real repos, study products, and backend labs.',
      labels: {
        project: 'Project',
        category: 'Category',
        status: 'Status',
        progress: 'Progress',
        stack: 'Stack',
        openRepo: 'Open repo',
        pipeline: 'Delivery pipeline',
        activeModules: 'Active modules',
      },
      stats: [
        { label: 'Tracked repos', value: '7', delta: 'Portfolio set' },
        { label: 'Main product', value: 'CineSaaS', delta: 'Backend SaaS' },
        { label: 'Backend focus', value: '4', delta: 'APIs / architecture' },
        { label: 'Frontend apps', value: '3', delta: 'Next.js / React' },
      ],
      portfolio: [
        {
          name: 'CineSaaS',
          href: 'https://github.com/FelipeSakai/cine-sass',
          createdAt: '2026',
          category: 'Cinema ERP SaaS',
          status: 'In progress',
          stage: 'Core modules',
          summary: 'Multi-tenant backend for cinema operations with IAM/Auth, RBAC, movies, rooms, sessions, seats, and E2E tests.',
          stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'Docker'],
          image: '/images/image.png',
          objective: 'Model a serious backend SaaS foundation for cinema management, with tenant isolation and operational modules evolving incrementally.',
          techDetails: [
            'Fastify keeps the HTTP layer lean while services and repositories hold business rules.',
            'Drizzle and PostgreSQL model IAM, catalog, rooms, sessions, and session seats with explicit tenant boundaries.',
            'Vitest and Supertest validate critical flows against a real database instead of mocked persistence.',
          ],
          highlights: ['IAM/Auth with refresh token rotation', 'RBAC by tenant membership', 'Movies, rooms, sessions, and seat maps'],
          progress: 50,
          signal: 'violet',
        },
        {
          name: 'desculp.ai',
          href: 'https://github.com/FelipeSakai/desculp.ai',
          createdAt: '2026',
          category: 'Full-stack product',
          status: 'MVP complete',
          stage: 'Local testing',
          summary: 'Excuse generator with Next.js frontend and NestJS backend, using deterministic rules instead of external AI.',
          stack: ['Next.js', 'NestJS', 'TypeScript', 'Tailwind'],
          image: '/images/desculp.ai.png',
          objective: 'Deliver a complete full-stack MVP with a simple form flow, predictable generation rules, and a clean separation between frontend and backend.',
          techDetails: [
            'Next.js handles the product interface, form flow, copy action, and regeneration interaction.',
            'NestJS exposes the generation endpoint and organizes the deterministic text composition rules.',
            'TypeScript keeps the parameter contracts predictable between UI and backend.',
          ],
          highlights: ['Custom dropdown UX', 'Backend generation endpoint', 'No dependency on external AI APIs'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'gympass-node',
          href: 'https://github.com/FelipeSakai/gympass-node',
          createdAt: '2024',
          category: 'Backend API',
          status: 'Complete study',
          stage: 'Auth + tests',
          summary: 'Node.js API focused on authentication, Fastify routes, Prisma/PostgreSQL integration, Swagger, and E2E tests.',
          stack: ['Fastify', 'Prisma', 'PostgreSQL', 'Vitest'],
          image: '/images/Gympass.png',
          objective: 'Practice a production-like backend API with authentication, persistence, documentation, and testing discipline.',
          techDetails: [
            'Fastify structures the API layer with plugins, routes, and authentication concerns.',
            'Prisma and PostgreSQL provide typed persistence for domain records and relational data.',
            'Vitest and Supertest cover unit and E2E flows for safer backend iteration.',
          ],
          highlights: ['JWT and cookies', 'Swagger documentation', 'Unit and E2E test setup'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'Laravel Perfil Links',
          href: 'https://github.com/FelipeSakai/laravel-perfil-links',
          createdAt: '2024',
          category: 'Laravel app',
          status: 'Complete product',
          stage: 'Profile links',
          summary: 'Laravel application for a personal link profile, focused on simple content management and a clean public page.',
          stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind'],
          objective: 'Build a practical profile-links product with backend management and a polished public-facing experience.',
          techDetails: [
            'Laravel organizes routing, controllers, views, and persistence in a conventional full-stack structure.',
            'MySQL stores profile and link records while the interface stays lightweight and easy to maintain.',
            'Tailwind supports a clean responsive page without adding unnecessary visual weight.',
          ],
          highlights: ['Profile links page', 'Laravel CRUD flow', 'Responsive public UI'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'devRoast',
          href: 'https://github.com/FelipeSakai/devRoast',
          category: 'Developer tool',
          status: 'Experiment',
          stage: 'Product UI',
          summary: 'Next.js application exploring code review/roast workflows with tRPC, Drizzle, React Query, and rich code tooling.',
          stack: ['Next.js', 'tRPC', 'Drizzle', 'React Query'],
          objective: 'Explore a developer-facing product experience around code analysis, review flows, and interactive code presentation.',
          techDetails: [
            'Next.js drives the product shell and app-level routing for the developer tool.',
            'tRPC and React Query keep client/server calls typed and cache-aware.',
            'Drizzle supports structured persistence while code tooling handles editor-style interactions.',
          ],
          highlights: ['Developer-tool UX', 'Typed API layer', 'Code-focused interaction experiments'],
          progress: 58,
          signal: 'amber',
        },
        {
          name: 'fastify-api-base',
          href: 'https://github.com/FelipeSakai/fastify-api-base',
          category: 'API foundation',
          status: 'Complete base',
          stage: 'Notes module',
          summary: 'Base API architecture for Node.js, Fastify, Drizzle, PostgreSQL, validation, linting, and modular backend studies.',
          stack: ['Fastify', 'Drizzle', 'PostgreSQL', 'Zod'],
          objective: 'Create a repeatable backend foundation for studying APIs with modular structure, validation, database access, and migrations.',
          techDetails: [
            'Fastify keeps the server bootstrap and route registration lightweight.',
            'Drizzle and PostgreSQL create a typed relational data layer with migrations.',
            'Zod validates environment and request contracts close to the application boundary.',
          ],
          highlights: ['Modular notes domain', 'Environment validation', 'Database migrations'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'next-airbnb',
          href: 'https://github.com/FelipeSakai/next-airbnb',
          category: 'Frontend clone',
          status: 'Started',
          stage: 'Interface build',
          summary: 'Next.js interface study focused on layout composition, component structure, and Tailwind-powered product UI.',
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
          objective: 'Practice marketplace-style UI composition, spacing, responsive layout, and component organization in Next.js.',
          techDetails: [
            'Next.js and React provide the app structure for reusable interface sections.',
            'TypeScript improves component contracts while Tailwind accelerates responsive styling.',
            'The project focuses on product layout decisions more than backend complexity.',
          ],
          highlights: ['Responsive UI practice', 'Component composition', 'Marketplace layout study'],
          progress: 5,
          signal: 'slate',
        },
        {
          name: 'clean-architecture-ddd',
          href: 'https://github.com/FelipeSakai/clean-architecture-ddd',
          category: 'Architecture lab',
          status: 'Study lab',
          stage: 'Domain model',
          summary: 'TypeScript study repository for clean architecture, DDD boundaries, use cases, entities, and testable core logic.',
          stack: ['TypeScript', 'Vitest', 'DDD'],
          objective: 'Study clean architecture and DDD patterns through isolated domain rules, use cases, and testable application core.',
          techDetails: [
            'TypeScript models entities, value objects, repositories, and use-case boundaries.',
            'Vitest keeps domain behavior verifiable without framework dependencies.',
            'The focus is architecture clarity rather than UI or infrastructure complexity.',
          ],
          highlights: ['Use-case boundaries', 'Domain-first code', 'Framework-independent tests'],
          progress: 42,
          signal: 'slate',
        },
      ],
      moreWork: 'More work',
      workItems: [
        'Admin tools for internal operations and permissions.',
        'Dashboard experiments with analytics-first interfaces.',
        'Reusable front-end systems for fast product shipping.',
      ],
      focus: 'Focus',
      focusItems: ['Front-end structure with product-grade hierarchy.', 'Dashboard interaction patterns and discovery UX.'],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Stack map for web and backend',
      description: 'A visual map of the languages, frameworks, databases, and tooling found across my public GitHub projects.',
      categories: [
        ['Frontend', 'React, Next.js, TypeScript, UI systems'],
        ['Backend', 'Node.js, PostgreSQL, auth and APIs'],
        ['Infra', 'Docker, deployments and env management'],
        ['Quality', 'Clean code, refactor-ready structure'],
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'A concise path through product work',
      description: 'Selected milestones that reflect how I think about building software: architecture first, UI clarity second, shipping third.',
      items: [
        ['2024', 'Focused on CineSaaS and product-grade interfaces with scalable front-end architecture.'],
        ['2023', 'Shipped systems for permissions, dashboards, and developer tooling.'],
        ['2022', 'Worked across full-stack features, integrations, and UI polish.'],
      ],
    },
    activity: {
      eyebrow: 'Activity',
      title: 'Recent progress and shipping rhythm',
      description: 'A quick view of what has been moving lately, with a focus on code health and shipped improvements.',
      items: ['Pushed 3 commits to CineSaaS', 'Implemented JWT refresh rotation', 'Optimized database queries', 'Fixed minor bugs and improved performance'],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let us build something polished',
      description: 'If the goal is a strong product presence, the fastest path is a simple conversation and a clear brief.',
      contacts: [
        ['Email', 'felipe@example.com'],
        ['GitHub', 'github.com/FelipeSakai'],
        ['LinkedIn', 'linkedin.com/in/felipesakai'],
      ],
    },
  },
};

export const portfolioDataPt: PortfolioData = {
  ...portfolioData,
  role: 'DESENVOLVEDOR',
  headlinePrefix: 'Oi, eu sou',
  subtitle: 'Desenvolvedor Full Stack',
  description: 'Construo aplicacoes escalaveis, seguras e confiaveis com codigo limpo e boa experiencia de uso.',
  welcome: 'Bem-vindo ao meu portfolio',
  status: 'Disponivel',
  statusCopy: 'Estudando front-end e me especializando em backend, APIs e dados.',
  navItems: [
    { label: 'Inicio', href: '/' },
    { label: 'Projetos', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Experiencia', href: '/experience' },
    { label: 'Atividade', href: '/activity' },
    { label: 'Contato', href: '/contact' },
  ],
  project: {
    ...portfolioData.project,
    label: 'Em andamento',
    description:
      'Backend SaaS multi-tenant para operacao de cinemas, com IAM/Auth, RBAC, filmes, salas, sessoes, assentos e testes com banco real.',
  },
  overview: [
    { label: 'Repos publicos', value: '23', delta: 'GitHub' },
    { label: 'Commits', value: '64', delta: 'Ultimos 30 dias' },
    { label: 'Push events', value: '18', delta: 'Ultimos 30 dias' },
    { label: 'Repos ativos', value: '6', delta: 'Atualizados em 30d' },
  ],
  activity: [
    { title: 'Enviei 3 commits para o CineSaaS', time: '2 horas atras', tone: 'violet' },
    { title: 'Implementei rotacao de refresh token JWT', time: '5 horas atras', tone: 'blue' },
    { title: 'Otimizei queries de banco de dados', time: '1 dia atras', tone: 'slate' },
    { title: 'Corrigi bugs menores e melhorei performance', time: '2 dias atras', tone: 'green' },
  ],
  ui: {
    navigation: 'Navegacao',
    status: 'Status',
    preferences: 'Preferencias',
    language: 'Idioma',
    theme: 'Tema',
    dark: 'Escuro',
    light: 'Claro',
    currentFocus: 'Foco Atual',
    letsTalk: 'Vamos conversar',
    footer: 'Feito com cuidado.',
    techStack: 'Stack Tecnica',
    viewProjects: 'Ver Projetos',
    contactMe: 'Contato',
    featuredProject: 'Projeto em Destaque',
    progress: 'Progresso',
    previewTitle: 'Preview do CineSaaS',
    previewDescription: 'Layout de descoberta no estilo streaming usado como referencia visual para a plataforma.',
    currentWork: 'Trabalho atual',
    currentStatus: 'Status Atual',
    localTime: 'Hora local',
    githubOverview: 'Resumo GitHub',
    liveApi: 'API ao vivo',
    snapshot: 'Snapshot',
    sourceLive: 'Fonte: API publica do GitHub',
    sourceSnapshot: 'Snapshot fallback do portfolio',
    recentActivity: 'Atividade Recente',
    activityTrend: 'Tendencia de Atividade',
    repoBreakdown: 'Repositorios',
    commitsLabel: 'commits',
  },
  pages: {
    projects: {
      eyebrow: 'Projetos',
      title: 'Trabalhos selecionados com mentalidade de produto',
      description: 'Uma visao focada dos sistemas que venho construindo, com CineSaaS como principal projeto e outras iniciativas de apoio ao redor dele.',
      dashboardTitle: 'Operacao de Projetos',
      dashboardSubtitle: 'Um painel de controle para repos reais, produtos de estudo e laboratorios backend.',
      labels: {
        project: 'Projeto',
        category: 'Categoria',
        status: 'Status',
        progress: 'Progresso',
        stack: 'Stack',
        openRepo: 'Abrir repo',
        pipeline: 'Pipeline de entrega',
        activeModules: 'Modulos ativos',
      },
      stats: [
        { label: 'Repos mapeados', value: '7', delta: 'Portfolio' },
        { label: 'Produto principal', value: 'CineSaaS', delta: 'Backend SaaS' },
        { label: 'Foco backend', value: '4', delta: 'APIs / arquitetura' },
        { label: 'Apps frontend', value: '3', delta: 'Next.js / React' },
      ],
      portfolio: [
        {
          name: 'CineSaaS',
          href: 'https://github.com/FelipeSakai/cine-sass',
          createdAt: '2026',
          category: 'ERP SaaS para cinemas',
          status: 'Em andamento',
          stage: 'Modulos core',
          summary: 'Backend multi-tenant para operacao de cinemas com IAM/Auth, RBAC, filmes, salas, sessoes, assentos e testes E2E.',
          stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'Docker'],
          image: '/images/image.png',
          objective: 'Modelar uma base backend SaaS seria para gestao de cinemas, com isolamento por tenant e modulos operacionais evoluindo de forma incremental.',
          techDetails: [
            'Fastify mantem a camada HTTP enxuta enquanto services e repositories concentram regras de negocio.',
            'Drizzle e PostgreSQL modelam IAM, catalogo, salas, sessoes e assentos com fronteiras explicitas por tenant.',
            'Vitest e Supertest validam fluxos criticos contra banco real, sem depender apenas de mocks.',
          ],
          highlights: ['IAM/Auth com rotacao de refresh token', 'RBAC por membership do tenant', 'Filmes, salas, sessoes e mapa de assentos'],
          progress: 50,
          signal: 'violet',
        },
        {
          name: 'desculp.ai',
          href: 'https://github.com/FelipeSakai/desculp.ai',
          createdAt: '2026',
          category: 'Produto full-stack',
          status: 'MVP completo',
          stage: 'Teste local',
          summary: 'Gerador de desculpas com frontend Next.js e backend NestJS, usando regras deterministicas em vez de IA externa.',
          stack: ['Next.js', 'NestJS', 'TypeScript', 'Tailwind'],
          image: '/images/desculp.ai.png',
          objective: 'Entregar um MVP full-stack completo com fluxo simples de formulario, regras previsiveis de geracao e separacao clara entre front e backend.',
          techDetails: [
            'Next.js cuida da interface, formulario, acao de copiar e fluxo de regeracao.',
            'NestJS expoe o endpoint de geracao e organiza as regras deterministicas de composicao textual.',
            'TypeScript mantem contratos previsiveis entre UI e backend.',
          ],
          highlights: ['Dropdown customizado', 'Endpoint backend de geracao', 'Sem dependencia de APIs externas de IA'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'gympass-node',
          href: 'https://github.com/FelipeSakai/gympass-node',
          createdAt: '2024',
          category: 'API backend',
          status: 'Estudo completo',
          stage: 'Auth + testes',
          summary: 'API Node.js com foco em autenticacao, rotas Fastify, integracao Prisma/PostgreSQL, Swagger e testes E2E.',
          stack: ['Fastify', 'Prisma', 'PostgreSQL', 'Vitest'],
          image: '/images/Gympass.png',
          objective: 'Praticar uma API backend proxima de producao com autenticacao, persistencia, documentacao e disciplina de testes.',
          techDetails: [
            'Fastify estrutura a camada de API com plugins, rotas e preocupacoes de autenticacao.',
            'Prisma e PostgreSQL oferecem persistencia tipada para dados relacionais.',
            'Vitest e Supertest cobrem fluxos unitarios e E2E para iterar com mais seguranca.',
          ],
          highlights: ['JWT e cookies', 'Documentacao Swagger', 'Setup de testes unitarios e E2E'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'Laravel Perfil Links',
          href: 'https://github.com/FelipeSakai/laravel-perfil-links',
          createdAt: '2024',
          category: 'App Laravel',
          status: 'Produto completo',
          stage: 'Perfil de links',
          summary: 'Aplicacao Laravel para perfil pessoal de links, com foco em gestao simples de conteudo e pagina publica limpa.',
          stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind'],
          objective: 'Construir um produto pratico de links de perfil com gestao backend e uma experiencia publica bem acabada.',
          techDetails: [
            'Laravel organiza rotas, controllers, views e persistencia em uma estrutura full-stack convencional.',
            'MySQL armazena perfil e links enquanto a interface permanece leve e facil de manter.',
            'Tailwind sustenta uma pagina responsiva limpa sem adicionar peso visual desnecessario.',
          ],
          highlights: ['Pagina de links de perfil', 'Fluxo CRUD em Laravel', 'UI publica responsiva'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'devRoast',
          href: 'https://github.com/FelipeSakai/devRoast',
          category: 'Ferramenta dev',
          status: 'Experimento',
          stage: 'UI de produto',
          summary: 'Aplicacao Next.js explorando fluxos de review/roast de codigo com tRPC, Drizzle, React Query e tooling de codigo.',
          stack: ['Next.js', 'tRPC', 'Drizzle', 'React Query'],
          objective: 'Explorar uma experiencia de produto para desenvolvedores em torno de analise de codigo, fluxos de review e apresentacao interativa.',
          techDetails: [
            'Next.js estrutura o shell de produto e as rotas da ferramenta.',
            'tRPC e React Query mantem chamadas client/server tipadas e com cache.',
            'Drizzle apoia persistencia estruturada enquanto o tooling de codigo sustenta interacoes estilo editor.',
          ],
          highlights: ['UX para devtools', 'Camada de API tipada', 'Experimentos com interacao de codigo'],
          progress: 58,
          signal: 'amber',
        },
        {
          name: 'fastify-api-base',
          href: 'https://github.com/FelipeSakai/fastify-api-base',
          category: 'Base de API',
          status: 'Base completa',
          stage: 'Modulo notes',
          summary: 'Arquitetura base de API para Node.js, Fastify, Drizzle, PostgreSQL, validacao, lint e estudos backend modulares.',
          stack: ['Fastify', 'Drizzle', 'PostgreSQL', 'Zod'],
          objective: 'Criar uma base backend repetivel para estudar APIs com estrutura modular, validacao, acesso a banco e migrations.',
          techDetails: [
            'Fastify mantem bootstrap e registro de rotas de forma leve.',
            'Drizzle e PostgreSQL criam uma camada relacional tipada com migrations.',
            'Zod valida ambiente e contratos perto das fronteiras da aplicacao.',
          ],
          highlights: ['Dominio modular de notes', 'Validacao de ambiente', 'Migrations de banco'],
          progress: 100,
          signal: 'green',
        },
        {
          name: 'next-airbnb',
          href: 'https://github.com/FelipeSakai/next-airbnb',
          category: 'Clone frontend',
          status: 'Iniciado',
          stage: 'Interface',
          summary: 'Estudo de interface em Next.js com foco em composicao de layout, componentes e UI de produto com Tailwind.',
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
          objective: 'Praticar composicao de UI estilo marketplace, espacamento, responsividade e organizacao de componentes em Next.js.',
          techDetails: [
            'Next.js e React oferecem a estrutura da aplicacao para secoes reutilizaveis.',
            'TypeScript melhora contratos de componentes enquanto Tailwind acelera estilos responsivos.',
            'O foco esta em decisoes de layout de produto mais do que complexidade backend.',
          ],
          highlights: ['Pratica de UI responsiva', 'Composicao de componentes', 'Estudo de layout marketplace'],
          progress: 5,
          signal: 'slate',
        },
        {
          name: 'clean-architecture-ddd',
          href: 'https://github.com/FelipeSakai/clean-architecture-ddd',
          category: 'Lab arquitetura',
          status: 'Lab de estudo',
          stage: 'Dominio',
          summary: 'Repositorio TypeScript para estudar clean architecture, limites DDD, casos de uso, entidades e core testavel.',
          stack: ['TypeScript', 'Vitest', 'DDD'],
          objective: 'Estudar clean architecture e DDD por meio de regras de dominio isoladas, casos de uso e core testavel.',
          techDetails: [
            'TypeScript modela entidades, value objects, repositories e fronteiras de casos de uso.',
            'Vitest mantem o comportamento de dominio verificavel sem depender de framework.',
            'O foco e clareza arquitetural, nao complexidade visual ou infraestrutura pesada.',
          ],
          highlights: ['Fronteiras de use case', 'Codigo domain-first', 'Testes independentes de framework'],
          progress: 42,
          signal: 'slate',
        },
      ],
      moreWork: 'Mais trabalhos',
      workItems: [
        'Ferramentas administrativas para operacoes internas e permissoes.',
        'Experimentos de dashboard com interfaces orientadas por analytics.',
        'Sistemas front-end reutilizaveis para entregar produtos com velocidade.',
      ],
      focus: 'Foco',
      focusItems: ['Estrutura front-end com hierarquia de produto.', 'Padroes de interacao para dashboards e discovery UX.'],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Mapa de stack para web e backend',
      description: 'Um mapa visual das linguagens, frameworks, bancos e ferramentas presentes nos meus projetos publicos do GitHub.',
      categories: [
        ['Frontend', 'React, Next.js, TypeScript e sistemas de UI'],
        ['Backend', 'Node.js, PostgreSQL, autenticacao e APIs'],
        ['Infra', 'Docker, deploys e gerenciamento de ambiente'],
        ['Qualidade', 'Codigo limpo e estrutura preparada para refatoracao'],
      ],
    },
    experience: {
      eyebrow: 'Experiencia',
      title: 'Uma trajetoria concisa em produto',
      description: 'Marcos selecionados que refletem como penso software: arquitetura primeiro, clareza de UI depois, entrega sempre.',
      items: [
        ['2024', 'Foco no CineSaaS e em interfaces com qualidade de produto usando arquitetura front-end escalavel.'],
        ['2023', 'Entrega de sistemas para permissoes, dashboards e ferramentas para desenvolvedores.'],
        ['2022', 'Atuacao em features full-stack, integracoes e refinamento de UI.'],
      ],
    },
    activity: {
      eyebrow: 'Atividade',
      title: 'Progresso recente e ritmo de entrega',
      description: 'Uma visao rapida do que evoluiu nos ultimos dias, com foco em saude de codigo e melhorias entregues.',
      items: ['Enviei 3 commits para o CineSaaS', 'Implementei rotacao de refresh token JWT', 'Otimizei queries de banco de dados', 'Corrigi bugs menores e melhorei performance'],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos construir algo bem acabado',
      description: 'Se o objetivo e uma presenca forte de produto, o caminho mais rapido e uma conversa simples e um briefing claro.',
      contacts: [
        ['Email', 'felipe@example.com'],
        ['GitHub', 'github.com/FelipeSakai'],
        ['LinkedIn', 'linkedin.com/in/felipesakai'],
      ],
    },
  },
};
