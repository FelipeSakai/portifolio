import { Card } from '@/components/ui/card';
import { SiDrizzle, SiZod } from 'react-icons/si';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };
type SkillItem = { name: string; icon?: string; customIcon?: 'drizzle' | 'zod' };
type SkillBranch = { title: string; items: SkillItem[] };

const allStacks: SkillItem[] = [
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'Laravel', icon: 'devicon-laravel-original colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { name: 'Drizzle', customIcon: 'drizzle' },
  { name: 'Next.js', icon: 'devicon-nextjs-plain' },
  { name: 'React', icon: 'devicon-react-original colored' },
  { name: 'Fastify', icon: 'devicon-fastify-plain' },
  { name: 'NestJS', icon: 'devicon-nestjs-original colored' },
  { name: 'Prisma', icon: 'devicon-prisma-original' },
  { name: 'Docker', icon: 'devicon-docker-plain colored' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original colored' },
  { name: 'Vitest', icon: 'devicon-vitest-plain colored' },
  { name: 'Zod', customIcon: 'zod' },
  { name: 'Vite', icon: 'devicon-vite-original colored' },
  { name: 'MySQL', icon: 'devicon-mysql-original colored' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
  { name: 'PHP', icon: 'devicon-php-plain colored' },
  { name: 'C#', icon: 'devicon-csharp-plain colored' },
  { name: 'Swagger', icon: 'devicon-swagger-plain colored' },
  { name: 'Git', icon: 'devicon-git-plain colored' },
  { name: 'GitHub', icon: 'devicon-github-original' },
  { name: 'tRPC', icon: 'devicon-trpc-plain colored' },
];

const skillBranches: SkillBranch[] = [
  {
    title: 'Languages',
    items: allStacks.filter((item) => ['TypeScript', 'JavaScript', 'PHP', 'C#'].includes(item.name)),
  },
  {
    title: 'Frontend',
    items: allStacks.filter((item) => ['React', 'Next.js', 'Tailwind', 'Vite'].includes(item.name)),
  },
  {
    title: 'Backend',
    items: allStacks.filter((item) => ['Node.js', 'Fastify', 'NestJS', 'Laravel'].includes(item.name)),
  },
  {
    title: 'Data',
    items: allStacks.filter((item) => ['PostgreSQL', 'MongoDB', 'Drizzle', 'MySQL', 'Prisma'].includes(item.name)),
  },
  {
    title: 'Tooling',
    items: allStacks.filter((item) => ['Docker', 'Vitest', 'Zod', 'Swagger', 'Git', 'GitHub', 'tRPC'].includes(item.name)),
  },
];

const branchTitlesPt: Record<string, string> = {
  Languages: 'Linguagens',
  Frontend: 'Frontend',
  Backend: 'Backend',
  Data: 'Dados',
  Tooling: 'Ferramentas',
};

export function SkillsContent({ data }: Props) {
  const copy = data.pages.skills;
  const isPt = data.ui.language === 'Idioma';
  const labels = {
    carousel: isPt ? 'Stacks em uso' : 'Stacks in use',
    map: isPt ? 'Mapa visual' : 'Visual map',
  };

  return (
    <>
      <div className="animate-soft-reveal max-w-[760px]">
        <p className="section-title text-[0.64rem]">{copy.eyebrow}</p>
        <h1 className="mt-3 text-[3rem] font-semibold leading-none tracking-[-0.065em] text-white sm:text-[3.6rem]">{copy.title}</h1>
        <p className="mt-4 max-w-[58ch] text-sm leading-7 text-[var(--muted)]">{copy.description}</p>
      </div>

      <Card className="skills-surface relative overflow-hidden border-white/[0.05] bg-[rgba(10,7,20,0.72)] p-4 sm:p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(138,77,255,0.14),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(95,124,255,0.1),transparent_24%)]" />

        <section className="skills-section relative overflow-hidden rounded-[24px] border border-white/[0.055] bg-black/14 p-3.5 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="section-title text-[0.64rem]">{labels.carousel}</p>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-[rgba(138,77,255,0.34)] to-transparent sm:block" />
          </div>

          <div className="skills-marquee relative overflow-hidden">
            <div className="skills-marquee-track flex gap-3">
              {[...allStacks, ...allStacks].map((item, index) => (
                <StackChip key={`${item.name}-${index}`} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section relative mt-4 rounded-[26px] border border-white/[0.055] bg-white/[0.028] p-3.5 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="section-title text-[0.64rem]">{labels.map}</p>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-[rgba(138,77,255,0.34)] to-transparent sm:block" />
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {skillBranches.map((branch) => (
              <SkillBranchCard key={branch.title} branch={branch} title={isPt ? branchTitlesPt[branch.title] ?? branch.title : branch.title} />
            ))}
          </div>
        </section>
      </Card>
    </>
  );
}

function StackChip({ item }: { item: SkillItem }) {
  return (
    <div className="skill-chip flex min-w-[124px] items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.04] px-3.5 py-2.5 shadow-[0_8px_18px_rgba(0,0,0,0.1)]">
      <SkillIcon item={item} large />
      <span className="whitespace-nowrap text-sm font-semibold text-white/82">{item.name}</span>
    </div>
  );
}

function SkillBranchCard({ branch, title }: { branch: SkillBranch; title: string }) {
  return (
    <article className="skill-branch rounded-[22px] border border-white/[0.055] bg-black/14 p-3.5 transition duration-300 hover:border-[rgba(138,77,255,0.24)] hover:bg-white/[0.04]">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_18px_rgba(138,77,255,0.45)]" />
        <h3 className="text-base font-semibold tracking-[-0.035em] text-white">{title}</h3>
      </div>

      <div className="grid gap-1.5">
        {branch.items.map((item) => (
          <SkillNode key={item.name} item={item} />
        ))}
      </div>
    </article>
  );
}

function SkillNode({ item }: { item: SkillItem }) {
  return (
    <div className="skill-node flex items-center gap-2.5 rounded-2xl border border-white/[0.045] bg-white/[0.032] px-2.5 py-2">
      <SkillIcon item={item} />
      <span className="min-w-0 truncate text-sm font-medium text-white/76">{item.name}</span>
    </div>
  );
}

function SkillIcon({ item, large = false }: { item: SkillItem; large?: boolean }) {
  return (
    <span className={`skill-icon flex ${large ? 'h-9 w-9' : 'h-7 w-7'} shrink-0 items-center justify-center rounded-xl bg-white/[0.045] text-white/84`}>
      {item.customIcon === 'drizzle' ? (
        <SiDrizzle className={large ? 'h-6 w-6' : 'h-[18px] w-[18px]'} color="#c5f74f" />
      ) : item.customIcon === 'zod' ? (
        <SiZod className={large ? 'h-6 w-6' : 'h-[18px] w-[18px]'} color="#3e67b1" />
      ) : (
        <i className={`${item.icon} ${large ? 'text-[1.5rem]' : 'text-[1.12rem]'}`} />
      )}
    </span>
  );
}
