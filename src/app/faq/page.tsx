import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqList } from "@/components/faq-list";
import { PageHeader } from "@/components/page-header";
import { aiFaqs, generalFaqs, serviceFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Concept Engineering's services, AI-assisted diagnostics, pricing, and the free discovery call.",
};

const groups = [
  { id: "general", title: "General", faqs: generalFaqs },
  { id: "services", title: "Services", faqs: serviceFaqs },
  { id: "ai-diagnostics", title: "AI diagnostics", faqs: aiFaqs },
];

export default function FaqPage() {
  return (
    <main>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered"
        intro="If something is not covered here, a free discovery call is the quickest way to get a straight answer."
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pt-20">
        <nav
          aria-label="FAQ topics"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
            Topics
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="block rounded-full border border-line px-4 py-2 font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand-deep lg:rounded-lg lg:border-transparent lg:px-3 lg:hover:border-transparent lg:hover:bg-mist"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-14">
          {groups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="reveal scroll-mt-28"
            >
              <h2
                id={`${group.id}-heading`}
                className="mb-5 text-2xl font-bold tracking-tight"
              >
                {group.title}
              </h2>
              <FaqList faqs={group.faqs} />
            </section>
          ))}
        </div>
      </div>

      <ClosingCta
        title="Still have a question?"
        text="Request a free discovery call and ask it directly. No obligation, no sales pitch."
      />
    </main>
  );
}
