import { equipment } from "@/lib/equipment";

export function EquipmentSection() {
  return (
    <section aria-labelledby="equipment-heading" className="bg-mist">
      <div className="mx-auto max-w-6xl px-6 py-22">
        <h2
          id="equipment-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Equipment we work on
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {equipment.map(({ slug, title, summary, icon: Icon }) => (
            <div
              key={slug}
              className="reveal card-hover group flex flex-col gap-3.5 rounded-2xl border border-transparent bg-white p-8"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-mist transition-colors duration-300 group-hover:bg-brand/10">
                <Icon
                  className="size-6 text-brand"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-body">{summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
