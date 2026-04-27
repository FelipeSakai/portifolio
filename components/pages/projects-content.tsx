"use client";

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { Grid2X2, List, Search, X } from 'lucide-react';
import { SiFastify, SiLaravel, SiNestjs, SiNextdotjs, SiNodedotjs, SiTypescript } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { ArrowRightIcon, CodeIcon } from '@/components/icons';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };
type Project = PortfolioData['pages']['projects']['portfolio'][number];
type ProjectFilter = 'all' | 'full-stack' | 'backend' | 'frontend' | 'saas' | 'api';
type ViewMode = 'grid' | 'list';

const selectedProjectNames = ['CineSaaS', 'desculp.ai', 'gympass-node', 'Laravel Perfil Links'];

export function ProjectsContent({ data }: Props) {
  const copy = data.pages.projects;
  const isPt = copy.eyebrow === 'Projetos';
  const projects = copy.portfolio.filter((project) => selectedProjectNames.includes(project.name));
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortDescending, setSortDescending] = useState(true);
  const [selectedProjectName, setSelectedProjectName] = useState<string | null>(null);
  const selectedProject = selectedProjectName ? projects.find((project) => project.name === selectedProjectName) ?? null : null;
  const labels = {
    eyebrow: isPt ? 'Portfolio' : 'Portfolio',
    title: isPt ? 'Projetos' : 'Projects',
    subtitle: isPt ? 'Uma selecao curada dos principais projetos.' : 'A curated selection of my work.',
    search: isPt ? 'Buscar projetos...' : 'Search projects...',
    mostRecent: isPt ? 'Mais recentes' : 'Most recent',
    oldest: isPt ? 'Mais antigos' : 'Oldest first',
    openDetails: isPt ? 'Ver detalhes' : 'View details',
    access: isPt ? 'Acessar site/projeto' : 'Open site/project',
    repo: isPt ? 'Ver repositorio' : 'View repository',
    close: isPt ? 'Fechar' : 'Close',
    objective: isPt ? 'Objetivo' : 'Objective',
    decisions: isPt ? 'Decisoes tecnicas' : 'Technical decisions',
    highlights: isPt ? 'Destaques' : 'Highlights',
    completed: isPt ? 'Completo' : 'Completed',
    inProgress: isPt ? 'Em progresso' : 'In Progress',
    created: isPt ? 'Criado em' : 'Created',
  };
  const filters: Array<{ key: ProjectFilter; label: string }> = [
    { key: 'all', label: isPt ? 'Todos' : 'All' },
    { key: 'full-stack', label: 'Full Stack' },
    { key: 'backend', label: 'Backend' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'saas', label: 'SaaS' },
    { key: 'api', label: 'API' },
  ];

  const filteredProjects = useMemo(() => {
    const search = query.trim().toLowerCase();

    return projects
      .filter((project) => {
        const matchesFilter = activeFilter === 'all' || projectMatchesFilter(project, activeFilter);
        const searchable = [project.name, project.category, project.createdAt, project.status, ...project.stack].join(' ').toLowerCase();

        return matchesFilter && (!search || searchable.includes(search));
      })
      .sort((left, right) => {
        const leftDate = Number(left.createdAt ?? 0);
        const rightDate = Number(right.createdAt ?? 0);
        return sortDescending ? rightDate - leftDate : leftDate - rightDate;
      });
  }, [activeFilter, projects, query, sortDescending]);

  useEffect(() => {
    if (!selectedProjectName) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProjectName(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectName]);

  return (
    <div className="projects-page">
      <Card className="overflow-hidden border-white/[0.04] bg-[rgba(10,7,20,0.72)] p-4 lg:p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/72">
              <CodeIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
              {labels.eyebrow}
            </div>
            <h1 className="mt-3 text-[2.65rem] font-semibold leading-none tracking-[-0.065em] text-white sm:text-[3.2rem]">{labels.title}</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{labels.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setSortDescending((value) => !value)} className="rounded-2xl border border-white/[0.06] bg-white/[0.035] px-4 py-2 text-xs font-semibold text-white/72 transition hover:bg-white/[0.06]">
              {sortDescending ? labels.mostRecent : labels.oldest}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition ${viewMode === 'grid' ? 'border-[rgba(138,77,255,0.24)] bg-[rgba(138,77,255,0.14)] text-[var(--accent)]' : 'border-white/[0.06] bg-white/[0.035] text-white/46 hover:text-white/72'}`}
              aria-label="Grid view"
            >
              <Grid2X2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition ${viewMode === 'list' ? 'border-[rgba(138,77,255,0.24)] bg-[rgba(138,77,255,0.14)] text-[var(--accent)]' : 'border-white/[0.06] bg-white/[0.035] text-white/46 hover:text-white/72'}`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 xl:flex-row xl:items-center">
          <label className="relative block xl:w-[280px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/42" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.search}
              className="project-search-input h-11 w-full rounded-2xl border border-white/[0.06] bg-black/16 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/38 focus:border-[rgba(138,77,255,0.42)] focus:bg-white/[0.045]"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = activeFilter === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`project-filter ${active ? 'project-filter-active' : 'project-filter-inactive'} rounded-2xl border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-[rgba(138,77,255,0.55)] bg-[rgba(138,77,255,0.88)] text-white shadow-[0_16px_34px_rgba(138,77,255,0.22)]'
                      : 'border-white/[0.06] bg-white/[0.035] text-white/64 hover:border-white/[0.1] hover:bg-white/[0.055] hover:text-white/86'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`mt-5 grid gap-4 ${viewMode === 'grid' ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} labels={labels} viewMode={viewMode} onOpen={() => setSelectedProjectName(project.name)} />
          ))}
        </div>
      </Card>

      {selectedProject ? (
        <ProjectModal project={selectedProject} labels={labels} onClose={() => setSelectedProjectName(null)} />
      ) : null}
    </div>
  );
}

function ProjectCard({ project, labels, viewMode, onOpen }: { project: Project; labels: Record<string, string>; viewMode: ViewMode; onOpen: () => void }) {
  const status = getProjectStatus(project, labels);
  const listMode = viewMode === 'list';

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group overflow-hidden rounded-[26px] border bg-white/[0.03] p-3 text-left transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.045] ${
        project.name === 'CineSaaS'
          ? 'border-[rgba(138,77,255,0.52)] shadow-[0_0_0_1px_rgba(138,77,255,0.12),0_26px_70px_rgba(93,45,180,0.18)]'
          : 'border-white/[0.055] hover:border-[rgba(138,77,255,0.22)]'
      } ${listMode ? 'sm:grid sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-4' : ''}`}
    >
      <ProjectVisual project={project} compact={listMode} />

      <div className={`${listMode ? 'mt-4 sm:mt-0' : 'mt-4'}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-[1.55rem] font-semibold leading-[1.05] tracking-[-0.055em] text-white">{project.name}</h3>
            <p className="project-year mt-2 inline-flex rounded-full border border-white/[0.06] bg-white/[0.035] px-2.5 py-1 text-xs font-medium text-white/52">{project.createdAt ?? '2024'}</p>
          </div>

          <span className={`project-status-badge shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${status.complete ? 'is-complete' : 'is-progress'}`}>
            {status.label}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((item) => (
            <span key={item} className="rounded-xl border border-white/[0.06] bg-white/[0.045] px-3 py-1.5 text-xs font-medium text-white/68">{item}</span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="project-card-action text-xs font-semibold uppercase tracking-[0.18em] text-white/38">{labels.openDetails}</span>
          <span className="project-card-arrow flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.055] text-white/72 transition group-hover:border-[rgba(138,77,255,0.3)] group-hover:text-white">
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        </div>
      </div>
    </button>
  );
}

function ProjectModal({ project, labels, onClose }: { project: Project; labels: Record<string, string>; onClose: () => void }) {
  const siteHref = project.siteHref ?? project.href;
  const hasSeparateRepo = Boolean(project.siteHref && project.siteHref !== project.href);
  const status = getProjectStatus(project, labels);

  return (
    <div className="project-detail-modal fixed inset-0 z-[120] overflow-y-auto bg-black/70 p-4 backdrop-blur-md" role="dialog" aria-modal="true">
      <button type="button" className="fixed inset-0 cursor-default" onClick={onClose} aria-label={labels.close} />

      <div className="project-detail-panel relative mx-auto my-6 max-w-[980px] overflow-hidden rounded-[32px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(16,10,30,0.98),rgba(8,5,16,0.98))] shadow-[0_40px_120px_rgba(0,0,0,0.5)] xl:ml-[296px] xl:mr-6 xl:max-w-[calc(100vw-340px)] 2xl:mx-auto 2xl:max-w-[980px]">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,1.08fr)]">
          <div className="p-4 lg:p-5">
            <ProjectVisual project={project} modal />

            <div className="mt-4 rounded-[24px] border border-white/[0.06] bg-white/[0.035] p-4">
              <p className="section-title text-[0.64rem]">Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-xl border border-white/[0.06] bg-white/[0.045] px-3 py-1.5 text-xs font-medium text-white/68">{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.06] p-5 lg:border-l lg:border-t-0 lg:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-title text-[0.64rem]">{project.category}</p>
                <h2 className="mt-3 text-[2.35rem] font-semibold leading-none tracking-[-0.065em] text-white">{project.name}</h2>
                <p className="mt-3 text-sm leading-6 text-white/62">{project.summary}</p>
              </div>
              <button type="button" onClick={onClose} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-white/70 transition hover:bg-white/[0.08]" aria-label={labels.close}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className={`project-status-badge rounded-full border px-3 py-1 text-xs font-semibold ${status.complete ? 'is-complete' : 'is-progress'}`}>{status.label}</span>
              <span className="rounded-full border border-white/[0.06] bg-white/[0.04] px-3 py-1 text-xs text-white/54">{labels.created} {project.createdAt ?? '2024'}</span>
              <span className="rounded-full border border-white/[0.06] bg-white/[0.04] px-3 py-1 text-xs text-white/54">{project.stage}</span>
            </div>

            <section className="mt-6">
              <p className="section-title text-[0.64rem]">{labels.objective}</p>
              <p className="mt-3 text-sm leading-7 text-white/64">{project.objective ?? project.summary}</p>
            </section>

            <section className="mt-6">
              <p className="section-title text-[0.64rem]">{labels.decisions}</p>
              <div className="mt-3 space-y-3">
                {(project.techDetails ?? []).map((detail) => (
                  <div key={detail} className="rounded-2xl border border-white/[0.05] bg-white/[0.035] p-4 text-sm leading-6 text-white/62">{detail}</div>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <p className="section-title text-[0.64rem]">{labels.highlights}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(project.highlights ?? []).map((highlight) => (
                  <div key={highlight} className="rounded-2xl border border-white/[0.05] bg-black/16 p-3 text-sm leading-5 text-white/66">{highlight}</div>
                ))}
              </div>
            </section>

            <div className={`mt-7 grid gap-3 ${hasSeparateRepo ? 'sm:grid-cols-2' : ''}`}>
              <a href={siteHref} target="_blank" rel="noreferrer" className="project-link inline-flex items-center justify-between rounded-2xl bg-[linear-gradient(135deg,rgba(138,77,255,0.98),rgba(95,124,255,0.92))] px-5 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(120,64,255,0.22)]">
                {labels.access}
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              {hasSeparateRepo ? (
                <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.045] px-5 py-4 text-sm font-semibold text-white/78 transition hover:bg-white/[0.08]">
                  {labels.repo}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project, compact = false, modal = false }: { project: Project; compact?: boolean; modal?: boolean }) {
  const height = modal ? 'h-[320px]' : compact ? 'h-[170px] sm:h-full' : 'h-[220px]';

  if (project.image) {
    return (
      <div className={`relative ${height} min-h-[170px] overflow-hidden rounded-[22px] border border-white/[0.06] bg-[#0c0a18]`}>
        <Image src={project.image} alt={`${project.name} preview`} fill className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" sizes="(min-width: 1280px) 560px, 90vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,24,0.02),rgba(8,5,14,0.34))]" />
        <BrowserDots />
      </div>
    );
  }

  return (
    <div className={`relative ${height} min-h-[170px] overflow-hidden rounded-[22px] border border-white/[0.06] bg-[radial-gradient(circle_at_35%_20%,rgba(138,77,255,0.38),transparent_36%),linear-gradient(135deg,rgba(255,255,255,0.085),rgba(255,255,255,0.025))] p-4`}>
      <BrowserDots />
      <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.08] text-white/72">
        <StackIconCluster project={project} compact />
      </div>
      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 space-y-3">
        <div className="h-3 w-2/3 rounded-full bg-white/[0.14]" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-14 rounded-2xl bg-white/[0.08]" />
          <div className="h-14 rounded-2xl bg-white/[0.08]" />
          <div className="h-14 rounded-2xl bg-white/[0.08]" />
        </div>
      </div>
    </div>
  );
}

function BrowserDots() {
  return (
    <div className="absolute left-4 top-4 flex gap-1.5">
      <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
      <span className="h-2 w-2 rounded-full bg-[#ffd166]" />
      <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
    </div>
  );
}

function StackIconCluster({ project, compact = false }: { project: Project; compact?: boolean }) {
  const icons = getProjectIcons(project);
  const size = compact ? 'h-9 w-9 rounded-2xl' : 'h-12 w-12 rounded-[18px]';
  const iconSize = compact ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <span className={`relative flex ${size} shrink-0 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,rgba(138,77,255,0.95),rgba(95,124,255,0.64))] text-white shadow-[0_16px_40px_rgba(138,77,255,0.18)]`}>
      {icons.map((Icon, index) => (
        <Icon key={index} className={`${iconSize} ${icons.length > 1 && index === 0 ? '-mr-1' : ''}`} />
      ))}
    </span>
  );
}

function getProjectIcons(project: Project) {
  const stack = project.stack.join(' ').toLowerCase();

  if (project.name === 'CineSaaS') return [SiNodedotjs];
  if (project.name === 'desculp.ai') return [SiNextdotjs, SiNestjs];
  if (project.name === 'Laravel Perfil Links') return [SiLaravel];
  if (stack.includes('laravel')) return [SiLaravel];
  if (stack.includes('next')) return [SiNextdotjs];
  if (stack.includes('fastify')) return [SiFastify];
  if (stack.includes('typescript')) return [SiTypescript];

  return [CodeIcon];
}

function getProjectStatus(project: Project, labels: Record<string, string>) {
  const complete = project.progress >= 100;

  return {
    complete,
    label: complete ? labels.completed : labels.inProgress,
  };
}

function projectMatchesFilter(project: Project, filter: ProjectFilter) {
  const stack = project.stack.join(' ').toLowerCase();
  const category = project.category.toLowerCase();

  if (filter === 'full-stack') return project.name === 'desculp.ai' || project.name === 'Laravel Perfil Links' || category.includes('full');
  if (filter === 'backend') return project.name === 'CineSaaS' || project.name === 'gympass-node' || category.includes('backend') || stack.includes('fastify');
  if (filter === 'frontend') return stack.includes('next') || stack.includes('tailwind');
  if (filter === 'saas') return project.name === 'CineSaaS' || category.includes('saas');
  if (filter === 'api') return project.name === 'gympass-node' || category.includes('api');

  return true;
}
