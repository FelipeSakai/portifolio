"use client";

import { Card } from '@/components/ui/card';
import { SparklineIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';
import type { GithubDashboardData } from '@/lib/github-dashboard';

type Props = {
  data: PortfolioData;
  githubData?: GithubDashboardData | null;
};

export function OverviewCard({ data, githubData }: Props) {
  const metrics = [
    { label: 'Public repos', value: githubData?.publicRepos ?? Number(data.overview[0].value), delta: 'GitHub' },
    { label: 'Commits this month', value: githubData?.commitsThisMonth ?? Number(data.overview[1].value), delta: '30 days' },
    { label: 'Push events', value: githubData?.pushEventsThisMonth ?? Number(data.overview[2].value), delta: '30 days' },
    { label: 'Active repos', value: githubData?.activeRepos ?? Number(data.overview[3].value), delta: 'Updated' },
  ];

  const strokes = ['#8a4dff', '#5f7cff', '#3ddc84', '#ff9d4d'];

  return (
    <Card id="experience" className="border-white/[0.04] p-4 bg-[rgba(10,7,20,0.58)]">
      <div className="flex items-center justify-between gap-4">
        <p className="section-title text-[0.68rem]">GitHub Overview</p>
        <span className="text-sm text-white/45">Public data</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {metrics.map((item, index) => (
          <div key={item.label} className="glass-card rounded-[22px] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/42">{item.label}</p>
                <p className="mt-2 text-[1.55rem] font-semibold tracking-[-0.06em] text-white">{item.value}</p>
                <p className="mt-1 text-sm text-white/56">{item.delta}</p>
              </div>
              <SparklineIcon style={{ color: strokes[index] }} />
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/7">
              <div
                className="h-full rounded-full"
                style={{ width: `${60 + index * 10}%`, background: strokes[index] }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs tracking-[0.16em] text-white/35">Source: GitHub public commits and repo activity for @{data.githubUsername}</p>
    </Card>
  );
}
