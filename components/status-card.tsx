"use client";

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { ClockIcon, GlobeIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function StatusCard({ data }: Props) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'America/Sao_Paulo',
        }).format(new Date()),
      );
    };

    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <Card className="border-white/[0.04] p-4 bg-[rgba(10,7,20,0.62)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-title text-[0.68rem]">Current Status</p>
          <p className="mt-3 text-[1.35rem] font-semibold tracking-[-0.04em] text-white">{data.statusCopy}</p>
        </div>
        <span className="rounded-full border border-[rgba(61,220,132,0.18)] bg-[rgba(61,220,132,0.12)] px-3 py-1 text-sm text-white/90 shadow-[0_0_0_6px_rgba(61,220,132,0.06)]">
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--success)]" />
          {data.status}
        </span>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="rounded-[24px] border border-white/[0.05] bg-white/3 p-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm text-white/58">
            <ClockIcon className="h-4 w-4" />
            <span>Local time</span>
          </div>
          <div className="mt-3 text-[1.6rem] font-semibold tracking-[-0.06em] text-white">{time || '09:42 AM'}</div>
          <div className="mt-3 flex items-center gap-2 text-sm text-white/72">
            <GlobeIcon className="h-4 w-4 text-[var(--accent-2)]" />
            <span>{data.location}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
