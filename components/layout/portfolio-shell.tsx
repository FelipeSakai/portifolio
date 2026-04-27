"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MoonIcon, SunIcon } from '@/components/icons';
import { SmoothScroll } from '@/components/smooth-scroll';
import { type Locale, type PortfolioData, type ThemeMode } from '@/data/portfolio';

type Props = {
  data: PortfolioData;
  children: React.ReactNode;
  locale?: Locale;
  theme?: ThemeMode;
  onLocaleChange?: (locale: Locale) => void;
  onThemeChange?: (theme: ThemeMode) => void;
};

export function PortfolioShell({ data, children, locale = 'en', theme = 'dark', onLocaleChange, onThemeChange }: Props) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const navItems = data.navItems;

  useEffect(() => {
    let frame = 0;

    function updateScrolledState() {
      frame = 0;
      setIsScrolled(window.scrollY > 64);
    }

    function handleScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrolledState);
    }

    updateScrolledState();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="landing-shell relative min-h-screen overflow-x-hidden px-4 pb-5 pt-4 sm:px-6 lg:px-8">
      <SmoothScroll />
      <header className={`landing-header fixed left-1/2 z-50 -translate-x-1/2 ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="landing-nav flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-2xl">
          <Link href="/#home" className="landing-brand flex shrink-0 items-center justify-center rounded-full text-white" aria-label="Felipe Sakai home">
            <span className="landing-brand-name">Sakai</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const href = pathname === '/' && item.href.startsWith('/#') ? item.href.slice(1) : item.href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  className={`landing-nav-link rounded-full px-4 py-2 text-sm font-medium transition ${active ? 'bg-white/[0.08] text-white' : 'text-white/62 hover:bg-white/[0.055] hover:text-white'}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onLocaleChange?.(locale === 'en' ? 'pt' : 'en')}
              className="landing-nav-action h-10 rounded-full border border-white/[0.08] bg-white/[0.045] px-3 text-xs font-semibold text-white/82 transition hover:bg-white/[0.08]"
              aria-label="Change language"
            >
              {locale === 'en' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={() => onThemeChange?.(theme === 'dark' ? 'light' : 'dark')}
              className="landing-nav-action flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-white/82 transition hover:bg-white/[0.08]"
              aria-label="Change theme"
            >
              {theme === 'dark' ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] pt-16">{children}</div>
    </main>
  );
}
