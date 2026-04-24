"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Sidebar } from '@/components/sidebar';
import { StatusCard } from '@/components/status-card';
import { OverviewCard } from '@/components/overview-card';
import { ActivityCard } from '@/components/activity-card';
import { type Locale, type PortfolioData, type ThemeMode } from '@/data/portfolio';
import type { GithubActivityItem, GithubDashboardData, GithubTone } from '@/lib/github-dashboard';

type GithubCommitEntry = GithubActivityItem & { date: string; repo: string };
type Project = PortfolioData['pages']['projects']['portfolio'][number];

const selectedProjectNames = ['CineSaaS', 'desculp.ai', 'gympass-node', 'Laravel Perfil Links'];
const projectSignalBars: Record<Project['signal'], string> = {
  violet: '#8a4dff',
  green: '#1f9d62',
  blue: '#5f7cff',
  amber: '#d97706',
  slate: 'rgba(115,103,137,0.72)',
};

type Props = {
  data: PortfolioData;
  children: React.ReactNode;
  locale?: Locale;
  theme?: ThemeMode;
  onLocaleChange?: (locale: Locale) => void;
  onThemeChange?: (theme: ThemeMode) => void;
};

export function PortfolioShell({ data, children, locale = 'en', theme = 'dark', onLocaleChange, onThemeChange }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [githubData, setGithubData] = useState<GithubDashboardData | null>(null);
  const isProjectsPage = pathname === '/projects';

  useEffect(() => {
    let cancelled = false;

    async function loadGithub() {
      try {
        const username = data.githubUsername;
        const eventPages = [1, 2, 3];
        const [profileRes, reposRes, ...eventResponses] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
          ...eventPages.map((page) => fetch(`https://api.github.com/users/${username}/events/public?per_page=100&page=${page}`)),
        ]);

        if (!profileRes.ok || !reposRes.ok) return;

        const [profile, repos, eventPagesData] = await Promise.all([
          profileRes.json() as Promise<{ public_repos: number }>,
          reposRes.json() as Promise<Array<{ name: string; full_name: string; updated_at: string }>>,
          Promise.all(
            eventResponses.map(async (response) => {
              if (!response.ok) return [] as GithubEvent[];
              return response.json() as Promise<GithubEvent[]>;
            }),
          ),
        ]);

        const monthAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
        const monthAgoIso = new Date(monthAgo).toISOString();
        const events = eventPagesData.flat();
        const pushEvents = events.filter((event) => event.type === 'PushEvent');
        const activeRepoList = repos.filter((repo) => Date.parse(repo.updated_at) >= monthAgo);
        const reposForCommits = activeRepoList.slice(0, 12);
        const pushEventsThisMonth = pushEvents.filter((event) => Date.parse(event.created_at) >= monthAgo).length;
        const activeRepos = activeRepoList.length;

        const commitResponses = await Promise.all(
          reposForCommits.map(async (repo, index) => {
            const response = await fetch(
              `https://api.github.com/repos/${repo.full_name}/commits?author=${username}&since=${monthAgoIso}&per_page=100`,
            );

            if (!response.ok) return [] as GithubCommitEntry[];

            const commits = (await response.json()) as Array<{
              sha: string;
              commit: { message: string; author?: { date?: string } };
            }>;

            const tone = (['violet', 'blue', 'slate', 'green'][index % 4] ?? 'slate') as GithubTone;

            return commits.map((commit) => ({
              title: firstLine(commit.commit.message) || `Commit in ${repo.name}`,
              subtitle: `${repo.name} • ${formatRelativeTime(commit.commit.author?.date || repo.updated_at, locale)}`,
              tone,
              date: commit.commit.author?.date || repo.updated_at,
              repo: repo.name,
            } satisfies GithubCommitEntry));
          }),
        );

        const allCommits = commitResponses
          .flat()
          .sort((left, right) => Date.parse(right.date) - Date.parse(left.date));

        const recentActivity = allCommits.slice(0, 4).map(({ title, subtitle, tone }) => ({ title, subtitle, tone }));
        const commitsThisMonth = allCommits.length;
        const activityTrend = buildActivityTrend(allCommits, locale);
        const repoActivity = buildRepoActivity(allCommits, activeRepoList.map((repo) => repo.name));

        if (!cancelled) {
          setGithubData({
            publicRepos: profile.public_repos,
            commitsThisMonth,
            pushEventsThisMonth,
            activeRepos,
            recentActivity,
            activityTrend,
            repoActivity,
          });
        }
      } catch {
        // Keep fallback content when GitHub public API is unavailable.
      }
    }

    loadGithub();

    return () => {
      cancelled = true;
    };
  }, [data.githubUsername, locale]);

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 py-4 sm:px-6 lg:px-8 xl:pl-[296px]">
      <Sidebar
        data={data}
        locale={locale}
        theme={theme}
        onLocaleChange={onLocaleChange}
        onThemeChange={onThemeChange}
        className="fixed inset-y-4 left-4 z-40 hidden w-[256px] xl:flex"
      />

      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Sidebar
          data={data}
          locale={locale}
          theme={theme}
          onLocaleChange={onLocaleChange}
          onThemeChange={onThemeChange}
          className="h-full w-[min(88vw,344px)]"
          onNavigate={() => setMobileOpen(false)}
        />
      </MobileSidebar>

      <div className="mx-auto max-w-[1500px]">
        <div className="mb-4 flex items-center justify-between xl:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(138,77,255,0.95),rgba(95,124,255,0.72))] text-lg font-semibold text-white shadow-[0_12px_40px_rgba(138,77,255,0.3)]">
              FS
            </div>
            <div>
              <p className="text-sm font-medium tracking-[0.22em] text-white/65">{data.role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/8"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <section className="relative overflow-hidden rounded-[36px] border border-white/[0.05] bg-[linear-gradient(180deg,rgba(12,8,24,0.96),rgba(6,4,13,0.98))] px-4 py-4 sm:px-5 sm:py-5 xl:px-6 xl:py-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_36%_22%,rgba(138,77,255,0.28),transparent_34%),radial-gradient(circle_at_82%_14%,rgba(95,124,255,0.14),transparent_24%),radial-gradient(circle_at_66%_74%,rgba(138,77,255,0.18),transparent_26%)]" />

          <div className="relative z-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_304px]">
            <div className="min-w-0 space-y-6">{children}</div>

            <aside className="space-y-4 xl:sticky xl:top-4 xl:self-start">
              {isProjectsPage ? (
                <ProjectsRightPanel data={data} locale={locale} />
              ) : (
                <>
                  <StatusCard data={data} />
                  <OverviewCard data={data} githubData={githubData} />
                  <ActivityCard data={data} githubData={githubData} />
                </>
              )}
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

function ProjectsRightPanel({ data, locale }: { data: PortfolioData; locale: Locale }) {
  const projects = data.pages.projects.portfolio.filter((project) => selectedProjectNames.includes(project.name));
  const completed = projects.filter((project) => project.progress >= 100).length;
  const inProgress = projects.length - completed;
  const current = projects.find((project) => project.name === 'CineSaaS') ?? projects[0];
  const stackStats = buildProjectStackStats(projects);
  const isPt = locale === 'pt';
  const labels = {
    overview: 'PROJECT OVERVIEW',
    total: isPt ? 'Projetos' : 'Total Projects',
    completed: isPt ? 'Concluidos' : 'Completed',
    progress: isPt ? 'Em progresso' : 'In Progress',
    stack: 'TECH STACK OVERVIEW',
    building: isPt ? 'CONSTRUINDO AGORA' : 'CURRENTLY BUILDING',
  };

  return (
    <div className="projects-right-panel space-y-4">
      <div className="rounded-[24px] border border-white/[0.055] bg-white/[0.03] p-4">
        <p className="section-title text-[0.64rem]">{labels.overview}</p>
        <div className="mt-5 grid grid-cols-3 gap-0 divide-x divide-white/[0.08]">
          <ProjectSideStat value={String(projects.length)} label={labels.total} tone="violet" />
          <ProjectSideStat value={String(completed)} label={labels.completed} tone="green" />
          <ProjectSideStat value={String(inProgress)} label={labels.progress} tone="amber" />
        </div>
      </div>

      <div className="rounded-[24px] border border-white/[0.055] bg-white/[0.03] p-4">
        <p className="section-title text-[0.64rem]">{labels.stack}</p>
        <div className="mt-5 space-y-4">
          {stackStats.map((item) => (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between gap-3 text-xs text-white/58">
                <span>{item.name}</span>
                <span>{item.percent}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full rounded-full" style={{ width: `${item.percent}%`, background: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {current ? (
        <div className="rounded-[24px] border border-white/[0.055] bg-white/[0.03] p-4">
          <p className="section-title text-[0.64rem] text-[#facc15]">{labels.building}</p>
          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(138,77,255,0.2)] text-[var(--accent)]">
              {'</>'}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{current.name}</p>
              <p className="mt-1 text-xs text-white/48">{labels.progress}</p>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full rounded-full" style={{ width: `${current.progress}%`, background: projectSignalBars[current.signal] }} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ProjectSideStat({ value, label, tone }: { value: string; label: string; tone: Project['signal'] }) {
  return (
    <div className="px-3 first:pl-0 last:pr-0">
      <span className="mb-3 block h-2 w-2 rounded-full" style={{ background: projectSignalBars[tone] }} />
      <p className="text-[1.35rem] font-semibold tracking-[-0.055em] text-white">{value}</p>
      <p className="mt-1 text-xs leading-4 text-white/52">{label}</p>
    </div>
  );
}

function buildProjectStackStats(projects: Project[]) {
  const has = (projectName: string) => projects.some((project) => project.name === projectName);

  return [
    { name: 'Node.js', color: '#3ddc84', percent: [has('CineSaaS'), has('desculp.ai'), has('gympass-node')].filter(Boolean).length * 25 },
    { name: 'TypeScript', color: '#8a4dff', percent: [has('CineSaaS'), has('desculp.ai'), has('gympass-node')].filter(Boolean).length * 25 },
    { name: 'PostgreSQL', color: '#6478ff', percent: [has('CineSaaS'), has('gympass-node')].filter(Boolean).length * 25 },
    { name: 'Next.js / NestJS', color: '#60a5fa', percent: has('desculp.ai') ? 25 : 0 },
    { name: 'Laravel / PHP', color: '#f97316', percent: has('Laravel Perfil Links') ? 25 : 0 },
  ];
}

function formatRelativeTime(dateString: string, locale: Locale) {
  const diff = Date.now() - Date.parse(dateString);
  const minutes = Math.max(1, Math.floor(diff / (1000 * 60)));

  if (minutes < 60) return locale === 'pt' ? `${minutes} min atras` : `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return locale === 'pt' ? `${hours} hora${hours > 1 ? 's' : ''} atras` : `${hours} hour${hours > 1 ? 's' : ''} ago`;
  }

  const days = Math.floor(hours / 24);
  return locale === 'pt' ? `${days} dia${days > 1 ? 's' : ''} atras` : `${days} day${days > 1 ? 's' : ''} ago`;
}

function firstLine(message: string) {
  return message.split('\n')[0]?.trim() || '';
}

function buildActivityTrend(commits: GithubCommitEntry[], locale: Locale) {
  const formatter = new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: 'short',
  });
  const today = new Date();

  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (13 - index));
    const key = date.toISOString().slice(0, 10);

    return {
      label: formatter.format(date).replace('.', ''),
      commits: commits.filter((commit) => commit.date.slice(0, 10) === key).length,
    };
  });
}

function buildRepoActivity(commits: GithubCommitEntry[], fallbackRepos: string[]) {
  const repoCounts = new Map<string, number>();

  commits.forEach((commit) => {
    repoCounts.set(commit.repo, (repoCounts.get(commit.repo) ?? 0) + 1);
  });

  const countedRepos = Array.from(repoCounts.entries())
    .map(([name, commitCount]) => ({ name, commits: commitCount }))
    .sort((left, right) => right.commits - left.commits)
    .slice(0, 4);

  if (countedRepos.length) return countedRepos;

  return fallbackRepos.slice(0, 4).map((name) => ({ name, commits: 0 }));
}

type GithubEvent = {
  type: string;
  created_at: string;
  repo?: { name: string };
  payload?: { commits?: Array<{ message?: string }> };
};

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

function MobileSidebar({ open, onClose, children }: MobileSidebarProps) {
  if (!open) return null;

  return (
    <div className="mobile-sidebar-overlay fixed inset-0 z-50 bg-black/60 backdrop-blur-sm xl:hidden">
      <button type="button" aria-label="Close navigation" className="absolute inset-0 cursor-default" onClick={onClose} />
      <div className="relative flex h-full items-start p-4">
        {children}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white transition hover:bg-white/12"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
