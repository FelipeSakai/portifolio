import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ActivityContent({ data }: Props) {
  const copy = data.pages.activity;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="space-y-3">
          {copy.items.map((item, index) => (
            <div key={item} className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm text-white/68">
              <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/6 text-xs text-[var(--accent)]">0{index + 1}</span>
              {item}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
