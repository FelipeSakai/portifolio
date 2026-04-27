"use client";

import { useEffect, useState } from 'react';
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
  '/#home': HomeIcon,
  '/#projects': CodeIcon,
  '/#skills': UsersIcon,
  '/#experience': BriefcaseIcon,
  '/#contact': MailIcon,
  '/projects': CodeIcon,
  '/skills': UsersIcon,
  '/experience': BriefcaseIcon,
  '/activity': ActivityIcon,
  '/contact': MailIcon,
};

export function Sidebar({ data, locale = 'en', theme = 'dark', className = '', onNavigate, onLocaleChange, onThemeChange }: Props) {
  const pathname = usePathname();
  const [hash, setHash] = useState('');
  const year = new Date().getFullYear();

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || '#home');

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  return (
    <aside
      className={`glass-card-strong flex min-h-0 flex-col justify-between overflow-hidden rounded-[34px] border border-white/[0.055] bg-[radial-gradient(circle_at_52%_0%,rgba(138,77,255,0.14),transparent_34%),linear-gradient(180deg,rgba(11,7,23,0.97),rgba(5,3,12,0.96))] px-5 py-7 shadow-[0_28px_90px_rgba(0,0,0,0.34)] backdrop-blur-2xl ${className}`}
    >
      <div className="relative z-10">
        <Link href="/#home" onClick={onNavigate} className="group block px-2" aria-label="Go to home">
          <p className="bg-[linear-gradient(135deg,#caa9ff,#8a4dff_56%,#6c79ff)] bg-clip-text text-[2.15rem] font-bold leading-none tracking-[-0.08em] text-transparent transition group-hover:brightness-110">
            {data.brand}
          </p>
          <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/48">{data.role}</p>
        </Link>

        <div className="mt-12 px-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/34">{data.ui.navigation}</div>

        <nav className="mt-3 space-y-2" aria-label="Primary navigation">
          {data.navItems.map((item) => {
            const Icon = navIcons[item.href] ?? CodeIcon;
            const itemHash = item.href.includes('#') ? `#${item.href.split('#')[1]}` : '';
            const active = pathname === item.href || (pathname === '/' && itemHash === (hash || '#home'));
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`group relative flex items-center gap-3 rounded-[18px] px-3 py-2 transition duration-300 ${
                  active
                    ? 'bg-[linear-gradient(135deg,rgba(138,77,255,0.35),rgba(68,38,130,0.46))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_34px_rgba(88,42,180,0.18)]'
                    : 'text-white/58 hover:bg-white/[0.04] hover:text-white/88'
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full transition ${
                    active ? 'bg-[var(--accent)] opacity-100' : 'bg-white/0 opacity-0 group-hover:bg-white/20 group-hover:opacity-100'
                  }`}
                />
                <span className={`sidebar-nav-icon flex h-8 w-8 items-center justify-center rounded-2xl transition ${active ? 'bg-[rgba(168,122,255,0.2)] text-[#c8b2ff]' : 'bg-transparent text-white/42 group-hover:text-white/70'}`}>
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2.05} />
                </span>
                <span className="text-[0.94rem] font-medium tracking-[-0.015em]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="relative z-10 space-y-3">
        <div className="rounded-[20px] border border-white/[0.06] bg-white/[0.03] p-2.5">
          <p className="px-1 pb-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-white/34">{data.ui.preferences}</p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onLocaleChange?.(locale === 'en' ? 'pt' : 'en')}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-black/12 px-3 py-2 text-xs text-white/70 transition hover:bg-white/[0.06]"
              aria-label="Change language"
            >
              <span className="font-semibold text-white/88">{locale === 'en' ? 'EN' : 'PT'}</span>
            </button>

            <button
              type="button"
              onClick={() => onThemeChange?.(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-black/12 px-3 py-2 text-xs text-white/70 transition hover:bg-white/[0.06]"
              aria-label="Change theme"
            >
              {theme === 'dark' ? <MoonIcon className="h-3.5 w-3.5" /> : <SunIcon className="h-3.5 w-3.5" />}
              <span className="font-semibold text-white/88">{theme === 'dark' ? data.ui.dark : data.ui.light}</span>
            </button>
          </div>
        </div>

        <Button href="/#contact" variant="secondary" className="w-full justify-between border-white/[0.08] bg-white/[0.055] px-4 py-3.5 hover:bg-white/[0.08]" onClick={onNavigate}>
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
