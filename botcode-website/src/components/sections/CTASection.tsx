import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
      <div className="absolute inset-0 dot-grid opacity-[0.08]" aria-hidden />
      <div className="container-prose relative text-center">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
          Ready to ship enterprise AI with a team that's been building for 20 years?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-navy-100/80">
          Tell us about your problem. We'll show you a production-grade slice —
          not a slide deck.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-lg transition-all hover:bg-navy-50"
          >
            Book a Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="mailto:admin@botcode.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
          >
            admin@botcode.com
          </Link>
        </div>
        <div className="mt-10 text-xs uppercase tracking-[0.18em] text-navy-100/60">
          DevaDropa · No 7, Krishna Street, Nungambakkam · Chennai 600 034 · India
        </div>
      </div>
    </section>
  );
}
