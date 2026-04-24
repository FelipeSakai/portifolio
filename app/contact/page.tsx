import { PortfolioShell } from '@/components/layout/portfolio-shell';
import { ContactContent } from '@/components/pages/contact-content';
import { portfolioData } from '@/data/portfolio';

export default function Page() {
  return (
    <PortfolioShell data={portfolioData}>
      <ContactContent />
    </PortfolioShell>
  );
}
