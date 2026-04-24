import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { type PortfolioData } from '@/data/portfolio';

type Props = { data: PortfolioData };

export function ProjectCard({ data }: Props) {
  return (
    <Card id="projects" className="overflow-hidden border-white/[0.04] bg-[rgba(10,7,20,0.72)] p-4 lg:p-6">
      <div className="grid gap-5 xl:grid-cols-[minmax(320px,0.78fr)_minmax(0,1.22fr)]">
        <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.05] bg-white/[0.045] p-5 lg:p-6">
          <div>
            <p className="section-title text-[0.68rem]">Featured Project</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(138,77,255,0.95),rgba(95,124,255,0.6))] text-xl shadow-[0_12px_40px_rgba(138,77,255,0.28)]">
                ▶
              </div>
              <div>
                <h2 className="card-title text-[1.8rem]">{data.project.name}</h2>
                <span className="mt-1 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">{data.project.label}</span>
              </div>
            </div>

            <p className="card-copy mt-5 max-w-[480px] text-[0.98rem] leading-7">{data.project.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {data.project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/[0.06] bg-white/5 px-3 py-2 text-xs text-white/72">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>Progress</span>
              <span>{data.project.progress}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/6">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#8a4dff,#5f7cff)] shadow-[0_0_24px_rgba(138,77,255,0.35)]"
                style={{ width: `${data.project.progress}%` }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
            {[
              ['Tenants', 'Multi-tenant'],
              ['Cinema flow', 'Sessions and seats'],
              ['Analytics', 'Operational view'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/[0.05] bg-black/16 p-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">{label}</p>
                <p className="mt-2 text-sm font-medium text-white/86">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/[0.05] bg-[linear-gradient(180deg,rgba(18,12,36,0.82),rgba(10,7,20,0.94))] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
          <div className="relative min-h-[320px] overflow-hidden rounded-[24px] border border-white/[0.05] bg-[#0c0a18] xl:min-h-[460px]">
            <Image
              src="/images/image.png"
              alt="CineSaaS preview"
              fill
              className="object-cover object-top"
              sizes="(min-width: 1280px) 52vw, 92vw"
              priority
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,24,0.08),rgba(8,5,14,0.52))]" />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 rounded-[22px] border border-white/[0.05] bg-white/[0.045] px-4 py-3 backdrop-blur-md">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">CineSaaS Preview</p>
              <p className="mt-1 text-sm text-white/78">Current streaming-style discovery layout used as visual inspiration for the platform.</p>
            </div>
            <span className="rounded-full border border-[rgba(138,77,255,0.28)] bg-[rgba(138,77,255,0.14)] px-3 py-1 text-xs text-white/82">Current work</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
