import Link from "next/link";
import { services } from "@/lib/services";

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
        Services
      </p>
      <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        Nearly two decades of experience applied to your diagnostics, repair,
        and everything after
      </h2>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ slug, title, summary, icon: Icon }) => (
          <article
            key={slug}
            className="flex flex-col gap-3 rounded-2xl border border-line p-7 transition-colors hover:border-brand"
          >
            <Icon
              className="size-7 text-brand"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="leading-relaxed text-body">{summary}</p>
            <Link
              href={`/services#${slug}`}
              className="mt-auto pt-2 font-semibold text-brand-deep hover:text-brand-deeper"
            >
              Learn more <span aria-hidden="true">→</span>
              <span className="sr-only"> about {title}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
