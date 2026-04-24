type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <div className="animate-soft-reveal max-w-[760px]">
      <p className="section-title text-[0.68rem]">{eyebrow}</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-[56ch] text-[1.02rem] leading-8 text-[var(--muted)]">{description}</p>
    </div>
  );
}
