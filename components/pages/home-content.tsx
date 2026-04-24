import { Hero } from '@/components/hero';
import { ProjectCard } from '@/components/project-card';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function HomeContent({ data }: Props) {
  return (
    <div className="space-y-6">
      <Hero data={data} />
      <ProjectCard data={data} />
    </div>
  );
}
