import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { SkillsContent } from '@/components/pages/skills-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <SkillsContent data={portfolioData} />
    </PortfolioShell>
  );
}
