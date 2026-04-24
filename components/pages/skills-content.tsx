import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { TechStack } from '@/components/tech-stack';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function SkillsContent({ data }: Props) {
  const copy = data.pages.skills;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <TechStack items={data.techStack} title={data.ui.techStack} />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {copy.categories.map(([title, itemCopy]) => (
            <div key={title} className="rounded-2xl border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-white/60">{itemCopy}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
