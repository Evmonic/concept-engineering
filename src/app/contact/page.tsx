import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ClosingCta } from "@/components/home/closing-cta";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Concept Engineering in Collingswood, NJ by email or phone, or book a free discovery call.",
};

const methods = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: site.phone,
    href: site.phoneHref,
    icon: Phone,
  },
  {
    label: "Location",
    value: site.location,
    icon: MapPin,
  },
  ...(site.hours ? [{ label: "Hours", value: site.hours, icon: Clock }] : []),
];

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="The quickest way to get started is a free discovery call. For anything else, you can reach Edward directly."
      />

      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map(({ label, value, href, icon: Icon }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line p-7"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-mist">
                <Icon
                  className="size-6 text-brand"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
                  {label}
                </h2>
                {href ? (
                  <a
                    href={href}
                    className="mt-1 block text-base font-semibold wrap-anywhere hover:text-brand-deep sm:text-lg"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingCta
        title="Prefer to talk it through?"
        text="Book a free discovery call to discuss your equipment, your timeline, and pricing. No obligation."
      />
    </main>
  );
}
