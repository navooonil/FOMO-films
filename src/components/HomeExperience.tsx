"use client";

import { useState } from "react";
import { FaqSection } from "./FaqSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { HowWeWorkSection } from "./HowWeWorkSection";
import { LogosStrip } from "./LogosStrip";
import { Navbar } from "./Navbar";
import { NumbersStrip } from "./NumbersStrip";
import { OpeningPreloader } from "./OpeningPreloader";
import { ServicesSection } from "./ServicesSection";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { WorkSection } from "./WorkSection";

interface HomeExperienceProps {
  hasHeroMp4: boolean;
  hasHeroWebm: boolean;
  availableServiceVideos: boolean[];
  availableShortVideos: boolean[];
  availableLongVideos: boolean[];
}

/**
 * Full FOMO Films experience:
 * SD-Card Opening Loader -> Hero -> Logos -> Numbers -> Work (Short + Long Form)
 * -> Services (3 interactive stages) -> How we work -> FAQ -> Footer.
 */
export function HomeExperience({
  hasHeroMp4,
  hasHeroWebm,
  availableServiceVideos,
  availableShortVideos,
  availableLongVideos,
}: HomeExperienceProps) {
  const [introReady, setIntroReady] = useState(false);

  return (
    <SmoothScrollProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#030303] focus:outline-2 focus:outline-offset-2 focus:outline-[#FF3B30]"
      >
        Skip to content
      </a>
      <OpeningPreloader onComplete={() => setIntroReady(true)} />
      <Navbar />
      <main id="main-content">
        <HeroSection
          hasMp4={hasHeroMp4}
          hasWebm={hasHeroWebm}
          introReady={introReady}
        />
        <LogosStrip />
        <NumbersStrip />
        <WorkSection
          availableShortVideos={availableShortVideos}
          availableLongVideos={availableLongVideos}
        />
        <ServicesSection availableServiceVideos={availableServiceVideos} />
        <HowWeWorkSection />
        <FaqSection />
      </main>
      <FooterSection />
    </SmoothScrollProvider>
  );
}
