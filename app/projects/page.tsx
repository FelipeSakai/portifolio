import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { ProjectsContent } from '@/components/pages/projects-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <ProjectsContent data={portfolioData} />
    </PortfolioShell>
  );
}
