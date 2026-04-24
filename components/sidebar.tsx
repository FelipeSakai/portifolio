"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { DownloadIcon, HomeIcon, CodeIcon, BriefcaseIcon, ActivityIcon, MailIcon, UsersIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';

type Props = {
  data: PortfolioData;
  className?: string;
  onNavigate?: () => void;
};

const icons = [HomeIcon, CodeIcon, UsersIcon, BriefcaseIcon, ActivityIcon, MailIcon];

export function Sidebar({ data, className = '', onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <aside
      className={`glass-card-strong flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-[34px] border border-white/[0.04] bg-[rgba(8,4,18,0.96)] px-5 py-6 shadow-[0_30px_90px_rgba(0,0,0,0.38)] backdrop-blur-2xl ${className}`}
    >
      <div>
        <div className="flex items-start gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(138,77,255,0.95),rgba(95,124,255,0.72))] text-[1.3rem] font-semibold tracking-[-0.08em] text-white shadow-[0_12px_40px_rgba(138,77,255,0.35)]">
            FS
          </div>
          <div className="pt-1">
            <p className="text-sm font-medium tracking-[0.25em] text-white/65">{data.role}</p>
          </div>
        </div>

        <nav className="mt-12 space-y-2">
          {data.navItems.map((item, index) => {
            const Icon = icons[index] ?? CodeIcon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 transition duration-300 hover:-translate-y-0.5 ${
                  active
                    ? 'border-[rgba(138,77,255,0.32)] bg-[linear-gradient(135deg,rgba(112,58,229,0.3),rgba(255,255,255,0.04))] text-white shadow-[0_18px_45px_rgba(112,58,229,0.12)]'
                    : 'border-transparent bg-transparent text-white/68 hover:border-white/[0.05] hover:bg-white/4 hover:text-white'
                }`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? 'bg-white/10 text-[var(--accent)]' : 'bg-white/5 text-white/55'}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[0.98rem] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="glass-card rounded-[24px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-white/45">Status</p>
          <div className="mt-3 flex items-center gap-2 text-sm text-white/88">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--success)] shadow-[0_0_0_6px_rgba(61,220,132,0.12)]" />
            <span>Available for work</span>
          </div>
        </div>

        <Button href="/contact" variant="secondary" className="w-full justify-between px-5 py-4" onClick={onNavigate}>
          <span className="flex items-center gap-2">
            <DownloadIcon className="h-4 w-4" />
            Download CV
          </span>
          <ArrowRightThin />
        </Button>

        <p className="text-sm leading-6 text-white/42">&copy; 2024 Felipe Sakai<br />All rights reserved</p>
      </div>
    </aside>
  );
}

function ArrowRightThin() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/60" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h13" />
      <path d="m12 6 6 6-6 6" />
    </svg>
  );
}
