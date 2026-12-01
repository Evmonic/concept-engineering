import Image from "next/image";
import Link from "next/link";
import { mainNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-10 px-6 pb-8 pt-16">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/brand/logo-mark.png" alt="" width={44} height={47} />
            <span className="text-lg font-semibold uppercase tracking-wide text-brand-bright">
              {site.name}
            </span>
          </Link>
          <p className="max-w-xs leading-relaxed">
            AI-powered diagnostics, repair, and maintenance for medical devices
            and electronics.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-[0_1_240px] flex-col gap-2.5"
        >
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact#inquiry"
            className="font-semibold text-brand-bright hover:text-white"
          >
            Request a free discovery call
          </Link>
        </nav>

        <address className="flex flex-[0_1_260px] flex-col gap-2.5 not-italic">
          <a href={`mailto:${site.email}`} className="hover:text-white">
            {site.email}
          </a>
          <a href={site.phoneHref} className="hover:text-white">
            {site.phone}
          </a>
          <span>{site.location}</span>
        </address>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 border-t border-line-dark px-6 py-6 text-sm text-white/55">
        <span>© 2026 {site.name}</span>
        <span className="flex gap-5">
          <Link href="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
        </span>
      </div>
    </footer>
  );
}
