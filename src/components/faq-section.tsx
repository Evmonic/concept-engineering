import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faqs";

type FaqSectionProps = {
  faqs: Faq[];
  title?: string;
};

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl px-6 pt-8"
    >
      <h2
        id="faq-heading"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown
                className="size-5 shrink-0 text-brand transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 leading-relaxed text-body">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
