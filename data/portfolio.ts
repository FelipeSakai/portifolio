export const portfolioData = {
  brand: 'FS',
  role: 'DEVELOPER',
  name: 'Felipe Sakai',
  githubUsername: 'FelipeSakai',
  headline: "Hi, I'm Felipe Sakai",
  subtitle: 'Full Stack Developer',
  description: 'I build scalable, secure and reliable applications with clean code and great user experience.',
  welcome: 'Welcome to my portfolio',
  location: 'Sao Paulo, Brazil',
  status: 'Available',
  statusCopy: 'Building the future one line of code at a time.',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Experience', href: '/experience' },
    { label: 'Activity', href: '/activity' },
    { label: 'Contact', href: '/contact' },
  ],
  techStack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'Docker'],
  project: {
    name: 'CineSaaS',
    label: 'In Progress',
    description:
      'Multi-tenant SaaS platform for cinema management with advanced RBAC, movies, sessions, and analytics.',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    progress: 72,
  },
  overview: [
    { label: 'Public repos', value: '6', delta: 'GitHub' },
    { label: 'Commits this month', value: '128', delta: '30 days' },
    { label: 'Push events', value: '18', delta: '30 days' },
    { label: 'Active repos', value: '4', delta: 'Updated' },
  ],
  activity: [
    { title: 'Pushed 3 commits to CineSaaS', time: '2 hours ago', tone: 'violet' },
    { title: 'Implemented JWT refresh rotation', time: '5 hours ago', tone: 'blue' },
    { title: 'Optimized database queries', time: '1 day ago', tone: 'slate' },
    { title: 'Fixed minor bugs and improved performance', time: '2 days ago', tone: 'green' },
  ],
  lastUpdated: 'now',
} as const;

export type PortfolioData = typeof portfolioData;
