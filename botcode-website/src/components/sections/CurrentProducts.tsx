import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";

export function CurrentProducts() {
  return (
    <section id="products" className="bg-white py-24">
      <div className="container-prose">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
              Products
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 text-balance sm:text-4xl lg:text-5xl">
              AI-native products, built on two decades of enterprise software.
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            Each product solves a specific, high-value problem in healthcare
            and education — shipped to real customers, in real environments.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products#${p.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-electric-300 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <div className="flex items-center gap-3">
                {p.logoImage ? (
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-navy-50">
                    <Image
                      src={p.logoImage}
                      alt={`${p.title} logo`}
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-xl">
                    {p.icon}
                  </div>
                )}
                {p.category && (
                  <span className="rounded-full bg-electric-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-electric-700">
                    {p.category}
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-navy-900">
                {p.title}
              </h3>
              <p className="mt-2 flex-grow text-sm leading-relaxed text-slate-600">
                {p.description}
              </p>
              <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-electric-700 transition-all group-hover:gap-2">
                Learn more <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
