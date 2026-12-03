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
        <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.08em] text-brand-bright">
          {eyebrow}
        </p>
        <h1 className="animate-fade-up mt-4 max-w-3xl [animation-delay:80ms] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-white/75 [animation-delay:160ms]">
          {intro}
        </p>
        {children && (
          <div className="animate-fade-up mt-8 [animation-delay:240ms]">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
