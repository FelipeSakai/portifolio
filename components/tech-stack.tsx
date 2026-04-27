import Link from 'next/link';

type Props = { id?: string; items: readonly string[]; title?: string };

const stackIcons = {
  'Node.js': { icon: 'devicon-nodejs-plain colored', tile: 'bg-transparent' },
  TypeScript: { icon: 'devicon-typescript-plain colored', tile: 'bg-transparent' },
  Laravel: { icon: 'devicon-laravel-original colored', tile: 'bg-transparent' },
  PostgreSQL: { icon: 'devicon-postgresql-plain colored', tile: 'bg-transparent' },
  'Next.js': { icon: 'devicon-nextjs-plain', tile: 'bg-transparent text-white/86' },
  Fastify: { icon: 'devicon-fastify-plain', tile: 'bg-transparent text-white/86' },
  Docker: { icon: 'devicon-docker-plain colored', tile: 'bg-transparent' },
} as const;

export function TechStack({ id, items, title = 'Tech Stack' }: Props) {
  const visibleItems = items.slice(0, 5);
  const hiddenCount = items.length - visibleItems.length;

  return (
    <div id={id} className="mt-10">
      <p className="section-title text-[0.68rem]">{title}</p>
      <div className="mt-4 flex flex-nowrap items-center gap-2.5">
        {visibleItems.map((item) => {
          const meta = stackIcons[item as keyof typeof stackIcons];

          return (
            <div
              key={item}
              title={item}
              aria-label={item}
              className={`group flex h-10 w-10 items-center justify-center rounded-[13px] transition duration-300 hover:-translate-y-0.5 ${meta?.tile ?? 'border border-white/[0.055] bg-white/[0.045]'}`}
            >
              {meta ? <i className={`${meta.icon} text-[1.8rem] transition duration-300 group-hover:scale-110`} /> : <span className="text-xs font-semibold text-white/78">{item.slice(0, 2).toUpperCase()}</span>}
            </div>
          );
        })}

        {hiddenCount > 0 ? (
          <Link
            href="/skills"
            title={`${hiddenCount} more technologies`}
            aria-label={`${hiddenCount} more technologies`}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(138,77,255,0.18)] text-white/68 shadow-[0_10px_20px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[rgba(138,77,255,0.26)] hover:text-white/86"
          >
            <span className="flex items-center gap-0.5">
              <span className="h-1 w-1 rounded-full bg-current" />
              <span className="h-1 w-1 rounded-full bg-current" />
              <span className="h-1 w-1 rounded-full bg-current" />
            </span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
