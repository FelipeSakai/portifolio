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
    <Card className="border-white/[0.04] bg-[rgba(10,7,20,0.62)] p-3">
      <div className="overflow-hidden rounded-[24px] border border-white/[0.05] bg-white/[0.035]">
        <div className="border-b border-white/[0.06] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="section-title text-[0.68rem]">{data.ui.currentStatus}</p>
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(61,220,132,0.18)] bg-[rgba(61,220,132,0.12)] px-3 py-1 text-sm text-white/88">
              <span className="h-2 w-2 rounded-full bg-[var(--success)] shadow-[0_0_14px_rgba(61,220,132,0.55)]" />
              {data.status}
            </span>
          </div>
          <p className="mt-4 text-[1.22rem] font-semibold leading-7 tracking-[-0.045em] text-white">{data.statusCopy}</p>
        </div>

        <div className="p-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-white/58">
              <ClockIcon className="h-4 w-4" />
              <span>{data.ui.localTime}</span>
            </div>
            <div className="mt-3 whitespace-nowrap text-[1.65rem] font-semibold leading-none tracking-[-0.06em] text-white">{time || '09:42 AM'}</div>
          </div>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-black/12 px-3 py-2 text-xs text-white/64">
            <GlobeIcon className="h-4 w-4 text-[var(--accent-2)]" />
            <span>{data.location}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
