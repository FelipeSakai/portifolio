import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ContactContent({ data }: Props) {
  const copy = data.pages.contact;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="grid gap-3 sm:grid-cols-2">
          {copy.contacts.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/8 bg-white/4 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/42">{label}</p>
              <p className="mt-3 text-sm text-white/78">{value}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
