const stats = [
  { value: "20+", label: "Years building enterprise software" },
  { value: "Fortune 500", label: "Clients served across industries" },
  { value: "4", label: "Continents — NA · EU · ME · Asia" },
  { value: "5+", label: "Active AI-native products" },
];

export function Stats() {
  return (
    <section className="bg-navy-900 py-20 text-white">
      <div className="container-prose">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
            Two decades of shipping the software enterprises trust.
          </h2>
          <p className="mt-4 text-navy-100/80">
            BotCode has quietly powered enterprise software for leading brands
            since 2005 — and is now building the agentic AI layer on top.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-semibold text-white sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-navy-100/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
