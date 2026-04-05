const industries = [
  "Healthcare",
  "Pharma",
  "Education",
  "Human Resources",
  "Travel",
  "Retail",
  "Social Media",
];

export function Industries() {
  return (
    <section className="bg-white py-16">
      <div className="container-prose text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
          Industries Served
        </div>
        <h2 className="mt-3 font-display text-2xl font-semibold text-navy-900 text-balance sm:text-3xl">
          Enterprise delivery across verticals that demand precision.
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {industries.map((i) => (
            <span
              key={i}
              className="rounded-full border border-navy-100 bg-surface px-5 py-2 text-sm font-semibold text-navy-800"
            >
              {i}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
