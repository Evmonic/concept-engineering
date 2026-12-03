import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail, Phone } from "lucide-react";
import { ClosingCta } from "@/components/home/closing-cta";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Concept Engineering is led by Edward Kwaw Newton, a Biomedical and Clinical Engineer and cybersecurity specialist who works directly with every client.",
};

const focusAreas = [
  "Medical device diagnostics and repair",
  "Board-level and component-level electronics",
  "Installation and maintenance",
  "Connected medical device security",
];

const advantages = [
  {
    title: "Direct communication",
    text: "You speak with the engineer doing the work, not a coordinator.",
  },
  {
    title: "Personal accountability",
    text: "One person owns both the diagnosis and the outcome.",
  },
  {
    title: "Flexibility",
    text: "Scope and approach can change quickly as your equipment needs change.",
  },
  {
    title: "No handoffs",
    text: "Nothing gets lost between departments, vendors, or shifts.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="A biomedical and clinical engineer, working directly with you"
        intro="Concept Engineering exists to get critical equipment diagnosed, repaired, and back in service faster, by combining engineering expertise with AI-powered tools."
      />

      {/* Founder */}
      <section className="mx-auto flex max-w-6xl flex-wrap items-start gap-12 px-6 py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
            Founder
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Edward Kwaw Newton
          </h2>
          <p className="mt-2 font-medium text-brand-deep">
            Biomedical &amp; Clinical Engineer · Cybersecurity Specialist
          </p>
          <div className="mt-5 flex flex-col gap-4 text-lg leading-relaxed text-body">
            <p>
              Edward is a Biomedical and Clinical Engineer with over 15 years of
              hands-on experience in medical devices, electronics engineering,
              and healthcare technology management. His expertise covers medical
              equipment installation, maintenance, troubleshooting, and
              technical solutions that improve equipment reliability,
              operational efficiency, and patient safety.
            </p>
            <p>
              He is also a cybersecurity specialist, with a particular focus on
              securing connected medical devices and healthcare information
              systems. By bringing biomedical engineering, electronics, and
              cybersecurity together, he delivers technology solutions that are
              safe, secure, reliable, and sustainable.
            </p>
          </div>
        </div>

        <aside className="reveal min-w-0 flex-[1_1_340px] rounded-2xl bg-ink p-8 text-white">
          <h3 className="text-lg font-semibold">Work with Edward directly</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {focusAreas.map((area) => (
              <li key={area} className="flex gap-3">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-brand-bright"
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 border-t border-line-dark pt-6">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 text-white/80 hover:text-white"
            >
              <Mail className="size-5 text-brand-bright" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 text-white/80 hover:text-white"
            >
              <Phone className="size-5 text-brand-bright" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </aside>
      </section>

      {/* Founder's story */}
      <section className="bg-mist">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            The founder&apos;s story
          </h2>
          <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-body">
            <p>
              Edward holds a Master&apos;s degree and has spent over 15 years
              installing, diagnosing, repairing, maintaining, and advising on
              critical medical and electronic equipment.
            </p>
            <p>
              Over that time, one thing stood out: diagnosis is usually the
              slowest part of a repair. The delay rarely comes from a lack of
              skill. It comes from gathering evidence and tracking down the root
              cause.
            </p>
            <p>
              Concept Engineering combines that experience with AI and workflow
              automation. The repetitive diagnostic work moves faster, while
              every judgment call stays with an experienced engineer.
            </p>
          </div>
        </div>
      </section>

      {/* Why one person */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Why one person is an advantage
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <div
              key={a.title}
              className="reveal card-hover rounded-2xl border border-line p-7"
            >
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-6">
        <figure className="reveal rounded-3xl bg-ink px-8 py-14 text-white sm:px-14">
          <figcaption className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-bright">
            Mission
          </figcaption>
          <blockquote className="mt-4 max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">
            To get critical equipment diagnosed, repaired, and back in service
            faster by combining engineering expertise with AI-powered tools.
          </blockquote>
          <Link
            href="/contact#inquiry"
            className="mt-8 inline-flex rounded-lg bg-brand-bright px-6 py-4 font-semibold text-ink button-lift hover:bg-white"
          >
            Request a free discovery call
          </Link>
        </figure>
      </section>

      <ClosingCta
        title="Work directly with your engineer."
        text="Request a free call to talk through your equipment with the person who will actually do the work. No obligation."
      />
    </main>
  );
}
