import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

const [emailUser, emailDomain] = site.email.split("@");

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send Concept Engineering an inquiry about your medical devices, electronic boards, or general electronics, and request a free discovery call.",
};

const methods = [
  {
    label: "Email",
    value: (
      <>
        {emailUser}@<wbr />
        {emailDomain}
      </>
    ),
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
        intro="Tell us about your equipment and what you need. Edward will review your inquiry and get back to you to arrange a free discovery call."
      />

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div id="inquiry" className="min-w-0 scroll-mt-28">
          <h2 className="text-3xl font-bold tracking-tight">Send an inquiry</h2>
          <p className="mt-3 text-lg text-body">
            The more detail you share, the faster Edward can help.
          </p>
          <div className="mt-10">
            <InquiryForm />
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <h2 className="text-lg font-semibold">Other ways to reach us</h2>
          {methods.map(({ label, value, href, icon: Icon }) => (
            <div
              key={label}
              className="card-hover flex min-w-0 items-start gap-4 rounded-2xl border border-line p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-mist">
                <Icon
                  className="size-5 text-brand"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
                  {label}
                </h3>
                {href ? (
                  <a
                    href={href}
                    className="mt-1 block text-[15px] font-semibold wrap-anywhere hover:text-brand-deep"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-[15px] font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
        </aside>
      </section>
    </main>
  );
}
