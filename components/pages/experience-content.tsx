import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

const items = [
  ['2024', 'Focused on CineSaaS and product-grade interfaces with scalable front-end architecture.'],
  ['2023', 'Shipped systems for permissions, dashboards, and developer tooling.'],
  ['2022', 'Worked across full-stack features, integrations, and UI polish.'],
];

export function ExperienceContent() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="A concise path through product work"
        description="Selected milestones that reflect how I think about building software: architecture first, UI clarity second, shipping third."
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="space-y-3">
          {items.map(([year, copy]) => (
            <div key={year} className="flex gap-4 rounded-2xl border border-white/8 bg-white/4 p-4">
              <div className="min-w-20 text-sm font-semibold tracking-[0.18em] text-white/78">{year}</div>
              <p className="text-sm leading-6 text-white/62">{copy}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
