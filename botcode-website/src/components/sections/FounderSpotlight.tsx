import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";

const credentials = [
  "MS, Orthopaedic Surgery",
  "DNB, General Surgery — Sri Ramachandra Medical College",
  "Ex-Senior Registrar, Apollo Hospitals",
  "Ex-Professor of Orthopaedics, Sree Balaji Medical College",
  "Co-initiator, Medical Computer Society of India",
];

export function FounderSpotlight() {
  return (
    <section id="founder" className="bg-navy-900 py-24 text-white">
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/jagdish.jpg"
                alt="Dr. Jagdish Devarajan, Founder & CEO of BotCode"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
              Leadership
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-balance text-white sm:text-4xl lg:text-5xl">
              A surgeon who learned to code — then built a software company.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-100/85">
              "An orthopedic surgeon turned tech entrepreneur, building
              AI-powered systems that simplify complexity and scale impact —
              especially in healthcare."
            </p>
            <p className="mt-4 text-navy-100/75">
              Dr. Jagdish Devarajan founded BotCode in 2005 in Chennai. For two
              decades he has bridged clinical medicine and enterprise
              engineering, leading a team that ships software for Fortune 500
              innovators and is now focused on AI-native products for
              healthcare and education.
            </p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {credentials.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2 text-sm text-navy-100/80"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="https://in.linkedin.com/in/jagdishdevarajan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-all hover:bg-navy-50"
              >
                Read the full story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
