"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent } from "@/content/siteContent";

/**
 * Clean minimal hairline FAQ accordion section matching HowWeWork's editorial index,
 * with smooth grid-rows expansion and warm crimson/paper active indicators.
 */
export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(
    siteContent.faq.items[0]?.id ?? null
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-accordion-list",
        { y: 24 },
        {
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-40 w-full border-t border-white/12 bg-[#030303] pb-20 pt-24 text-white sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-5xl font-bold leading-[0.94] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem]"
            >
              Questions,{" "}
              <span className="font-serif italic font-normal text-[#FF3B30]">
                answered
              </span>
              <span className="text-[#FF3B30]">.</span>
            </h2>
          </div>

          <div className="faq-accordion-list flex flex-col divide-y divide-white/12 border-y border-white/12 lg:col-span-8">
            {siteContent.faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={item.id}
                  className={`transition-colors duration-300 ${
                    isOpen ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-5 px-2 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF3B30] sm:px-4 sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-serif text-2xl italic leading-none transition-colors duration-300 ${
                          isOpen
                            ? "text-[#FF3B30]"
                            : "text-white/35 group-hover:text-white/65"
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`text-lg font-semibold tracking-tight transition-colors duration-300 sm:text-xl ${
                          isOpen
                            ? "text-white"
                            : "text-white/75 group-hover:text-white"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? "border-[#FF3B30]/70 text-[#FF3B30]"
                          : "border-white/15 text-white/45 group-hover:border-white/35 group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid overflow-hidden transition-all duration-400 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] pb-6 opacity-100"
                        : "grid-rows-[0fr] pb-0 opacity-0"
                    }`}
                  >
                    <div className="min-h-0 px-2 sm:pl-14 sm:pr-12">
                      <p className="max-w-[58ch] border-l border-[#E89B54]/75 pl-4 text-sm leading-relaxed text-[#F1EBE1]/80 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
