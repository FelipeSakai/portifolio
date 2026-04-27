"use client";

import { useEffect, useState } from 'react';
import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { HomeContent } from '@/components/pages/home-content';
import { ProjectsContent } from '@/components/pages/projects-content';
import { SkillsContent } from '@/components/pages/skills-content';
import { ExperienceContent } from '@/components/pages/experience-content';
import { ActivityContent } from '@/components/pages/activity-content';
import { ContactContent } from '@/components/pages/contact-content';
import { portfolioData, portfolioDataPt, type Locale, type PortfolioData, type ThemeMode } from '@/data/portfolio';

type PageKind = 'home' | 'projects' | 'skills' | 'experience' | 'activity' | 'contact';

type Props = {
  page: PageKind;
};

export function PortfolioPage({ page }: Props) {
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const data = locale === 'pt' ? portfolioDataPt : portfolioData;

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('portfolio-locale');
    const savedTheme = window.localStorage.getItem('portfolio-theme');

    if (savedLocale === 'en' || savedLocale === 'pt') setLocale(savedLocale);
    if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;

    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    window.localStorage.setItem('portfolio-locale', locale);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [locale, preferencesLoaded, theme]);

  function handleLocaleChange(nextLocale: Locale) {
    window.localStorage.setItem('portfolio-locale', nextLocale);
    setLocale(nextLocale);
  }

  function handleThemeChange(nextTheme: ThemeMode) {
    window.localStorage.setItem('portfolio-theme', nextTheme);
    setTheme(nextTheme);
  }

  return (
    <PortfolioShell
      data={data}
      locale={locale}
      theme={theme}
      onLocaleChange={handleLocaleChange}
      onThemeChange={handleThemeChange}
    >
      {renderPage(page, data)}
    </PortfolioShell>
  );
}

function renderPage(page: PageKind, data: PortfolioData) {
  switch (page) {
    case 'projects':
      return <ProjectsContent data={data} />;
    case 'skills':
      return <SkillsContent data={data} />;
    case 'experience':
      return <ExperienceContent data={data} />;
    case 'activity':
      return <ActivityContent data={data} />;
    case 'contact':
      return <ContactContent data={data} />;
    default:
      return <HomeContent data={data} />;
  }
}
