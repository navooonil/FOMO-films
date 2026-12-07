"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered } from "@/lib/gsap";

/**
 * Provides silky Lenis smooth scrolling synchronized with GSAP ScrollTrigger
 * and a top hairline scroll-progress indicator across the full experience.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateProgressBar = () => {
      if (!progressRef.current) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener("scroll", updateProgressBar, { passive: true });
    updateProgressBar();

    if (reducedMotion) {
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener("scroll", updateProgressBar);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateProgressBar();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("scroll", updateProgressBar);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#FF3B30] via-[#E89B54] to-[#F1EBE1] will-change-transform"
        />
      </div>
      {children}
    </>
  );
}
