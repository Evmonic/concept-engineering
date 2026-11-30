"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { equipment } from "@/lib/equipment";
import { services } from "@/lib/services";

const tabs = [
  { slug: "all", title: "All equipment" },
  ...equipment.map(({ slug, title }) => ({ slug, title })),
];

const equipmentTitle = Object.fromEntries(
  equipment.map((e) => [e.slug, e.title]),
);

export function ServiceList() {
  const [filter, setFilter] = useState("all");
  const visible =
    filter === "all"
      ? services
      : services.filter((s) => s.equipment.includes(filter));

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div
        role="group"
        aria-label="Filter services by equipment"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const active = filter === tab.slug;
          return (
            <button
              key={tab.slug}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.slug)}
              className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line text-ink hover:border-brand"
              }`}
            >
              {tab.title}
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {visible.map(
          ({
            slug,
            title,
            description,
            included,
            audience,
            equipment: tags,
            icon: Icon,
          }) => (
            <section
              key={slug}
              id={slug}
              aria-labelledby={`${slug}-heading`}
              className="scroll-mt-28 rounded-2xl border border-line p-8 md:p-10"
            >
              <div className="flex flex-wrap gap-10">
                <div className="min-w-0 flex-[1_1_420px]">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-mist">
                    <Icon
                      className="size-6 text-brand"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>

                  <h2
                    id={`${slug}-heading`}
                    className="mt-5 text-2xl font-bold sm:text-3xl"
                  >
                    {title}
                  </h2>

                  <ul
                    className="mt-3 flex flex-wrap gap-2"
                    aria-label="Equipment types"
                  >
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-brand-deep"
                      >
                        {equipmentTitle[tag]}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-lg leading-relaxed text-body">
                    {description}
                  </p>

                  <p className="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-brand-deep">
                    {"Who it's for"}
                  </p>
                  <p className="mt-2 leading-relaxed text-body">{audience}</p>
                </div>

                <div className="min-w-0 flex-[1_1_300px] rounded-xl bg-mist p-6">
                  <h3 className="font-semibold">{"What's included"}</h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {included.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check
                          className="mt-0.5 size-5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/book"
                    className="mt-6 inline-flex rounded-lg bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-deeper"
                  >
                    Book a Free Discovery Call
                  </Link>
                </div>
              </div>
            </section>
          ),
        )}
      </div>
    </div>
  );
}
