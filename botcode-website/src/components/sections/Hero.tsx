import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" aria-hidden />
      <div className="container-prose relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/70 px-3 py-1 text-xs font-semibold text-navy-800 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-600" />
            Building enterprise AI since 2005
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-navy-900 text-balance sm:text-5xl lg:text-6xl">
            Enterprise AI, engineered with{" "}
            <span className="bg-gradient-to-r from-electric-700 to-navy-800 bg-clip-text text-transparent">
              20 years of software craft.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            BotCode partners with enterprises to ship agentic AI systems that
            don't just understand — they take action. From Fortune 500 data
            operations in 2005 to production healthcare AI today, we build
            software teams bet on.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition-all hover:bg-navy-800 hover:shadow-xl"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition-all hover:border-navy-300 hover:bg-navy-50"
            >
              Explore Products
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-electric-600" />
              Human-in-the-loop assurance
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-electric-600" />
              Fortune 500 clients since 2005
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-electric-600" />
              4 continents served
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-2xl shadow-navy-900/10">
            <Image
              src="/images/hero-enterprise-ai.jpg"
              alt="Enterprise technology and AI innovation at BotCode"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/90 p-4 backdrop-blur">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-700">
                Since 2005
              </div>
              <div className="mt-1 text-sm font-semibold text-navy-900">
                Chennai-based, globally deployed
              </div>
              <div className="mt-0.5 text-xs text-slate-600">
                North America · Europe · Middle East · Asia
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
