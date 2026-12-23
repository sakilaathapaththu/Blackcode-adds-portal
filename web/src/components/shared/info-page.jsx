/** Shared layout of the About, Privacy and Terms pages. */
export function InfoHero({ title, intro }) {
  return (
    <div className="border-b-4 border-brand-yellow bg-brand-navy text-white">
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-white/75">{intro}</p>
      </div>
    </div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 rounded-xl border bg-card p-6 md:p-8">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function InfoBody({ children }) {
  return <div className="mx-auto grid max-w-4xl gap-5 px-4 py-10">{children}</div>;
}
