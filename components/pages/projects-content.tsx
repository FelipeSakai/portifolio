import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { ProjectCard } from '@/components/project-card';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ProjectsContent({ data }: Props) {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Projects"
        title="Selected work built like products"
        description="A focused view of the systems I have been shaping, with the CineSaaS platform as the main flagship and a few supporting initiatives around it."
      />

      <ProjectCard data={data} />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="p-5 bg-[rgba(10,7,20,0.72)] xl:col-span-2">
          <p className="section-title text-[0.68rem]">More work</p>
          <div className="mt-5 space-y-3 text-sm leading-6 text-white/64">
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">Admin tools for internal operations and permissions.</div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">Dashboard experiments with analytics-first interfaces.</div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">Reusable front-end systems for fast product shipping.</div>
          </div>
        </Card>

        <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
          <p className="section-title text-[0.68rem]">Focus</p>
          <div className="mt-5 space-y-3 text-sm leading-6 text-white/64">
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">Front-end structure with product-grade hierarchy.</div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">Dashboard interaction patterns and discovery UX.</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
