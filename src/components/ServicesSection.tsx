"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent } from "@/content/siteContent";

interface ServicesSectionProps {
  availableServiceVideos: boolean[];
}

interface CraftArtworkProps {
  index: number;
  isHovered: boolean;
  isSelected: boolean;
  reducedMotion: boolean;
}

/**
 * Pure animated studio-craft artworks for the 3 production stages:
 * Idle = ambient cinema craft linework on obsidian;
 * Hovered = warm tungsten & red beam activation + mechanical motion;
 * Selected (Clicked) = Warm Paper #F1EBE1 & Deep Ink #141110 director spotlight mode.
 */
function ServiceCraftStage({
  index,
  isHovered,
  isSelected,
  reducedMotion,
}: CraftArtworkProps) {
  const inkStroke = isSelected ? "#141110" : "rgba(241, 235, 225, 0.88)";
  const mutedStroke = isSelected ? "rgba(20, 17, 16, 0.28)" : "rgba(255, 255, 255, 0.28)";
  const accent = "#FF3B30";
  const tungsten = isSelected ? "#C86D3B" : "#E89B54";

  if (index === 0) {
    // 01 CREATIVE DIRECTION: Optical Iris Aperture, Anamorphic Rays & Rule-of-Thirds Reticle
    const activeRingScale = isSelected ? 1.12 : isHovered ? 1.05 : 1;
    return (
      <svg
        viewBox="0 0 360 250"
        aria-hidden="true"
        className="h-full w-full select-none"
      >
        <defs>
          <radialGradient id={`dirGlow-${isSelected ? "l" : "d"}`} cx="50%" cy="50%" r="52%">
            <stop
              offset="0%"
              stopColor={isSelected || isHovered ? accent : tungsten}
              stopOpacity={isSelected ? 0.24 : isHovered ? 0.28 : 0.08}
            />
            <stop
              offset="60%"
              stopColor={tungsten}
              stopOpacity={isSelected || isHovered ? 0.12 : 0.03}
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="360" height="250" fill={`url(#dirGlow-${isSelected ? "l" : "d"})`} />

        {/* Editorial 2.39:1 cinema frame border & rule-of-thirds grid */}
        <rect
          x="32"
          y="28"
          width="296"
          height="194"
          rx="4"
          fill="none"
          stroke={isHovered || isSelected ? accent : mutedStroke}
          strokeOpacity={isHovered || isSelected ? 0.55 : 1}
          strokeWidth="1.2"
          className="transition-all duration-500"
        />
        <line x1="130" y1="28" x2="130" y2="222" stroke={mutedStroke} strokeDasharray="4 4" />
        <line x1="230" y1="28" x2="230" y2="222" stroke={mutedStroke} strokeDasharray="4 4" />
        <line x1="32" y1="92" x2="328" y2="92" stroke={mutedStroke} strokeDasharray="4 4" />
        <line x1="32" y1="158" x2="328" y2="158" stroke={mutedStroke} strokeDasharray="4 4" />

        {/* Hover/Click anamorphic flare streaks */}
        <line
          x1="44"
          y1="125"
          x2="316"
          y2="125"
          stroke={accent}
          strokeWidth={isSelected || isHovered ? 1.8 : 0.8}
          strokeOpacity={isSelected || isHovered ? 0.65 : 0.18}
          className="transition-all duration-500"
        />

        {/* Rotating optical aperture blades */}
        <g
          style={{
            transformOrigin: "180px 125px",
            transform: `scale(${activeRingScale}) rotate(${
              isSelected ? 42 : isHovered ? 24 : 0
            }deg)`,
            transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <circle
            cx="180"
            cy="125"
            r="64"
            fill="none"
            stroke={inkStroke}
            strokeWidth="1.4"
            strokeDasharray="6 5"
          />
          <circle
            cx="180"
            cy="125"
            r="46"
            fill="none"
            stroke={isHovered || isSelected ? accent : inkStroke}
            strokeWidth="2"
          />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <line
              key={angle}
              x1="180"
              y1="79"
              x2="206"
              y2="108"
              stroke={isSelected ? "#141110" : tungsten}
              strokeOpacity={isHovered || isSelected ? 0.85 : 0.4}
              strokeWidth="1.4"
              transform={`rotate(${angle} 180 125)`}
            />
          ))}
        </g>

        {/* Shifting story focal reticle — glides to golden intersection on hover, locks center on click */}
        <g
          style={{
            transform: isSelected
              ? "translate(0px, 0px)"
              : isHovered
              ? "translate(50px, -33px)"
              : "translate(-50px, 33px)",
            transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <circle cx="180" cy="125" r="14" fill="none" stroke={accent} strokeWidth="1.8" />
          <circle cx="180" cy="125" r="4.5" fill={accent}>
            {!reducedMotion && (
              <animate
                attributeName="r"
                values="4;5.8;4"
                dur="1.8s"
                repeatCount="indefinite"
              />
            )}
          </circle>
        </g>

        {/* Corner crop marks */}
        <path
          d="M42 48 V38 H52 M308 38 H318 V48 M42 202 V212 H52 M308 212 H318 V202"
          fill="none"
          stroke={inkStroke}
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (index === 1) {
    // 02 PRE-PRODUCTION: Clapperboard Slate, Fanning Storyboard Cards & Director Script Marks
    return (
      <svg
        viewBox="0 0 360 250"
        aria-hidden="true"
        className="h-full w-full select-none"
      >
        <defs>
          <radialGradient id={`preGlow-${isSelected ? "l" : "d"}`} cx="50%" cy="48%" r="55%">
            <stop
              offset="0%"
              stopColor={isSelected || isHovered ? tungsten : accent}
              stopOpacity={isSelected ? 0.2 : isHovered ? 0.25 : 0.08}
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="360" height="250" fill={`url(#preGlow-${isSelected ? "l" : "d"})`} />

        {/* Back storyboard cards fanning out on hover / click */}
        <g
          style={{
            transformOrigin: "180px 180px",
            transform: isSelected
              ? "translate(-36px, -16px) rotate(-10deg)"
              : isHovered
              ? "translate(-22px, -10px) rotate(-6deg)"
              : "translate(0px, 0px) rotate(0deg)",
            transition: "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="84"
            y="84"
            width="192"
            height="112"
            rx="5"
            fill={isSelected ? "#E4DDD0" : "#111216"}
            stroke={mutedStroke}
            strokeWidth="1.2"
          />
        </g>

        <g
          style={{
            transformOrigin: "180px 180px",
            transform: isSelected
              ? "translate(38px, -14px) rotate(9deg)"
              : isHovered
              ? "translate(22px, -8px) rotate(5deg)"
              : "translate(0px, 0px) rotate(0deg)",
            transition: "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="84"
            y="84"
            width="192"
            height="112"
            rx="5"
            fill={isSelected ? "#EAE3D7" : "#14151A"}
            stroke={isHovered || isSelected ? tungsten : mutedStroke}
            strokeWidth="1.2"
          />
        </g>

        {/* Main Cinema Clapperboard Slate */}
        <rect
          x="78"
          y="88"
          width="204"
          height="118"
          rx="5"
          fill={isSelected ? "#FFFFFF" : "#0A0B0E"}
          stroke={isHovered || isSelected ? accent : inkStroke}
          strokeWidth="1.6"
        />

        {/* Animated Clap Arm */}
        <g
          style={{
            transformOrigin: "78px 88px",
            transform: isSelected
              ? "rotate(-20deg)"
              : isHovered
              ? "rotate(-12deg)"
              : "rotate(-2deg)",
            transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="78"
            y="64"
            width="204"
            height="22"
            rx="3"
            fill={isSelected ? "#141110" : "#18191E"}
            stroke={isHovered || isSelected ? accent : inkStroke}
            strokeWidth="1.5"
          />
          {[104, 144, 184, 224, 260].map((xPos, idx) => (
            <line
              key={xPos}
              x1={xPos}
              y1="64"
              x2={xPos - 14}
              y2="86"
              stroke={idx % 2 === 0 ? accent : "#F1EBE1"}
              strokeWidth="4"
            />
          ))}
        </g>

        {/* Slate Grid & Animated Beat Lines */}
        <line x1="98" y1="120" x2="262" y2="120" stroke={mutedStroke} strokeWidth="1.2" />
        <line x1="168" y1="120" x2="168" y2="190" stroke={mutedStroke} strokeWidth="1.2" />

        <line
          x1="98"
          y1="142"
          x2={isSelected ? "246" : isHovered ? "228" : "156"}
          y2="142"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
          className="transition-all duration-500"
        />
        <line
          x1="98"
          y1="162"
          x2={isSelected ? "230" : "196"}
          y2="162"
          stroke={inkStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="98" y1="180" x2="152" y2="180" stroke={mutedStroke} strokeWidth="2" strokeLinecap="round" />

        {/* Live scene tag */}
        <circle cx="248" cy="176" r="6" fill={accent}>
          {!reducedMotion && (
            <animate
              attributeName="opacity"
              values="1;0.35;1"
              dur="1.4s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      </svg>
    );
  }

  // 03 POST-PRODUCTION: Dual Color Wheels, Grade Curve & Multi-Track Razor Playhead
  return (
    <svg
      viewBox="0 0 360 250"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      <defs>
        <radialGradient id={`postGlow-${isSelected ? "l" : "d"}`} cx="50%" cy="46%" r="56%">
          <stop
            offset="0%"
            stopColor={accent}
            stopOpacity={isSelected ? 0.2 : isHovered ? 0.24 : 0.08}
          />
          <stop
            offset="65%"
            stopColor={tungsten}
            stopOpacity={isSelected || isHovered ? 0.12 : 0.03}
          />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="250" fill={`url(#postGlow-${isSelected ? "l" : "d"})`} />

      {/* Dual Color Grading Scopes / Wheels */}
      <g
        style={{
          transformOrigin: "108px 80px",
          transform: `rotate(${isSelected ? 90 : isHovered ? 45 : 0}deg)`,
          transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <circle cx="108" cy="80" r="34" fill="none" stroke={mutedStroke} strokeWidth="2" />
        <circle
          cx="108"
          cy="80"
          r="34"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeDasharray="36 180"
        />
        <circle cx="116" cy="74" r="4.5" fill={accent} />
      </g>

      {/* RGB Tone Curve Box */}
      <rect
        x="164"
        y="44"
        width="156"
        height="72"
        rx="5"
        fill={isSelected ? "#FFFFFF" : "#0A0B0E"}
        stroke={mutedStroke}
        strokeWidth="1.2"
      />
      <path
        d={
          isSelected || isHovered
            ? "M 174 104 C 204 104, 224 54, 310 56"
            : "M 174 104 C 216 96, 250 76, 310 58"
        }
        fill="none"
        stroke={accent}
        strokeWidth="2.2"
        className="transition-all duration-500"
      />
      <path
        d="M 174 108 C 212 88, 258 92, 310 66"
        fill="none"
        stroke={tungsten}
        strokeWidth="1.6"
        strokeOpacity="0.85"
      />

      {/* Multi-Track Editorial NLE Timeline */}
      <rect
        x="38"
        y="136"
        width="284"
        height="82"
        rx="5"
        fill={isSelected ? "#E7DFD2" : "#0B0C10"}
        stroke={isHovered || isSelected ? accent : mutedStroke}
        strokeOpacity={isHovered || isSelected ? 0.65 : 1}
        strokeWidth="1.3"
      />

      {/* Video Track V1 */}
      <rect x="50" y="150" width="64" height="18" rx="2" fill={mutedStroke} />
      <rect
        x="120"
        y="150"
        width="96"
        height="18"
        rx="2"
        fill={accent}
        fillOpacity={isHovered || isSelected ? 0.92 : 0.48}
        className="transition-all duration-300"
      />
      <rect
        x="222"
        y="150"
        width="88"
        height="18"
        rx="2"
        fill={isSelected ? "#141110" : "#F1EBE1"}
        fillOpacity={isHovered || isSelected ? 0.85 : 0.35}
      />

      {/* Audio Track A1 */}
      <rect
        x="50"
        y="176"
        width="134"
        height="14"
        rx="2"
        fill={tungsten}
        fillOpacity={isHovered || isSelected ? 0.72 : 0.25}
      />
      <rect x="190" y="176" width="120" height="14" rx="2" fill={mutedStroke} />

      {/* Razor Playhead sweeping on hover / click */}
      <g
        style={{
          transform: isSelected
            ? "translateX(148px)"
            : isHovered
            ? "translateX(88px)"
            : "translateX(0px)",
          transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <line x1="94" y1="128" x2="94" y2="224" stroke={accent} strokeWidth="2.2" />
        <polygon points="88,128 100,128 94,136" fill={accent} />
      </g>
    </svg>
  );
}

/**
 * Splits a service title cleanly so the second word renders in Instrument Serif italic.
 */
function renderEditorialTitle(title: string) {
  const parts = title.split(/(\s|-)/);
  if (parts.length < 3) return title;
  const first = parts.slice(0, 2).join("");
  const rest = parts.slice(2).join("");
  return (
    <>
      <span>{first}</span>
      <span className="font-serif italic font-normal">{rest}</span>
    </>
  );
}

/**
 * Full-page interactive Services section ("All Productions."):
 * Oversized pure-animation stage cards arriving in a wavy upward ScrollTrigger transform,
 * distinct hover telemetry lighting, and click-to-invert Warm Paper (#F1EBE1) spotlight expansion.
 */
export function ServicesSection({
  availableServiceVideos,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const highlightIndex = hoveredIndex ?? selectedIndex ?? 0;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(reduced);
    if (reduced || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      // Sweeping crimson/white hairline draw under "All Productions."
      gsap.fromTo(
        ".services-hairline",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>(".service-wave-card");
      const waveY = [110, 185, 140];
      const waveRot = [-3.8, 1.6, 4.0];

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            y: waveY[idx] ?? 130,
            rotation: waveRot[idx] ?? 0,
            scale: 0.91,
            opacity: 0.14,
          },
          {
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "top 24%",
              scrub: 0.7,
            },
          }
        );
      });

      // Gently recede Services stage as How We Work rises over it
      const nextEl = document.querySelector("#how-we-work");
      if (nextEl) {
        gsap.to(".services-stage-wrap", {
          scale: 0.96,
          y: -24,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: nextEl,
            start: "top bottom",
            end: "top 25%",
            scrub: 0.7,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const pipelineLeft = `${16.66 + highlightIndex * 33.33}%`;

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative z-30 flex w-full flex-col overflow-hidden border-t border-white/15 bg-[#030303] pb-14 pt-20 text-white shadow-[0_-32px_90px_rgba(0,0,0,0.9)] sm:pb-16 sm:pt-24"
    >
      <div className="services-stage-wrap mx-auto flex w-full max-w-[1420px] flex-col px-6 will-change-transform sm:px-10">
        {/* Clean Big Editorial Header Row */}
        <div className="flex flex-col items-start justify-between gap-5 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF3B30]">
              {siteContent.services.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="font-display text-5xl font-bold leading-[0.92] tracking-[-0.045em] text-white sm:text-7xl lg:text-[5.25rem]"
            >
              {siteContent.services.headingStart}
              <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
                {siteContent.services.headingAccent}
              </span>
              <span className="text-[#FF3B30]">.</span>
            </h2>
          </div>

          <a
            href={siteContent.services.ctaHref}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold tracking-tight text-[#030303] transition-transform duration-200 hover:scale-[1.03] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <span>{siteContent.services.ctaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Flush Interactive Pipeline Hairline */}
        <div
          aria-hidden="true"
          className="services-hairline relative mb-6 h-px w-full origin-left bg-gradient-to-r from-white/15 via-[#FF3B30]/55 to-white/15"
        >
          <span
            className="absolute top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3B30] shadow-[0_0_16px_rgba(255,59,48,0.85)] transition-all duration-500 ease-out md:block"
            style={{ left: pipelineLeft }}
          />
        </div>

        {/* 3 BIG SQUARE Interactive Pure-Animation Stage Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {siteContent.services.items.map((service, index) => {
            const hasVideo = availableServiceVideos[index];
            const isHovered = hoveredIndex === index;
            const isSelected = selectedIndex === index;
            const isDimmed =
              selectedIndex !== null && selectedIndex !== index;

            return (
              <article
                key={service.id}
                tabIndex={0}
                role="button"
                aria-expanded={isSelected}
                aria-label={`${service.title} — hover to animate, click to ${
                  isSelected ? "collapse" : "inspect"
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() =>
                  setHoveredIndex((prev) => (prev === index ? null : prev))
                }
                onClick={() =>
                  setSelectedIndex((prev) => (prev === index ? null : index))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex((prev) =>
                      prev === index ? null : index
                    );
                  }
                }}
                className={`service-wave-card group relative flex aspect-square cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] border p-7 transition-all duration-500 ease-out will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30] sm:p-8 ${
                  isSelected
                    ? "-translate-y-2 scale-[1.02] border-[#FF3B30] bg-[#F1EBE1] text-[#141110] shadow-[0_32px_90px_rgba(255,59,48,0.22)]"
                    : isDimmed
                    ? "border-white/10 bg-[#070709] text-white opacity-60 hover:opacity-100"
                    : isHovered
                    ? "-translate-y-2 border-[#FF3B30]/85 bg-[#0D0B0A] text-white shadow-[0_26px_70px_rgba(255,59,48,0.16)]"
                    : "border-white/20 bg-[#09090C] text-white"
                }`}
              >
                {/* Top Stage Numeral & Interactive Icon */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`font-serif text-4xl italic leading-none sm:text-5xl ${
                      isSelected || isHovered
                        ? "text-[#FF3B30]"
                        : "text-white/75"
                    }`}
                  >
                    {service.number}
                  </span>

                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-[#141110]/20 bg-[#141110] text-[#F1EBE1]"
                        : isHovered
                        ? "border-[#FF3B30]/60 bg-[#FF3B30]/20 text-[#FF3B30]"
                        : "border-white/20 text-white/55"
                    }`}
                  >
                    {isSelected ? (
                      <X className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </div>

                {/* Big Visible Pure Animation Stage */}
                <div className="relative my-auto flex flex-1 items-center justify-center overflow-hidden py-2">
                  {hasVideo ? (
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 ${
                        isSelected ? "max-h-[150px]" : ""
                      }`}
                    >
                      <video
                        className="h-full w-full object-cover"
                        src={service.videoSrc}
                        poster={siteContent.hero.poster}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => {
                          const p = e.currentTarget.play();
                          if (p && typeof p.catch === "function")
                            p.catch(() => {});
                        }}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-full transition-all duration-500 ${
                        isSelected
                          ? "max-w-[195px]"
                          : "max-w-[330px]"
                      }`}
                    >
                      <ServiceCraftStage
                        index={index}
                        isHovered={isHovered}
                        isSelected={isSelected}
                        reducedMotion={reducedMotion}
                      />
                    </div>
                  )}
                </div>

                {/* Clicked Warm Paper Detail Reveal */}
                {isSelected && (
                  <div className="relative z-10 mb-3 flex flex-col items-start gap-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF3B30]">
                      {service.deliverables}
                    </p>
                    <p className="text-sm font-medium leading-snug text-[#141110]/90 sm:text-base">
                      {service.description}
                    </p>
                    <a
                      href={siteContent.services.ctaHref}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141110] px-4 py-2 text-xs font-semibold text-[#F1EBE1] transition-transform hover:scale-[1.03]"
                    >
                      <span>Start this stage</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {/* Large Clean Editorial Title */}
                <div
                  className={`relative z-10 border-t pt-4 transition-colors ${
                    isSelected ? "border-[#141110]/20" : "border-white/15"
                  }`}
                >
                  <h3
                    className={`font-display text-2xl font-bold leading-none tracking-[-0.03em] sm:text-3xl lg:text-[1.95rem] ${
                      isSelected ? "text-[#141110]" : "text-white"
                    }`}
                  >
                    {renderEditorialTitle(service.title)}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
