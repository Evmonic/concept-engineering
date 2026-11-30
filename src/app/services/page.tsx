import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { PageHeader } from "@/components/page-header";
import { ServiceList } from "@/components/services/service-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Diagnostics, repair, maintenance, consulting, training and technical advisory for medical devices, electronic boards and general electronics.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Diagnostics, repair and support for critical equipment"
        intro="One engineer delivers every service, supported by AI-assisted diagnostics. Pricing is discussed on the free discovery call."
      />
      <ServiceList />
      <ClosingCta
        title="Tell us what's failing."
        text="A short conversation is usually enough to understand what you need and what it will cost. The call is free, with no obligation."
      />
    </main>
  );
}
