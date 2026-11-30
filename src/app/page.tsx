import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center text-white">
      <Image
        src="/brand/logo-mark.png"
        alt="Concept Engineering"
        width={96}
        height={102}
        priority
      />
      <h1 className="text-3xl font-semibold uppercase tracking-wide text-brand-bright">
        Concept Engineering
      </h1>
      <p className="max-w-md text-white/70">
        Faster diagnostics. Faster repairs. Powered by AI.
      </p>
    </main>
  );
}
