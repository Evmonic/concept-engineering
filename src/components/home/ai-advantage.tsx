import Link from "next/link";

const steps = [
  {
    title: "Send an inquiry",
    detail: "Tell us about the equipment and the problem.",
  },
  {
    title: "AI-assisted diagnostics",
    detail: "Automated triage narrows down the likely faults fast.",
  },
  {
    title: "Expert repair or maintenance",
    detail: "An experienced engineer confirms the fault and fixes it.",
  },
  {
    title: "Back in service, faster",
    detail: "Less time out of action for your critical equipment.",
  },
];

export function AiAdvantage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-wrap gap-14 px-6 py-24">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
          The AI advantage
        </p>
        <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Less downtime, because diagnostics start sooner
        </h2>
        <p className="text-lg leading-relaxed text-body">
          AI and workflow automation take on the slow first stage of
          fault-finding: sorting symptoms, logs, and test data. That leaves over
          15 years of engineering judgment for the part that matters: deciding
          what gets repaired and how. Your equipment is back in service sooner.
        </p>
        <Link
          href="/ai-diagnostics"
          className="group/link font-semibold text-brand-deep hover:text-brand-deeper"
        >
          How AI-powered diagnostics work{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform group-hover/link:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>

      <ol className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step.title}
              className="reveal card-hover flex items-start gap-4.5 rounded-xl border border-line px-5.5 py-5"
            >
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-full font-bold ${
                  last ? "bg-brand-bright text-ink" : "bg-ink text-brand-bright"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <p className="text-lg font-semibold">{step.title}</p>
                <p className="mt-1 text-body">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
