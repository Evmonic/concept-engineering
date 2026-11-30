type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <section className="bg-hero text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-bright">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
          {intro}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
