import type { Metadata } from "next";
import { LegalContent } from "@/components/legal-content";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms that apply when you use the Concept Engineering website.",
};

export default function TermsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Terms of use"
        intro="The terms that apply when you use this website."
      />

      <LegalContent updated="November 30, 2026">
        <h2>About these terms</h2>
        <p>
          These terms apply to your use of the Concept Engineering website. By
          using the site, you agree to them. If you do not agree, please do not
          use the site.
        </p>

        <h2>Using this website</h2>
        <p>
          The content on this website is general information about our services.
          It is not technical advice for your specific equipment, and you should
          not rely on it as such. Please do not misuse the site, for example by
          trying to disrupt it, access it without permission, or submit false
          information through our forms.
        </p>

        <h2>Discovery calls and services</h2>
        <p>
          Discovery calls are free, and there is no obligation to use our
          services afterwards. Any work we carry out, including its scope,
          price, and timeline, is agreed with you separately before it begins.
          Those agreed terms apply to the work itself.
        </p>

        <h2>Accuracy of information</h2>
        <p>
          We work to keep the information on this site accurate and up to date,
          but we cannot guarantee that it is always complete or current. We may
          change the site at any time.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The Concept Engineering name, logo, and the content on this website
          belong to Concept Engineering. You may not copy or reuse them without
          our written permission.
        </p>

        <h2>Links to other websites</h2>
        <p>
          This site may link to other websites. We are not responsible for their
          content or how they handle your information.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, Concept Engineering is not liable for
          any loss or damage arising from your use of this website or from
          relying on its content.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of New Jersey.</p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms from time to time. The date at the top of
          this page shows when they last changed.
        </p>

        <h2>Contact us</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalContent>
    </main>
  );
}
