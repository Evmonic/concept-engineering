import type { Metadata } from "next";
import Link from "next/link";
import { Activity, Check, Clock, FastForward, Wrench } from "lucide-react";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqSection } from "@/components/faq-section";
import { PageHeader } from "@/components/page-header";
import { aiFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "AI-powered diagnostics",
  description:
    "How AI and workflow automation make diagnostics faster and more consistent for medical devices and electronics, with every finding reviewed by an experienced engineer.",
};

const benefits = [
  {
    title: "Less downtime",
    text: "Equipment spends less time waiting for a verdict.",
    icon: Clock,
  },
  {
    title: "Quicker turnaround",
    text: "Automation removes repetitive fault-finding steps.",
    icon: FastForward,
  },
  {
    title: "Data-driven insights",
    text: "Consistent findings make repeat faults easier to spot.",
    icon: Activity,
  },
  {
    title: "Faster repair and maintenance",
    text: "Clear findings mean repairs are planned, not guessed.",
    icon: Wrench,
  },
];

const steps = [
  {
    title: "Intake and symptom capture",
    text: "Equipment details, history, and symptoms are recorded in a consistent structure.",
  },
  {
    title: "AI-assisted analysis",
    text: "Automated workflows compare the evidence and narrow down the likely fault paths.",
  },
  {
    title: "Expert review",
    text: "A Biomedical & Clinical Engineer reviews the analysis and confirms the root cause.",
  },
  {
    title: "Repair plan and report",
    text: "You get a clear explanation of the failure, the next steps, and how to prevent it happening again.",
  },
];

const safeguards = [
  "Structured evidence rather than assumptions",
  "Every finding reviewed by an engineer",
  "Repair decisions grounded in clinical context",
  "A written summary you can keep",
];

export default function AiDiagnosticsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="AI-powered diagnostics"
        title="Fault-finding that starts sooner and finishes faster"
        intro="AI and workflow automation handle the repetitive parts of diagnostics. Engineering judgment decides what the results mean."
      >
        <Link
          href="/contact#inquiry"
          className="inline-flex rounded-lg bg-brand-bright px-6 py-4 font-semibold text-ink button-lift hover:bg-white"
        >
          Request a free discovery call
        </Link>
      </PageHeader>

      {/* Why it is faster */}
      <section className="mx-auto flex max-w-6xl flex-wrap gap-14 px-6 py-24">
        <div className="min-w-0 flex-[1_1_400px]">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
            Why it is faster
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Diagnostics is usually the slowest part of a repair.
          </h2>
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5 text-lg leading-relaxed text-body">
          <p>
            Most of the time a repair takes is spent working out what is wrong:
            gathering symptoms, testing ideas, and ruling out causes one by one.
          </p>
          <p>
            AI and automation make that stage faster and more consistent. Every
            job gets the same structured questions, the evidence is compared
            against known failure patterns, and the reasoning is recorded so it
            can be reviewed. The result is an earlier diagnosis and equipment
            back in service sooner.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, text, icon: Icon }) => (
            <div
              key={title}
              className="reveal card-hover group flex flex-col gap-3 rounded-2xl border border-line p-7"
            >
              <Icon
                className="size-7 text-brand transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
            The process
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            How a diagnostic runs, step by step
          </h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="reveal card-hover flex flex-col gap-3 rounded-2xl border border-transparent bg-white p-7"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-ink font-bold text-brand-bright">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Human oversight */}
      <section className="mx-auto flex max-w-6xl flex-wrap items-start gap-14 px-6 py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            AI supports the engineering. It does not replace it.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-body">
            Automation narrows the options. An engineer with over 15 years of
            experience decides what the findings mean, whether equipment is safe
            to return to service, and which repair is right.
          </p>
        </div>
        <ul className="reveal flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-2xl bg-ink p-8 text-white">
          {safeguards.map((item) => (
            <li key={item} className="flex gap-3">
              <Check
                className="mt-0.5 size-5 shrink-0 text-brand-bright"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection faqs={aiFaqs} />

      <ClosingCta
        title="See how it applies to your equipment."
        text="Bring your symptoms, equipment type, and timeline to a free call. No obligation."
      />
    </main>
  );
}
