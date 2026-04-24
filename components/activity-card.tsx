"use client";

import { Card } from '@/components/ui/card';
import { ActivityIcon, ClockIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';
import type { GithubDashboardData } from '@/lib/github-dashboard';

type Props = {
  data: PortfolioData;
  githubData?: GithubDashboardData | null;
};

const tones: Record<string, string> = {
  violet: 'border-[rgba(138,77,255,0.18)] bg-[rgba(138,77,255,0.14)] text-[#b99bff]',
  blue: 'border-[rgba(95,124,255,0.18)] bg-[rgba(95,124,255,0.14)] text-[#aebcff]',
  slate: 'border-white/[0.08] bg-white/[0.055] text-white/68',
  green: 'border-[rgba(61,220,132,0.16)] bg-[rgba(61,220,132,0.12)] text-[var(--success)]',
};

export function ActivityCard({ data, githubData }: Props) {
  const items =
    githubData?.recentActivity?.length
      ? githubData.recentActivity
      : data.activity.map((item) => ({ title: item.title, subtitle: `${inferFallbackRepo(item.title)} • ${item.time}`, tone: item.tone }));

  return (
    <Card className="border-white/[0.04] p-4 bg-[rgba(10,7,20,0.58)]" id="activity">
      <p className="section-title text-[0.68rem]">{data.ui.recentActivity}</p>
      <div className="mt-3 space-y-3">
        {items.map((item, index) => {
          const { repo, time } = splitActivitySubtitle(item.subtitle);

          return (
            <div key={`${item.title}-${index}`} className="group flex items-start gap-3 rounded-[22px] border border-white/[0.05] bg-white/[0.025] p-3.5 transition duration-300 hover:border-white/[0.08] hover:bg-white/[0.045]">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${tones[item.tone] ?? tones.slate}`}>
                <ActivityIcon className="h-4 w-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <span className="min-w-0 truncate rounded-full border border-white/[0.06] bg-black/16 px-2.5 py-1 text-[0.7rem] font-medium text-white/62">
                    {repo}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[0.7rem] text-white/42">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {time}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 break-words text-sm font-medium leading-5 text-white/88">{formatActivityTitle(item.title)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function splitActivitySubtitle(subtitle: string) {
  if (!subtitle.includes(' • ')) {
    return {
      repo: 'GitHub',
      time: subtitle,
    };
  }

  const [repo, time] = subtitle.split(' • ');

  return {
    repo: repo?.trim() || 'GitHub',
    time: time?.trim() || subtitle,
  };
}

function formatActivityTitle(title: string) {
  return title.replace(/^(feat|fix|chore|docs|style|refactor|test|perf|build|ci)(\(.+\))?:\s*/i, '');
}

function inferFallbackRepo(title: string) {
  if (/cine/i.test(title) || /jwt|database|performance/i.test(title)) return 'cine-sass';
  return 'portfolio';
}
