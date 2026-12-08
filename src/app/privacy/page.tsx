import type { Metadata } from "next";
import { LegalContent } from "@/components/legal-content";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Concept Engineering collects, uses, and protects the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Privacy policy"
        intro="How we collect, use, and protect the information you share with us."
      />

      <LegalContent updated="December 7, 2026">
        <h2>Who we are</h2>
        <p>
          Concept Engineering provides diagnostics, repair, maintenance,
          consulting, training, technical advisory, and cybersecurity services
          from {site.location}. In this policy, &ldquo;we&rdquo; and
          &ldquo;us&rdquo; mean Concept Engineering.
        </p>

        <h2>Information we collect</h2>
        <p>We only collect information you choose to give us, such as:</p>
        <ul>
          <li>Your name, company, email address, and phone number</li>
          <li>
            Details about your equipment and the problem you need help with
          </li>
          <li>
            How urgent your request is and how you would like to be contacted
          </li>
          <li>Anything else you include in a form, email, or phone call</li>
        </ul>
        <p>
          Like most websites, our hosting provider may also record basic
          technical information, such as your IP address and browser type, to
          keep the site secure and running. We do not use advertising cookies.
        </p>

        <h2>Cookies</h2>
        <p>
          This website does not use advertising, analytics, or tracking cookies,
          and we do not track you across other websites.
        </p>
        <p>
          Our contact form uses Cloudflare Turnstile to block spam. To tell
          people from bots, Turnstile may store a small security cookie or
          similar data in your browser. It is strictly necessary for the form to
          work and is not used for advertising. You can learn more in{" "}
          <a
            href="https://www.cloudflare.com/turnstile-privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cloudflare&apos;s Turnstile privacy notice
          </a>
          .
        </p>
        <p>
          If we add analytics or other optional cookies in the future, we will
          update this policy and ask for your consent where the law requires it.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>To respond to your inquiry and schedule discovery calls</li>
          <li>To provide, quote for, and follow up on our services</li>
          <li>
            To send you emails related to your inquiry or our work for you
          </li>
          <li>To meet our legal and accounting obligations</li>
        </ul>
        <p>We do not sell or rent your personal information.</p>

        <h2>Who we share it with</h2>
        <p>
          We use a small number of trusted service providers to run this website
          and our business, including website hosting, spam protection, email
          delivery, and business email. They only process your information to
          provide those services to us. We may also share information if the law
          requires it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your information for as long as we need it to respond to you,
          provide our services, and keep accurate business records.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to see, correct, or delete the personal information we
          hold about you. Email us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>, and we will respond
          as soon as we can.
        </p>

        <h2>Security</h2>
        <p>
          We take reasonable steps to protect your information. No method of
          sending or storing data online is completely secure, so we cannot
          guarantee absolute security.
        </p>

        <h2>Children</h2>
        <p>
          This website is intended for businesses and adults. We do not
          knowingly collect information from children.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top of
          this page shows when it last changed.
        </p>

        <h2>Contact us</h2>
        <p>
          Questions about this policy? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </LegalContent>
    </main>
  );
}
