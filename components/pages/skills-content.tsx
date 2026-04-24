import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { TechStack } from '@/components/tech-stack';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function SkillsContent({ data }: Props) {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Stack built for product teams"
        description="The toolkit I use to build fast, reliable, and polished interfaces with a strong product mindset."
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <TechStack items={data.techStack} />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            ['Frontend', 'React, Next.js, TypeScript, UI systems'],
            ['Backend', 'Node.js, PostgreSQL, auth and APIs'],
            ['Infra', 'Docker, deployments and env management'],
            ['Quality', 'Clean code, refactor-ready structure'],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-white/60">{copy}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
