import { SiDocker, SiDrizzle, SiFastify, SiNextdotjs, SiPostgresql, SiReact, SiTypescript, SiNodedotjs } from 'react-icons/si';

type Props = { id?: string; items: readonly string[]; title?: string };

const stackIcons = {
  'Node.js': SiNodedotjs,
  TypeScript: SiTypescript,
  Fastify: SiFastify,
  'Next.js': SiNextdotjs,
  React: SiReact,
  PostgreSQL: SiPostgresql,
  Drizzle: SiDrizzle,
  Docker: SiDocker,
} as const;

export function TechStack({ id, items, title = 'Tech Stack' }: Props) {
  return (
    <div id={id} className="mt-10">
      <p className="section-title text-[0.68rem]">{title}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/82 transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/90">
              {(() => {
                const Icon = stackIcons[item as keyof typeof stackIcons];
                return Icon ? <Icon className="h-5 w-5" /> : <span className="text-xs font-semibold">{item.slice(0, 2).toUpperCase()}</span>;
              })()}
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
