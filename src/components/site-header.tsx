"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
        <Link
          href="/"
          aria-label="Concept Engineering home"
          onClick={close}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={44}
            height={47}
            priority
          />
          <span className="text-base font-semibold uppercase tracking-wide text-brand-deep sm:text-lg">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:text-brand-deep hover:after:scale-x-100 ${
                  active
                    ? "text-brand-deep after:scale-x-100"
                    : "text-ink/80 after:scale-x-0"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#inquiry"
            className="hidden whitespace-nowrap rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white button-lift hover:bg-brand-deeper sm:inline-flex"
          >
            Request a free discovery call
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink xl:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-white xl:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-3 text-base font-medium text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/contact#inquiry"
                onClick={close}
                className="block rounded-lg bg-ink px-5 py-3 text-center font-semibold text-white"
              >
                Request a free discovery call
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
