import Image from "next/image";
import { Award } from "lucide-react";

const featuredLogos = [
  { id: "edudays", src: "/logos/featured/edudays.webp", alt: "Microsoft EduDays" },
  { id: "tech2018", src: "/logos/featured/tech2018.webp", alt: "Tech 2018" },
  { id: "mgiep", src: "/logos/featured/mgiep.webp", alt: "UNESCO MGIEP" },
  { id: "didac", src: "/logos/featured/didac.webp", alt: "DIDAC India" },
  { id: "eldrok", src: "/logos/featured/eldrok.webp", alt: "ELDROK" },
  { id: "etr", src: "/logos/featured/etr.webp", alt: "ETR" },
  { id: "businessline", src: "/logos/featured/businessline.webp", alt: "The Hindu Business Line" },
  { id: "brainfeed", src: "/logos/featured/brainfeed.webp", alt: "Brainfeed" },
];

export function PressAwards() {
  return (
    <section id="press" className="bg-surface py-24">
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-700">
              Press & Recognition
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 text-balance sm:text-4xl">
              Featured by the industry, recognized for our work.
            </h2>
            <p className="mt-4 text-slate-600">
              BotCode's products and leadership have been featured at leading
              industry forums across education and enterprise technology.
            </p>
            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-700">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-navy-900">
                  Best Innovative Education Product Award
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  Awarded to SchoolSkies by Telangana State Council of Higher
                  Education and ET TECH X, in association with Brainfeed.
                </div>
              </div>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-navy-100 shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/client-partnership.jpg"
                  alt="BotCode business partnership and client collaboration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-6 rounded-2xl border border-navy-100 bg-white p-8 shadow-sm sm:grid-cols-3 md:grid-cols-4">
              {featuredLogos.map((logo) => (
                <div
                  key={logo.id}
                  className="relative h-14 w-full grayscale opacity-80 transition-all hover:grayscale-0 hover:opacity-100"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    sizes="(max-width: 768px) 30vw, 15vw"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
