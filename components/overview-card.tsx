"use client";

import { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { Card } from '@/components/ui/card';
import { SparklineIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';
import type { GithubActivityTrendItem, GithubDashboardData, GithubRepoActivityItem } from '@/lib/github-dashboard';

type Props = {
  data: PortfolioData;
  githubData?: GithubDashboardData | null;
};

type TooltipProps = {
  active?: boolean;
  label?: string;
  payload?: Array<{ value?: number; payload?: { name?: string } }>;
};

const strokes = ['#8a4dff', '#5f7cff', '#3ddc84', '#ff9d4d'];
const fallbackTrend: GithubActivityTrendItem[] = [
  { label: 'D-13', commits: 2 },
  { label: 'D-12', commits: 4 },
  { label: 'D-11', commits: 1 },
  { label: 'D-10', commits: 5 },
  { label: 'D-9', commits: 3 },
  { label: 'D-8', commits: 0 },
  { label: 'D-7', commits: 7 },
  { label: 'D-6', commits: 4 },
  { label: 'D-5', commits: 6 },
  { label: 'D-4', commits: 5 },
  { label: 'D-3', commits: 8 },
  { label: 'D-2', commits: 7 },
  { label: 'D-1', commits: 6 },
  { label: 'Now', commits: 6 },
];
const fallbackRepos: GithubRepoActivityItem[] = [
  { name: 'cine-sass', commits: 32 },
  { name: 'portifolio', commits: 14 },
  { name: 'desculp.ai', commits: 11 },
  { name: 'clean-architecture-ddd', commits: 7 },
];

export function OverviewCard({ data, githubData }: Props) {
  const [mounted, setMounted] = useState(false);
  const hasLiveData = Boolean(githubData);
  const metrics = [
    { label: data.overview[0].label, value: githubData?.publicRepos ?? Number(data.overview[0].value), delta: data.overview[0].delta },
    { label: data.overview[1].label, value: githubData?.commitsThisMonth ?? Number(data.overview[1].value), delta: data.overview[1].delta },
    { label: data.overview[2].label, value: githubData?.pushEventsThisMonth ?? Number(data.overview[2].value), delta: data.overview[2].delta },
    { label: data.overview[3].label, value: githubData?.activeRepos ?? Number(data.overview[3].value), delta: data.overview[3].delta },
  ];
  const activityTrend = githubData?.activityTrend?.length ? githubData.activityTrend : fallbackTrend;
  const repoActivity = githubData?.repoActivity?.length ? githubData.repoActivity : fallbackRepos;
  const peak = Math.max(...activityTrend.map((item) => item.commits), 1);
  const maxRepoCommits = Math.max(...repoActivity.map((item) => item.commits), 1);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card id="experience" className="border-white/[0.04] bg-[rgba(10,7,20,0.58)] p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="section-title text-[0.68rem]">{data.ui.githubOverview}</p>
          <p className="mt-1 text-xs text-white/38">{data.ui.activityTrend}</p>
        </div>
        <span className="rounded-full border border-white/[0.06] bg-white/[0.035] px-2.5 py-1 text-xs text-white/48">
          {hasLiveData ? data.ui.liveApi : data.ui.snapshot}
        </span>
      </div>

      <div className="mt-4 rounded-[24px] border border-white/[0.05] bg-white/[0.035] p-3.5">
        <div className="grid grid-cols-2 gap-2">
          {metrics.map((item, index) => (
            <div key={item.label} className="min-w-0 rounded-2xl bg-black/12 px-3 py-3">
              <div className="flex items-center justify-between gap-1">
                <p className="min-h-7 text-[0.62rem] font-semibold uppercase leading-3.5 tracking-[0.14em] text-white/42">{item.label}</p>
                <SparklineIcon className="h-3.5 w-3.5 shrink-0" style={{ color: strokes[index] }} />
              </div>
              <p className="mt-2 text-[1.35rem] font-semibold leading-none tracking-[-0.06em] text-white">{item.value}</p>
              <p className="mt-1 truncate text-[0.68rem] text-white/45">{item.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 h-[138px] rounded-[20px] border border-white/[0.05] bg-black/12 px-1 pt-3">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityTrend} margin={{ top: 8, right: 10, left: 10, bottom: 4 }}>
                <defs>
                  <linearGradient id="commitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8a4dff" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#8a4dff" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                  tick={{ fill: 'var(--muted)', fontSize: 10 }}
                />
                <Tooltip content={<ChartTooltip suffix={data.ui.commitsLabel} />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                <Area
                  type="monotone"
                  dataKey="commits"
                  stroke="#8a4dff"
                  strokeWidth={2.4}
                  fill="url(#commitGradient)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#f4efff', stroke: '#8a4dff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <ChartSkeleton />
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-white/44">
          <span>{data.ui.activityTrend}</span>
          <span>{peak} peak</span>
        </div>
      </div>

      <div className="mt-3 rounded-[24px] border border-white/[0.05] bg-white/[0.03] p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-white/42">{data.ui.repoBreakdown}</p>
          <span className="text-xs text-white/38">30d</span>
        </div>

        <div className="mt-3 space-y-2.5">
          {repoActivity.slice(0, 3).map((repo, index) => (
            <div key={repo.name}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                <span className="min-w-0 truncate text-white/58">{repo.name}</span>
                <span className="shrink-0 font-medium text-white/74" style={{ color: strokes[index % strokes.length] }}>
                  {repo.commits}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.max(8, (repo.commits / maxRepoCommits) * 100)}%`, background: strokes[index % strokes.length] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-white/35">
        {hasLiveData ? data.ui.sourceLive : data.ui.sourceSnapshot} for @{data.githubUsername}.
      </p>
    </Card>
  );
}

function ChartSkeleton() {
  return (
    <div className="flex h-full items-end gap-1.5 px-3 pb-4">
      {[34, 56, 42, 68, 48, 76, 62, 88, 58, 72, 64].map((height, index) => (
        <span key={`${height}-${index}`} className="flex-1 rounded-t-full bg-white/[0.06]" style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}

function ChartTooltip({ active, payload, label, suffix }: TooltipProps & { suffix: string }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0d071a]/95 px-3 py-2 text-xs shadow-[0_18px_45px_rgba(0,0,0,0.32)] backdrop-blur-xl">
      <p className="text-white/52">{label}</p>
      <p className="mt-1 font-semibold text-white">{payload[0].value ?? 0} {suffix}</p>
    </div>
  );
}
