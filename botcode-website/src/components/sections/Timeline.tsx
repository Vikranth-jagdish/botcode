"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { milestones } from "@/data/history";

export function Timeline() {
  return (
    <section id="history" className="bg-surface py-24">
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
                Our History
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 text-balance sm:text-4xl lg:text-5xl">
                Two decades of building software that ships.
              </h2>
              <p className="mt-5 text-slate-600">
                BotCode began in 2005 in Chennai as a data-bot company serving
                Fortune 500 innovators. Through the Web 2.0 era, the rise of
                conversational commerce, and today's agentic AI wave, the
                constant has been the same: engineering quality and long-term
                customer relationships.
              </p>
              <div className="mt-8 overflow-hidden rounded-2xl border border-navy-100 shadow-lg">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/history-timeline.jpg"
                    alt="BotCode company growth and evolution over two decades"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-10 border-l-2 border-navy-100 pl-8">
              {milestones.map((m, idx) => (
                <motion.li
                  key={`${m.year}-${idx}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[41px] top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-electric-600 bg-white"
                  >
                    <span className="h-2 w-2 rounded-full bg-electric-600" />
                  </span>
                  <div className="flex items-center gap-3">
                    <time className="font-mono text-sm font-semibold text-electric-700">
                      {m.year}
                    </time>
                    {m.tag && (
                      <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-navy-700">
                        {m.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-navy-900">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {m.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
