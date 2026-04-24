"use client";

import { Card } from '@/components/ui/card';
import { ActivityIcon, CodeIcon, BriefcaseIcon, UsersIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';
import type { GithubDashboardData } from '@/lib/github-dashboard';

type Props = {
  data: PortfolioData;
  githubData?: GithubDashboardData | null;
};

const icons = [ActivityIcon, CodeIcon, BriefcaseIcon, UsersIcon];
const tones: Record<string, string> = {
  violet: 'bg-[rgba(138,77,255,0.14)] text-[var(--accent)]',
  blue: 'bg-[rgba(95,124,255,0.14)] text-[var(--accent-2)]',
  slate: 'bg-white/8 text-white/68',
  green: 'bg-[rgba(61,220,132,0.12)] text-[var(--success)]',
};

export function ActivityCard({ data, githubData }: Props) {
  const items =
    githubData?.recentActivity?.length
      ? githubData.recentActivity
      : data.activity.map((item) => ({ title: item.title, subtitle: item.time, tone: item.tone }));

  return (
    <Card className="border-white/[0.04] p-4 bg-[rgba(10,7,20,0.58)]" id="activity">
      <p className="section-title text-[0.68rem]">Recent Activity</p>
      <div className="mt-3 space-y-3">
        {items.map((item, index) => {
          const Icon = icons[index] ?? ActivityIcon;
          return (
            <div key={`${item.title}-${index}`} className="flex items-start gap-4 rounded-[22px] border border-white/[0.05] bg-white/3 p-3.5 transition duration-300 hover:border-white/[0.08] hover:bg-white/5">
              <div className={`mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl ${tones[item.tone] ?? tones.slate}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium leading-6 text-white">{item.title}</p>
                <p className="mt-1 text-sm text-white/48">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
