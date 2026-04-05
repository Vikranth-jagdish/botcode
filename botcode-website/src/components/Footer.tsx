import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100/80">
      <div className="container-prose py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/BotCodeLogo.png"
                alt="BotCode"
                width={160}
                height={40}
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-navy-100/70">
              AI-native enterprise software, engineered with 20 years of
              software craft. Trusted by Fortune 500 innovators since 2005.
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-navy-100/70">
              DevaDropa, No 7, Krishna Street
              <br />
              Nungambakkam, Chennai 600 034
              <br />
              Tamil Nadu, India
              <br />
              <a
                href="mailto:admin@botcode.com"
                className="mt-2 inline-block text-electric-400 hover:text-electric-300"
              >
                admin@botcode.com
              </a>
            </address>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Products
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products#${p.slug}`}
                    className="hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href="/#services" className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#history" className="hover:text-white">
                  Our History
                </Link>
              </li>
              <li>
                <Link href="/#founder" className="hover:text-white">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/#press" className="hover:text-white">
                  Press & Awards
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-navy-100/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} BotCode. All rights reserved.
            Established 2005 · Chennai, India.
          </p>
          <p className="font-mono uppercase tracking-[0.18em]">
            Enterprise AI since 2005
          </p>
        </div>
      </div>
    </footer>
  );
}
