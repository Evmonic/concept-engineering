import Link from "next/link";
import { services } from "@/lib/services";

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
        Services
      </p>
      <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        Over 15 years of experience applied to your diagnostics, repair, and
        everything after
      </h2>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ slug, title, summary, icon: Icon }) => (
          <article
            key={slug}
            className="reveal card-hover group flex flex-col gap-3 rounded-2xl border border-line p-7"
          >
            <Icon
              className="size-7 text-brand transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="leading-relaxed text-body">{summary}</p>
            <Link
              href={`/services#${slug}`}
              className="group/link mt-auto pt-2 font-semibold text-brand-deep hover:text-brand-deeper"
            >
              Learn more{" "}
              <span
                aria-hidden="true"
                className="inline-block transition-transform group-hover/link:translate-x-1"
              >
                →
              </span>
              <span className="sr-only"> about {title}</span>
            </Link>
          </article>
        ))}

        <article className="reveal card-hover flex flex-col gap-3 rounded-2xl border border-ink bg-ink p-7 text-white">
          <h3 className="text-xl font-semibold">
            Not sure which service you need?
          </h3>
          <p className="leading-relaxed text-white/75">
            Describe the problem, and Edward will point you in the right
            direction.
          </p>
          <Link
            href="/contact#inquiry"
            className="group/link mt-auto pt-2 font-semibold text-brand-bright hover:text-white"
          >
            Request a free discovery call{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover/link:translate-x-1"
            >
              →
            </span>
          </Link>
        </article>
      </div>
    </section>
  );
}
