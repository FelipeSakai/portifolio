import { ArrowRightIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/avatar';
import { TechStack } from '@/components/tech-stack';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function Hero({ data }: Props) {
  return (
    <section id="home" className="relative overflow-hidden rounded-[32px] border border-white/[0.04] bg-[rgba(14,9,28,0.24)] p-5 lg:p-7 xl:min-h-[82vh]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_56%_42%,rgba(138,77,255,0.2),transparent_32%),radial-gradient(circle_at_76%_24%,rgba(95,124,255,0.12),transparent_26%)]" />
      <div className="relative grid items-center gap-8 xl:min-h-[calc(82vh-3.5rem)] xl:grid-cols-[minmax(340px,0.86fr)_minmax(0,1.14fr)] xl:px-4 2xl:px-8">
        <div className="order-2 animate-soft-reveal xl:order-1 xl:pt-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/88 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
            <span className="text-base">👋</span>
            <span>{data.welcome}</span>
          </div>

          <div className="mt-8 max-w-[560px]">
            <h1 className="text-[3.5rem] font-semibold tracking-[-0.065em] text-white sm:text-[4.25rem] xl:text-[5.15rem]">
              <span className="block text-white/92">{data.headlinePrefix}</span>
              <span className="bg-[linear-gradient(135deg,#dcbcff,#8a4dff_55%,#6c79ff)] bg-clip-text text-transparent">{data.name}</span>
            </h1>
            <p className="mt-5 text-[1.35rem] font-medium tracking-[-0.03em] text-white/72 sm:text-[1.72rem]">{data.subtitle}</p>
            <p className="mt-5 max-w-[440px] text-[1rem] leading-8 text-[var(--muted)]">{data.description}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/projects">
              {data.ui.viewProjects} <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="/contact" variant="secondary">
              {data.ui.contactMe}
            </Button>
          </div>

          <TechStack id="skills" items={data.techStack} title={data.ui.techStack} />
        </div>

        <div className="order-1 relative flex h-[440px] items-center justify-center sm:h-[520px] xl:order-2 xl:h-[72vh] xl:justify-end">
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(138,77,255,0.42),transparent_64%)] blur-3xl sm:h-[440px] sm:w-[440px] xl:h-[680px] xl:w-[680px]" />
          <Avatar />
        </div>
      </div>
    </section>
  );
}
