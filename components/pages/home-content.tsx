import Image from 'next/image';
import { SiDrizzle, SiZod } from 'react-icons/si';
import { ArrowRightIcon } from '@/components/icons';
import { ScrollReveal } from '@/components/scroll-reveal';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };
type Project = PortfolioData['pages']['projects']['portfolio'][number];
type StackItem = { name: string; icon?: string; customIcon?: 'drizzle' | 'zod' };

const selectedProjects = ['CineSaaS', 'desculp.ai', 'gympass-node', 'Laravel Perfil Links'];
const stackItems: StackItem[] = [
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'Next.js', icon: 'devicon-nextjs-plain' },
  { name: 'Laravel', icon: 'devicon-laravel-original colored' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  { name: 'Fastify', icon: 'devicon-fastify-plain' },
  { name: 'NestJS', icon: 'devicon-nestjs-original colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { name: 'Drizzle', customIcon: 'drizzle' },
  { name: 'Prisma', icon: 'devicon-prisma-original' },
  { name: 'Docker', icon: 'devicon-docker-plain colored' },
  { name: 'Vitest', icon: 'devicon-vitest-plain colored' },
  { name: 'Zod', customIcon: 'zod' },
];

export function HomeContent({ data }: Props) {
  const isPt = data.ui.language === 'Idioma';
  const projects = data.pages.projects.portfolio.filter((project) => selectedProjects.includes(project.name));
  const labels = {
    projects: isPt ? 'Projetos' : 'Projects',
    stack: 'Stack',
    about: isPt ? 'Sobre mim' : 'About me',
    contact: isPt ? 'Contato' : 'Contact',
    experience: isPt ? 'Experiencia' : 'Experience',
    view: isPt ? 'Ver projeto' : 'View project',
    heroA: 'Full stack',
    heroB: 'developer',
    heroC: '',
    intro: isPt
      ? 'Desenvolvedor full-stack com base forte em backend, PHP, Laravel, PostgreSQL, APIs REST, integracoes e interfaces bem construidas.'
      : 'Full-stack developer with a strong backend foundation in PHP, Laravel, PostgreSQL, REST APIs, integrations, and well-built interfaces.',
  };

  return (
    <div className="landing-page space-y-6">
      <section id="home" className="landing-hero reveal-section relative min-h-[calc(100vh-5.5rem)] rounded-[42px] px-5 py-16 sm:px-8 lg:px-10">

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-13rem)] max-w-[1200px] flex-col items-center justify-center text-center">
          <div className="mb-7 inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.045] px-4 py-2 text-sm font-medium text-white/72">
            {data.location}
          </div>

          <h1 className="hero-display max-w-[1100px] text-[4.2rem] font-black uppercase leading-[0.82] tracking-[-0.085em] text-white sm:text-[6.4rem] lg:text-[8.8rem] xl:text-[10rem]">
            <span className="block">{labels.heroA}</span>
            <span className="hero-gradient product-word relative inline-block px-3 text-transparent" data-word={labels.heroB}>{labels.heroB}</span>
          </h1>

          <div className="hero-chibi-card pointer-events-none absolute right-[4%] top-[50%] hidden h-[280px] w-[210px] -translate-y-1/2 rotate-3 lg:block xl:right-[2%] xl:h-[340px] xl:w-[255px]">
            <Image src="/images/chibi.png" alt="Felipe Sakai chibi avatar" fill priority className="object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.34)]" sizes="(min-width: 1280px) 255px, 210px" />
          </div>

          <p className="mt-8 max-w-[760px] text-balance text-lg leading-8 text-white/68 sm:text-xl">{labels.intro}</p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#101e24] transition hover:-translate-y-0.5">
              {data.ui.viewProjects}
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.045] px-5 py-3 text-sm font-semibold text-white/78 transition hover:-translate-y-0.5 hover:bg-white/[0.08]">
              {data.ui.contactMe}
            </a>
          </div>
        </div>
      </section>

      <ScrollReveal id="about" as="section" className="rounded-[42px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20" variant="up">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stackItems.slice(0, 4).map((item, index) => (
              <ScrollReveal key={item.name} delay={index * 90} variant="scale">
                <BigStackIcon item={item} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mx-auto max-w-[1080px] text-center text-[3rem] font-black uppercase leading-[0.96] tracking-[-0.07em] text-white sm:text-[4.6rem] lg:text-[6rem]" variant="up">
            {isPt ? 'Full-stack com base forte em backend, banco de dados e produto.' : 'Full-stack with a strong foundation in backend, databases, and product.'}
          </ScrollReveal>
        </div>
      </ScrollReveal>

      <ScrollReveal id="projects" as="section" className="rounded-[42px] px-5 py-12 sm:px-8 lg:px-10" variant="up">
        <div className="mx-auto max-w-[1380px]">
          <ScrollReveal variant="left">
            <SectionHeading eyebrow={labels.projects} title={isPt ? 'Projetos selecionados.' : 'Selected projects.'} />
          </ScrollReveal>
          <ProjectMarquee projects={projects} />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {projects.map((project, index) => (
              <ScrollReveal key={project.name} delay={index * 120} variant={index % 2 === 0 ? 'left' : 'right'}>
                <ProjectPoster project={project} index={index} labels={labels} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal id="skills" as="section" className="rounded-[42px] px-5 py-12 sm:px-8 lg:px-10" variant="up">
        <div className="mx-auto max-w-[1380px]">
          <ScrollReveal variant="left">
            <SectionHeading eyebrow={labels.stack} title={isPt ? 'Ferramentas que uso.' : 'Tools I use.'} />
          </ScrollReveal>
          <div className="stack-logo-marquee mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="stack-logo-track flex w-max items-center gap-16">
              {[...stackItems.slice(0, 8), ...stackItems.slice(0, 8)].map((item, index) => (
                <BigStackIcon key={`${item.name}-${index}`} item={item} />
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {stackItems.map((item, index) => (
              <ScrollReveal key={item.name} delay={(index % 6) * 55} variant="up">
                <StackPill item={item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal id="experience" as="section" className="rounded-[42px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16" variant="up">
        <div className="mx-auto max-w-[1280px]">
          <ScrollReveal variant="left">
            <SectionHeading eyebrow={labels.experience} title={isPt ? 'Experiencia em produto e sistemas.' : 'Experience in product and systems.'} />
          </ScrollReveal>
          <div className="experience-timeline relative mt-10 space-y-5 before:absolute before:left-[1.375rem] before:top-7 before:h-[calc(100%-3.5rem)] before:w-px before:-translate-x-1/2 before:bg-gradient-to-b before:from-[var(--accent)] before:via-white/[0.1] before:to-transparent sm:before:left-[1.675rem]">
            {data.pages.experience.items.map((item, index) => (
              <ScrollReveal key={`${item.company}-${item.role}`} delay={index * 120} variant="up">
                <ExperienceTimelineItem item={item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal id="contact" as="section" className="rounded-[42px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20" variant="up">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center text-center">
          <ScrollReveal variant="up">
            <p className="section-title text-[0.68rem]">{labels.contact}</p>
            <h2 className="mt-5 max-w-[980px] text-[3.2rem] font-black uppercase leading-[0.9] tracking-[-0.075em] text-white sm:text-[5rem] lg:text-[6.8rem]">
              {isPt ? 'Vamos construir algo limpo.' : 'Let us build something clean.'}
            </h2>
            <a href="mailto:felipe@example.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101e24] transition hover:-translate-y-0.5">
              {data.ui.letsTalk}
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="section-title text-[0.68rem]">{eyebrow}</p>
      <h2 className="mt-3 text-[3rem] font-black uppercase leading-[0.9] tracking-[-0.07em] text-white sm:text-[4.4rem] lg:text-[5.8rem]">{title}</h2>
    </div>
  );
}

function ProjectPoster({ project, index, labels }: { project: Project; index: number; labels: { view: string } }) {
  return (
    <a
      href={project.siteHref ?? project.href}
      target="_blank"
      rel="noreferrer"
      className={`project-poster group block ${index % 2 === 1 ? 'lg:mt-28' : ''}`}
    >
      <div className="project-image-frame relative aspect-[1.34] overflow-hidden rounded-[30px] bg-[#d9ecf5] shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
        {project.image ? (
          <Image src={project.image} alt={`${project.name} preview`} fill className="object-cover object-top transition duration-700 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 650px, 92vw" />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_28%,rgba(138,77,255,0.34),transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.88),rgba(138,77,255,0.12))]" />
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[2.8rem] font-black uppercase leading-none tracking-[-0.065em] text-white sm:text-[3.5rem]">{project.name}</h3>
          <p className="mt-2 max-w-[560px] text-base leading-7 text-white/58">{project.category}</p>
        </div>
        <span className="mt-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#101e24] transition group-hover:-translate-y-1 group-hover:translate-x-1">
          <ArrowRightIcon className="h-5 w-5" />
        </span>
      </div>
    </a>
  );
}

function ProjectMarquee({ projects }: { projects: Project[] }) {
  const items = [...projects, ...projects];

  return (
    <div className="project-marquee mt-8 overflow-hidden border-y border-white/[0.06] py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="project-marquee-track flex w-max items-center gap-8">
        {items.map((project, index) => (
          <div key={`${project.name}-${index}`} className="flex items-center gap-8 text-white/74">
            <span className="text-[1.2rem] font-black uppercase tracking-[-0.045em] sm:text-[1.7rem]">{project.name}</span>
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceTimelineItem({ item }: { item: PortfolioData['pages']['experience']['items'][number] }) {
  return (
    <article className="experience-item group relative grid gap-5 rounded-[28px] border border-white/[0.055] bg-[rgba(255,255,255,0.028)] p-5 pl-14 transition duration-300 hover:border-white/[0.11] hover:bg-white/[0.045] sm:grid-cols-[210px_minmax(0,1fr)] sm:p-7 sm:pl-20">
      <span className="absolute left-[1.375rem] top-7 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-white/[0.12] bg-[#07030d] shadow-[0_0_0_8px_rgba(138,77,255,0.045)] sm:left-[1.675rem]">
        <span className="h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] shadow-[0_0_22px_rgba(138,77,255,0.55)]" />
      </span>
      <div className="sm:pt-1">
        <p className="inline-flex rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/54">{item.period}</p>
        <p className="mt-3 text-sm font-semibold text-white/74">{item.company}</p>
      </div>
      <div>
        <h3 className="text-[1.8rem] font-black uppercase leading-none tracking-[-0.055em] text-white sm:text-[2.45rem]">{item.role}</h3>
        <p className="mt-4 max-w-[820px] text-base leading-8 text-white/64">{item.summary}</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {item.highlights.map((highlight) => (
            <span key={highlight} className="rounded-2xl border border-white/[0.055] bg-black/10 px-3 py-2 text-sm text-white/66">
              {highlight}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.stack.map((tag) => (
            <span key={tag} className="rounded-full border border-white/[0.07] bg-white/[0.045] px-3 py-1.5 text-xs font-semibold text-white/66">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function BigStackIcon({ item }: { item: StackItem }) {
  return (
    <div className="flex h-28 items-center justify-center text-white/52 sm:h-36 lg:h-44">
      <StackIcon item={item} large />
    </div>
  );
}

function StackPill({ item }: { item: StackItem }) {
  return (
    <div className="stack-pill flex items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.04] px-4 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.055]">
        <StackIcon item={item} />
      </span>
      <span className="text-sm font-semibold text-white/78">{item.name}</span>
    </div>
  );
}

function StackIcon({ item, large = false }: { item: StackItem; large?: boolean }) {
  if (item.customIcon === 'drizzle') return <SiDrizzle className={large ? 'h-24 w-24' : 'h-5 w-5'} color="#c5f74f" />;
  if (item.customIcon === 'zod') return <SiZod className={large ? 'h-24 w-24' : 'h-5 w-5'} color="#3e67b1" />;
  return <i className={`${item.icon} ${large ? 'text-[6rem]' : 'text-[1.45rem]'}`} />;
}
