import { FaqList } from "@/components/faq-list";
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
      className="mx-auto w-full max-w-3xl px-6 pt-8"
    >
      <h2
        id="faq-heading"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-8">
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
