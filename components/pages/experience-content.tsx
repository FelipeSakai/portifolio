import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ExperienceContent({ data }: Props) {
  const copy = data.pages.experience;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Card className="border-white/[0.055] bg-[rgba(10,7,20,0.58)] p-5 sm:p-6">
        <div className="experience-timeline relative space-y-5 before:absolute before:left-[1.375rem] before:top-7 before:h-[calc(100%-3.5rem)] before:w-px before:-translate-x-1/2 before:bg-gradient-to-b before:from-[var(--accent)] before:via-white/[0.1] before:to-transparent sm:before:left-[1.675rem]">
          {copy.items.map((item) => (
            <div key={`${item.company}-${item.role}`} className="experience-item group relative grid gap-5 rounded-[28px] border border-white/[0.055] bg-[rgba(255,255,255,0.028)] p-5 pl-14 transition duration-300 hover:border-white/[0.11] hover:bg-white/[0.045] sm:grid-cols-[190px_minmax(0,1fr)] sm:p-7 sm:pl-20">
              <span className="absolute left-[1.375rem] top-7 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-white/[0.12] bg-[#07030d] shadow-[0_0_0_8px_rgba(138,77,255,0.045)] sm:left-[1.675rem]">
                <span className="h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] shadow-[0_0_22px_rgba(138,77,255,0.55)]" />
              </span>
              <div className="sm:pt-1">
                <p className="inline-flex rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/54">{item.period}</p>
                <p className="mt-3 text-sm font-semibold text-white/74">{item.company}</p>
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase leading-none tracking-[-0.055em] text-white sm:text-[2.35rem]">{item.role}</h2>
                <p className="mt-4 max-w-[780px] text-sm leading-7 text-white/64 sm:text-base">{item.summary}</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-2xl border border-white/[0.055] bg-black/10 px-3 py-2 text-sm text-white/66">
                      {highlight}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.07] bg-white/[0.045] px-3 py-1.5 text-xs font-medium text-white/68">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
