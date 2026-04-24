"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { HomeIcon, CodeIcon, BriefcaseIcon, ActivityIcon, MailIcon, UsersIcon, MoonIcon, SunIcon } from '@/components/icons';
import { type Locale, type PortfolioData, type ThemeMode } from '@/data/portfolio';

type Props = {
  data: PortfolioData;
  locale?: Locale;
  theme?: ThemeMode;
  className?: string;
  onNavigate?: () => void;
  onLocaleChange?: (locale: Locale) => void;
  onThemeChange?: (theme: ThemeMode) => void;
};

const navIcons: Record<string, typeof HomeIcon> = {
  '/': HomeIcon,
  '/projects': CodeIcon,
  '/skills': UsersIcon,
  '/experience': BriefcaseIcon,
  '/activity': ActivityIcon,
  '/contact': MailIcon,
};

export function Sidebar({ data, locale = 'en', theme = 'dark', className = '', onNavigate, onLocaleChange, onThemeChange }: Props) {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  return (
    <aside
      className={`glass-card-strong flex min-h-0 flex-col justify-between overflow-hidden rounded-[34px] border border-white/[0.05] bg-[radial-gradient(circle_at_50%_0%,rgba(138,77,255,0.18),transparent_34%),linear-gradient(180deg,rgba(12,7,24,0.98),rgba(6,3,13,0.96))] px-4 py-4 shadow-[0_30px_90px_rgba(0,0,0,0.38)] backdrop-blur-2xl ${className}`}
    >
      <div className="relative z-10">
        <Link
          href="/"
          onClick={onNavigate}
          className="group block rounded-[28px] border border-white/[0.06] bg-white/[0.035] p-3.5 transition duration-300 hover:border-white/[0.1] hover:bg-white/[0.055]"
          aria-label="Go to home"
        >
          <div className="flex items-center gap-3">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] bg-[linear-gradient(145deg,rgba(138,77,255,0.92),rgba(95,124,255,0.68))] text-[1.08rem] font-semibold tracking-[-0.08em] text-white shadow-[0_14px_34px_rgba(112,58,229,0.26)]">
              <span className="absolute inset-px rounded-[19px] border border-white/15" />
              {data.brand}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[1rem] font-semibold tracking-[-0.035em] text-white">{data.name}</p>
              <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/48">{data.role}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-black/18 px-3 py-2.5 text-xs text-white/58">
            <span className="font-medium uppercase tracking-[0.16em] text-white/42">{data.ui.status}</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-white/78">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)] shadow-[0_0_14px_rgba(61,220,132,0.7)]" />
              {data.status}
            </span>
          </div>
        </Link>

        <div className="mt-6 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/34">{data.ui.navigation}</div>

        <nav className="mt-3 space-y-1" aria-label="Primary navigation">
          {data.navItems.map((item) => {
            const Icon = navIcons[item.href] ?? CodeIcon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`group relative flex items-center gap-3 rounded-[18px] px-3 py-2 transition duration-300 ${
                  active
                    ? 'bg-white/[0.075] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_36px_rgba(0,0,0,0.16)]'
                    : 'text-white/56 hover:bg-white/[0.04] hover:text-white/88'
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full transition ${
                    active ? 'bg-[var(--accent)] opacity-100' : 'bg-white/0 opacity-0 group-hover:bg-white/20 group-hover:opacity-100'
                  }`}
                />
                <span className={`sidebar-nav-icon flex h-8 w-8 items-center justify-center rounded-2xl transition ${active ? 'bg-[rgba(138,77,255,0.16)] text-[#b99bff]' : 'bg-white/[0.045] text-white/42 group-hover:text-white/70'}`}>
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2.05} />
                </span>
                <span className="text-[0.94rem] font-medium tracking-[-0.015em]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="relative z-10 space-y-3">
        <div className="rounded-[24px] border border-white/[0.06] bg-white/[0.035] p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/34">{data.ui.preferences}</p>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onLocaleChange?.(locale === 'en' ? 'pt' : 'en')}
              className="flex w-full items-center justify-between rounded-2xl border border-white/[0.06] bg-black/12 px-3 py-2 text-left text-xs text-white/70 transition hover:bg-white/[0.06]"
              aria-label="Change language"
            >
              <span className="font-medium text-white/56">{data.ui.language}</span>
              <span className="inline-flex rounded-full bg-white/[0.08] px-2.5 py-1 font-semibold text-white/88">{locale === 'en' ? 'EN' : 'PT'}</span>
            </button>

            <button
              type="button"
              onClick={() => onThemeChange?.(theme === 'dark' ? 'light' : 'dark')}
              className="flex w-full items-center justify-between rounded-2xl border border-white/[0.06] bg-black/12 px-3 py-2 text-left text-xs text-white/70 transition hover:bg-white/[0.06]"
              aria-label="Change theme"
            >
              <span className="font-medium text-white/56">{data.ui.theme}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-2.5 py-1 font-semibold text-white/88">
                {theme === 'dark' ? <MoonIcon className="h-3.5 w-3.5" /> : <SunIcon className="h-3.5 w-3.5" />}
                {theme === 'dark' ? data.ui.dark : data.ui.light}
              </span>
            </button>
          </div>
        </div>

        <Button href="/contact" variant="secondary" className="w-full justify-between border-white/[0.08] bg-white/[0.055] px-4 py-3.5 hover:bg-white/[0.08]" onClick={onNavigate}>
          <span className="flex items-center gap-2">
            <MailIcon className="h-4 w-4" />
            {data.ui.letsTalk}
          </span>
          <ArrowRightThin />
        </Button>

        <p className="px-1 text-xs leading-5 text-white/32">&copy; {year} Felipe Sakai. {data.ui.footer}</p>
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
