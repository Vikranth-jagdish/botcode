"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { ChevronDown, Menu, X } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const companyLinks = [
  { href: "/about", label: "About BotCode" },
  { href: "/#history", label: "Our History" },
  { href: "/#founder", label: "Leadership" },
  { href: "/#press", label: "Press & Awards" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-navy-100 bg-white/85 backdrop-blur-md shadow-sm"
          : "bg-white/70 backdrop-blur"
      )}
    >
      <div className="container-prose flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center" aria-label="BotCode home">
          <Image
            src="/BotCodeLogo.png"
            alt="BotCode"
            width={160}
            height={42}
            priority
            className="h-8 w-auto lg:h-10"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <NavigationMenu.Root className="relative" delayDuration={100}>
            <NavigationMenu.List className="flex items-center gap-1">
              {/* Products */}
              <NavigationMenu.Item>
                <NavigationMenu.Trigger className="group inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-600">
                  Products
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 w-[640px] rounded-2xl border border-navy-100 bg-white p-6 shadow-xl">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    {products.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products#${p.slug}`}
                        className="group rounded-xl p-3 transition-colors hover:bg-navy-50"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 text-xl" aria-hidden>
                            {p.icon}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-navy-900 group-hover:text-electric-700">
                              {p.title}
                            </div>
                            <div className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                              {p.description}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-4 text-xs">
                    <span className="text-muted-foreground">
                      Current products powering enterprise AI at BotCode
                    </span>
                    <Link
                      href="/products"
                      className="font-semibold text-electric-700 hover:text-electric-600"
                    >
                      Explore all products →
                    </Link>
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {/* Services */}
              <NavigationMenu.Item>
                <NavigationMenu.Trigger className="group inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-600">
                  Services
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 w-[640px] rounded-2xl border border-navy-100 bg-white p-6 shadow-xl">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={"/#services"}
                        className="group rounded-xl p-3 transition-colors hover:bg-navy-50"
                      >
                        <div className="text-sm font-semibold text-navy-900 group-hover:text-electric-700">
                          {s.title}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                          {s.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {/* Company */}
              <NavigationMenu.Item>
                <NavigationMenu.Trigger className="group inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-600">
                  Company
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 w-[260px] rounded-2xl border border-navy-100 bg-white p-3 shadow-xl">
                  <ul className="space-y-1">
                    {companyLinks.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50 hover:text-electric-700"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              <NavigationMenu.Item>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50 hover:text-navy-900"
                >
                  Contact
                </Link>
              </NavigationMenu.Item>
            </NavigationMenu.List>

            <div className="perspective-[2000px] absolute left-0 top-full flex w-full justify-start">
              <NavigationMenu.Viewport className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            </div>
          </NavigationMenu.Root>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-900 hover:shadow-md"
          >
            Book a Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-navy-800 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <div className="container-prose space-y-6 py-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Products
              </div>
              <ul className="mt-2 space-y-1">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products#${p.slug}`}
                      className="block rounded-md px-2 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
                      onClick={() => setMobileOpen(false)}
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Services
              </div>
              <ul className="mt-2 space-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href="/#services"
                      className="block rounded-md px-2 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Company
              </div>
              <ul className="mt-2 space-y-1">
                {companyLinks.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="block rounded-md px-2 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
                      onClick={() => setMobileOpen(false)}
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full bg-navy-800 px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
