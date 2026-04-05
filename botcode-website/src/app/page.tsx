import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Stats } from "@/components/sections/Stats";
import { Timeline } from "@/components/sections/Timeline";
import { CurrentProducts } from "@/components/sections/CurrentProducts";
import { ProductHeritage } from "@/components/sections/ProductHeritage";
import { Services } from "@/components/sections/Services";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { PressAwards } from "@/components/sections/PressAwards";
import { Industries } from "@/components/sections/Industries";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustStrip />
        <Stats />
        <Timeline />
        <CurrentProducts />
        <ProductHeritage />
        <Services />
        <FounderSpotlight />
        <PressAwards />
        <Industries />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
