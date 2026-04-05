import {
  Bot,
  Code2,
  Stethoscope,
  Database,
  MessagesSquare,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  Bot,
  Code2,
  Stethoscope,
  Database,
  MessagesSquare,
  LifeBuoy,
};

export function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="container-prose">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
            Services
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 text-balance sm:text-4xl lg:text-5xl">
            Partner with a senior team that's been shipping enterprise software since 2005.
          </h2>
          <p className="mt-4 text-slate-600">
            We work as an AI-native software partner — from first MoU to
            production-grade slice to scaled, monitored systems.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Bot;
            return (
              <div
                key={s.slug}
                className="group rounded-2xl border border-navy-100 bg-surface p-7 transition-all duration-300 hover:border-electric-300 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
