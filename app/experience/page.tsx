import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { ExperienceContent } from '@/components/pages/experience-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <ExperienceContent />
    </PortfolioShell>
  );
}
