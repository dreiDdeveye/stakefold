import { FeatureGrid } from "@/components/FeatureGrid";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { TechnicalSection } from "@/components/TechnicalSection";
import { WhatIsSection } from "@/components/WhatIsSection";

export default function Home() {
  return (
    <main id="main-content">
      <Navbar />
      <Hero />
      <FeatureGrid />
      <WhatIsSection />
      <HowItWorks />
      <TechnicalSection />
      <FinalCta />
      <Footer />
    </main>
  );
}
