"use client";

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Sidebar } from '@/components/sidebar';
import { StatusCard } from '@/components/status-card';
import { OverviewCard } from '@/components/overview-card';
import { ActivityCard } from '@/components/activity-card';
import { type PortfolioData } from '@/data/portfolio';
import type { GithubActivityItem, GithubDashboardData, GithubTone } from '@/lib/github-dashboard';

type GithubCommitEntry = GithubActivityItem & { date: string };

type Props = {
  data: PortfolioData;
  children: React.ReactNode;
};

export function PortfolioShell({ data, children }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [githubData, setGithubData] = useState<GithubDashboardData | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadGithub() {
      try {
        const username = data.githubUsername;
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=50`),
        ]);

        if (!profileRes.ok || !reposRes.ok || !eventsRes.ok) return;

        const [profile, repos, events] = await Promise.all([
          profileRes.json() as Promise<{ public_repos: number }>,
          reposRes.json() as Promise<Array<{ name: string; full_name: string; updated_at: string }>>,
          eventsRes.json() as Promise<
            Array<{
              type: string;
              created_at: string;
              repo?: { name: string };
              payload?: { commits?: Array<{ message?: string }> };
            }>
          >,
        ]);

        const monthAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
        const monthAgoIso = new Date(monthAgo).toISOString();
        const pushEvents = events.filter((event) => event.type === 'PushEvent');
        const activeRepoList = repos.filter((repo) => Date.parse(repo.updated_at) >= monthAgo).slice(0, 8);
        const pushEventsThisMonth = pushEvents.filter((event) => Date.parse(event.created_at) >= monthAgo).length;
        const activeRepos = activeRepoList.length;

        const commitResponses = await Promise.all(
          activeRepoList.map(async (repo, index) => {
            const response = await fetch(
              `https://api.github.com/repos/${repo.full_name}/commits?author=${username}&since=${monthAgoIso}&per_page=20`,
            );

            if (!response.ok) return [] as GithubCommitEntry[];

            const commits = (await response.json()) as Array<{
              sha: string;
              commit: { message: string; author?: { date?: string } };
            }>;

            const tone = (['violet', 'blue', 'slate', 'green'][index % 4] ?? 'slate') as GithubTone;

            return commits.map((commit) => ({
              title: firstLine(commit.commit.message) || `Commit in ${repo.name}`,
              subtitle: `${repo.name} • ${formatRelativeTime(commit.commit.author?.date || repo.updated_at)}`,
              tone,
              date: commit.commit.author?.date || repo.updated_at,
            } satisfies GithubCommitEntry));
          }),
        );

        const allCommits = commitResponses
          .flat()
          .sort((left, right) => Date.parse(right.date) - Date.parse(left.date));

        const recentActivity = allCommits.slice(0, 4).map(({ title, subtitle, tone }) => ({ title, subtitle, tone }));
        const commitsThisMonth = allCommits.length;

        if (!cancelled) {
          setGithubData({
            publicRepos: profile.public_repos,
            commitsThisMonth,
            pushEventsThisMonth,
            activeRepos,
            recentActivity,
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
  }, [data.githubUsername]);

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 py-4 sm:px-6 lg:px-8 xl:pl-[280px]">
      <Sidebar
        data={data}
        className="fixed inset-y-4 left-4 z-40 hidden w-[240px] xl:flex"
      />

      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Sidebar
          data={data}
          className="h-full w-[min(86vw,320px)]"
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
              <p className="text-sm font-medium tracking-[0.22em] text-white/65">DEVELOPER</p>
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
              <StatusCard data={data} />
              <OverviewCard data={data} githubData={githubData} />
              <ActivityCard data={data} githubData={githubData} />
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

function formatRelativeTime(dateString: string) {
  const diff = Date.now() - Date.parse(dateString);
  const minutes = Math.max(1, Math.floor(diff / (1000 * 60)));

  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

function firstLine(message: string) {
  return message.split('\n')[0]?.trim() || '';
}

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

function MobileSidebar({ open, onClose, children }: MobileSidebarProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm xl:hidden">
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
