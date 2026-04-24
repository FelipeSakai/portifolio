import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { HomeContent } from '@/components/pages/home-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <HomeContent data={portfolioData} />
    </PortfolioShell>
  );
}
