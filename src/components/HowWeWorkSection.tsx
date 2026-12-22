"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent } from "@/content/siteContent";

/**
 * Minimal, human-centered "How we work" editorial chapter index:
 * Pure typographic hierarchy (Inter + Instrument Serif italic), architectural hairlines,
 * generous negative space, and smooth accordion chapters across Listen, Brainstorm, Design, Do It.
 */
export function HowWeWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        ".how-row-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            end: "top 32%",
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        ".how-chapter-item",
        { y: 24 },
        {
          y: 0,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top 34%",
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="relative z-40 w-full overflow-hidden border-t border-white/12 bg-[#030303] pb-20 pt-20 text-white md:shadow-[0_-32px_90px_rgba(0,0,0,0.9)] sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col px-6 sm:px-10">
        {/* Minimal Editorial Header */}
        <div className="flex flex-col items-start justify-between gap-6 pb-12 sm:flex-row sm:items-end sm:pb-16">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF3B30]">
              03 · {siteContent.howWeWork.eyebrow}
            </p>
            <h2
              id="how-we-work-heading"
              className="font-display text-5xl font-bold leading-[0.92] tracking-[-0.045em] text-white sm:text-7xl lg:text-[5rem]"
            >
              {siteContent.howWeWork.headingStart}
              <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
                {siteContent.howWeWork.headingAccent}
              </span>
              <span className="text-[#FF3B30]">.</span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-white/65 sm:text-base">
              {siteContent.howWeWork.subcopy}
            </p>
          </div>

          <a
            href={siteContent.howWeWork.ctaHref}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold tracking-tight text-[#030303] transition-transform duration-200 hover:scale-[1.03] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <span>{siteContent.howWeWork.ctaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* 4 Minimal Architectural Editorial Chapters */}
        <div className="flex flex-col">
          {siteContent.howWeWork.steps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <div
                key={step.number}
                className="how-chapter-item relative"
              >
                <div
                  aria-hidden="true"
                  className="how-row-rule h-px w-full origin-left bg-white/15"
                />

                <button
                  type="button"
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  aria-expanded={isActive}
                  className="how-stage-row group w-full cursor-pointer py-7 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF3B30] sm:py-9"
                >
                  <div className="grid grid-cols-12 items-baseline gap-3 sm:gap-4">
                    {/* Left: Editorial Numeral + Quiet Phase Word */}
                    <div className="col-span-2 flex flex-col items-start gap-1 sm:col-span-3 sm:flex-row sm:items-baseline sm:gap-5">
                      <span
                        className={`font-serif text-3xl italic leading-none transition-colors duration-300 sm:text-5xl ${
                          isActive
                            ? "text-[#FF3B30]"
                            : "text-white/45 group-hover:text-white/75"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`hidden font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 sm:inline ${
                          isActive
                            ? "text-white/90"
                            : "text-white/60 group-hover:text-white/80"
                        }`}
                      >
                        {step.tag}
                      </span>
                    </div>

                    {/* Center: Primary Statement */}
                    <div className="col-span-8">
                      <span
                        className={`mb-1 block font-mono text-[9.5px] uppercase tracking-[0.2em] sm:hidden ${
                          isActive ? "text-[#FF3B30]" : "text-white/60"
                        }`}
                      >
                        {step.tag}
                      </span>
                      <h3
                        className={`font-display text-xl font-bold tracking-[-0.03em] transition-all duration-300 sm:text-3xl lg:text-[2.15rem] ${
                          isActive
                            ? "text-white sm:translate-x-2"
                            : "text-white/70 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {/* Right: Minimal + / - Indicator */}
                    <div className="col-span-2 flex justify-end self-center sm:col-span-1">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isActive
                            ? "border-[#FF3B30]/60 text-[#FF3B30]"
                            : "border-white/15 text-white/40 group-hover:border-white/35 group-hover:text-white/75"
                        }`}
                        aria-hidden="true"
                      >
                        {isActive ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Minimal Chapter Content */}
                  <div
                    className={`grid overflow-hidden transition-all duration-500 ease-out ${
                      isActive
                        ? "grid-rows-[1fr] pt-6 opacity-100"
                        : "grid-rows-[0fr] pt-0 opacity-0"
                    }`}
                  >
                    <div className="min-h-0">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:gap-8">
                        <div className="hidden sm:col-span-3 sm:block" />

                        <div className="sm:col-span-5">
                          <p className="max-w-[44ch] text-sm leading-relaxed text-white/75 sm:text-base">
                            {step.description}
                          </p>
                        </div>

                        <div className="border-l border-[#FF3B30]/70 pl-4 sm:col-span-4">
                          <p className="font-serif text-lg italic leading-snug text-[#F1EBE1] sm:text-xl">
                            “{step.humanNote}”
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="how-row-rule h-px w-full origin-left bg-white/15"
          />
        </div>
      </div>
    </section>
  );
}
