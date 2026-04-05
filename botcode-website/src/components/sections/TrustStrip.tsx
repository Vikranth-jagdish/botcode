import Image from "next/image";

const clientLogos = [
  { id: "abbott", src: "/logos/clients/abbott.webp", alt: "Abbott Laboratories" },
  { id: "abbvie", src: "/logos/clients/abbvie.webp", alt: "AbbVie" },
  { id: "ebay", src: "/logos/clients/ebay.webp", alt: "eBay" },
  { id: "meredith", src: "/logos/clients/meredith.webp", alt: "Meredith Corporation" },
  { id: "monster", src: "/logos/clients/monster.webp", alt: "Monster" },
  { id: "ucla", src: "/logos/clients/ucla.webp", alt: "UCLA" },
  { id: "iowa", src: "/logos/clients/iowa.webp", alt: "University of Iowa" },
  { id: "hodes", src: "/logos/clients/hodes.webp", alt: "Bernard Hodes Group" },
  { id: "findly", src: "/logos/clients/findly.webp", alt: "Findly" },
  { id: "belly", src: "/logos/clients/belly.webp", alt: "Belly" },
  { id: "illico", src: "/logos/clients/illico.webp", alt: "Illico Hodes" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-navy-100 bg-white py-12">
      <div className="container-prose">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Trusted by Fortune 500 innovators in travel, retail and social media
        </p>
        <div className="mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11">
          {clientLogos.map((logo) => (
            <div
              key={logo.id}
              className="relative h-10 w-full grayscale opacity-70 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(max-width: 768px) 25vw, 10vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
