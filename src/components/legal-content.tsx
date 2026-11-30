type LegalContentProps = {
  updated: string;
  children: React.ReactNode;
};

export function LegalContent({ updated, children }: LegalContentProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm text-body">Last updated: {updated}</p>
      <div className="mt-6 text-lg leading-relaxed text-body [&_a]:font-semibold [&_a]:text-brand-deep [&_a:hover]:text-brand-deeper [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}
