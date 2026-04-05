import { legacyProducts } from "@/data/legacy-products";

export function ProductHeritage() {
  return (
    <section className="bg-surface py-20">
      <div className="container-prose">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
            Product Heritage
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 text-balance sm:text-4xl">
            Platforms and ventures we've shipped along the way.
          </h2>
          <p className="mt-4 text-slate-600">
            BotCode's longevity isn't a slide — it's a portfolio. These are
            some of the products and partner platforms we've built over the
            last two decades.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {legacyProducts.map((lp) => (
            <div
              key={lp.title}
              className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
            >
              <div className="font-mono text-xs font-semibold text-electric-700">
                {lp.era}
              </div>
              <h3 className="mt-1 text-base font-semibold text-navy-900">
                {lp.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
