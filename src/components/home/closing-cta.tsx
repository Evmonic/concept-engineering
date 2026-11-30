import Link from "next/link";

export function ClosingCta() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="bg-hero flex flex-wrap items-center justify-between gap-8 rounded-3xl px-8 py-14 text-white sm:px-12 sm:py-16">
        <div className="min-w-0 flex-[1_1_520px]">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Not sure what you need?
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-white/75">
            Book a free discovery call to talk through your equipment, your
            timeline and pricing.
          </p>
        </div>
        <Link
          href="/book"
          className="rounded-lg bg-brand-bright px-7 py-4 text-lg font-semibold text-ink transition-colors hover:bg-white"
        >
          Book a Free Discovery Call
        </Link>
      </div>
    </section>
  );
}
