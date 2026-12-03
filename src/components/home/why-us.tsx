const reasons = [
  {
    title: "Clinical expertise",
    detail: "Deep biomedical and clinical engineering background.",
  },
  {
    title: "Faster turnaround",
    detail: "AI and automation remove the slow steps.",
  },
  {
    title: "An accountable expert",
    detail: "The same engineer from first call to finished job.",
  },
  {
    title: "Skills that stay",
    detail: "Training that builds your in-house capability.",
  },
];

const audiences = [
  "Hospitals and clinics",
  "Medical device companies",
  "Healthcare facilities",
  "Electronics manufacturers",
  "Businesses with electronic equipment",
  "Individuals with general electronics",
];

export function WhyUs() {
  return (
    <section className="bg-mist">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-14 px-6 py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Specialized expertise you can reach directly
          </h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="reveal">
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal min-w-0 flex-[1_1_380px] rounded-2xl bg-white p-8">
          <h2 className="text-2xl font-bold">Who we help</h2>
          <ul className="mt-5 flex flex-col gap-3.5">
            {audiences.map((a) => (
              <li key={a} className="flex items-center gap-3">
                <span
                  className="size-2 shrink-0 rounded-full bg-brand"
                  aria-hidden="true"
                />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
