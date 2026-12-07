"use client";

import { useState } from "react";
import { FaqSection } from "./FaqSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { HowWeWorkSection } from "./HowWeWorkSection";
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
      <OpeningPreloader onComplete={() => setIntroReady(true)} />
      <Navbar />
      <main>
        <HeroSection
          hasMp4={hasHeroMp4}
          hasWebm={hasHeroWebm}
          introReady={introReady}
        />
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
