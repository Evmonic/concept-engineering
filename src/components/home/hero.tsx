import Link from "next/link";

const workflow = [
  {
    title: "Fault isolation",
    detail: "Symptoms, logs and test data triaged",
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
    detail: "Parts, steps and timeline agreed",
    tag: "Engineer-led",
    ai: false,
  },
];

export function Hero() {
  return (
    <section className="bg-hero text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-20 md:py-28">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-bright">
            18+ years · Biomedical &amp; Clinical Engineering
          </p>

          <h1 className="text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Faster diagnostics.
            <br />
            Faster repairs.
            <br />
            Powered by AI.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-white/75">
            Expert diagnostics, repair, maintenance and technical advisory for
            medical devices, electronic boards and general electronics, from a
            Biomedical &amp; Clinical Engineer with 18+ years of experience.
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="rounded-lg bg-brand-bright px-6 py-4 font-semibold text-ink transition-colors hover:bg-white"
            >
              Book a Free Discovery Call
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-white/30 px-6 py-4 font-semibold text-white transition-colors hover:border-white"
            >
              Explore Services
            </Link>
          </div>

          <p className="text-sm text-white/55">
            Free, no obligation. Pricing is discussed on the call.
          </p>
        </div>

        <div className="min-w-0 flex-[1_1_400px] rounded-2xl border border-line-dark bg-ink-2/70 p-7 shadow-2xl shadow-black/40">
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
                className="flex items-center justify-between gap-3 rounded-xl bg-ink px-4.5 py-4"
              >
                <div>
                  <p className="font-semibold">
                    {i + 1} · {step.title}
                  </p>
                  <p className="mt-1 text-sm text-white/60">{step.detail}</p>
                </div>
                <span
                  className={`shrink-0 text-xs font-semibold ${step.ai ? "text-brand-bright" : "text-white"}`}
                >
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
