import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

const items = [
  'Pushed 3 commits to CineSaaS',
  'Implemented JWT refresh rotation',
  'Optimized database queries',
  'Fixed minor bugs and improved performance',
];

export function ActivityContent() {
  return (
    <>
      <PageHeader
        eyebrow="Activity"
        title="Recent progress and shipping rhythm"
        description="A quick view of what has been moving lately, with a focus on code health and shipped improvements."
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="space-y-3">
          {items.map((item, index) => (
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
