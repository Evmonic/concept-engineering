import Link from "next/link";

const workflow = [
  {
    title: "Fault isolation",
    detail: "Symptoms, logs, and test data triaged",
    tag: "AI-assisted",
    ai: true,
  },
  {
    title: "Root-cause analysis",
    detail: "Likely causes ranked and checked",
    tag: "Engineer-reviewed",
    ai: false,
  },
  {
    title: "Repair plan",
    detail: "Parts, steps, and timeline agreed",
    tag: "Engineer-led",
    ai: false,
  },
];

export function Hero() {
  return (
    <section className="bg-hero text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-20 md:py-28">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <h1 className="animate-fade-up text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Faster diagnostics and repairs to get your equipment up and running
          </h1>

          <p className="animate-fade-up max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:120ms]">
            Expert diagnostics, repair, maintenance, and technical advisory for
            medical devices, electronic boards, and general electronics. All
            backed by over 15 years of experience across biomedical and clinical
            engineering.
          </p>

          <div className="animate-fade-up mt-2 flex flex-wrap gap-3 [animation-delay:240ms]">
            <Link
              href="/contact#inquiry"
              className="rounded-lg bg-brand-bright px-6 py-4 font-semibold text-ink button-lift hover:bg-white"
            >
              Request a free discovery call
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-white/30 px-6 py-4 font-semibold text-white button-lift hover:border-white"
            >
              Explore services
            </Link>
          </div>

          <p className="animate-fade-up text-sm text-white/55 [animation-delay:320ms]">
            Free, no obligation. Pricing is discussed on the call.
          </p>
        </div>

        <div className="animate-fade-up min-w-0 flex-[1_1_400px] rounded-2xl [animation-delay:200ms] border border-line-dark bg-ink-2/70 p-7 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Diagnostic workflow</span>
            <span className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-white/60">
              Illustrative
            </span>
          </div>

          <ol className="mt-5 flex flex-col gap-3.5">
            {workflow.map((step, i) => (
              <li
                key={step.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-ink px-4.5 py-4 transition-colors duration-300 hover:border-brand/50"
              >
                <div>
                  <p className="font-semibold">
                    {i + 1} · {step.title}
                  </p>
                  <p className="mt-1 text-sm text-white/60">{step.detail}</p>
                </div>
                <span
                  className={`flex shrink-0 items-center gap-2 text-xs font-semibold ${step.ai ? "text-brand-bright" : "text-white"}`}
                >
                  {step.ai && (
                    <span className="relative flex size-2" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-bright opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex size-2 rounded-full bg-brand-bright" />
                    </span>
                  )}
                  {step.tag}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
