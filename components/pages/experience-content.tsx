import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ExperienceContent({ data }: Props) {
  const copy = data.pages.experience;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="space-y-3">
          {copy.items.map(([year, itemCopy]) => (
            <div key={year} className="flex gap-4 rounded-2xl border border-white/8 bg-white/4 p-4">
              <div className="min-w-20 text-sm font-semibold tracking-[0.18em] text-white/78">{year}</div>
              <p className="text-sm leading-6 text-white/62">{itemCopy}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
