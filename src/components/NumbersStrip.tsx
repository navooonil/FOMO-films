"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent } from "@/content/siteContent";

const STAT_ACCENTS = ["#FF3B30", "#E89B54", "#F1EBE1"] as const;

/**
 * Compact 3-column interactive "Numbers" band beneath the Hero:
 * Smooth scroll count-up with warm tungsten / crimson hover highlights.
 */
export function NumbersStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    siteContent.numbers.map((item) => item.value)
  );
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    setCounts(siteContent.numbers.map(() => 0));

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const state = { progress: 0 };
      gsap.to(state, {
        progress: 1,
        duration: 1.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          setCounts(
            siteContent.numbers.map((item) =>
              Math.round(item.value * state.progress)
            )
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Numbers"
      className="w-full border-y border-white/10 bg-[#030303] text-white"
    >
      <div className="mx-auto w-full max-w-[1240px] border-x border-dashed border-white/[0.08] px-6 sm:px-10">
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {siteContent.numbers.map((stat, idx) => {
            const accent = STAT_ACCENTS[idx % STAT_ACCENTS.length];
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={stat.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex items-baseline justify-between gap-4 py-7 transition-colors duration-300 hover:bg-white/[0.02] sm:flex-col sm:items-start sm:gap-2 sm:px-8 sm:py-9 first:sm:pl-0 last:sm:pr-0"
              >
                <span className="text-3xl font-bold tracking-[-0.04em] text-white tabular-nums sm:text-5xl">
                  {counts[idx]}
                  {stat.unit ?? ""}
                  <span style={{ color: accent }}>+</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 transition-colors duration-300">
                  {stat.label}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-300"
                  style={{
                    backgroundColor: accent,
                    transform: isHovered ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
