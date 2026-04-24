import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { ActivityContent } from '@/components/pages/activity-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <ActivityContent />
    </PortfolioShell>
  );
}
