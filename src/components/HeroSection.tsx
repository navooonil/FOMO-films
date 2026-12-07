"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent, type BrandLogoSlot } from "@/content/siteContent";
import { HeroCameraFeed } from "./HeroCameraFeed";

interface HeroSectionProps {
  hasMp4: boolean;
  hasWebm: boolean;
  introReady: boolean;
}

function BrandSlotMark({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-white/55"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
      {index === 1 && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v16M4 12h16" />
        </>
      )}
      {index === 2 && <path d="M4 17L10 7l4 6 3-4 3 8H4Z" />}
      {index === 3 && (
        <>
          <path d="M5 5h6v6H5zM13 13h6v6h-6z" />
          <path d="M13 5h6v6h-6z" opacity="0.45" />
        </>
      )}
      {index === 4 && <polygon points="12,3 21,12 12,21 3,12" />}
      {index === 5 && <path d="M4 8h16M4 12h10M4 16h16" />}
    </svg>
  );
}

/**
 * Sweeping brushed metallic light-streak curves across obsidian,
 * echoing Atomik's curved kinetic surface in FOMO Films' warm tungsten + #FF3B30 palette.
 */
function SweepingArcCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const streaks = Array.from({ length: 420 }, (_, idx) => {
      const ratio = idx / 419;
      const isCrimson = idx % 11 === 0 || idx % 23 === 0;
      const isHighlight = idx % 5 === 0;
      return {
        ratio,
        offset: (Math.sin(idx * 12.9898) * 0.5 + 0.5) * 0.9,
        alpha: isCrimson
          ? 0.14 + (idx % 5) * 0.04
          : isHighlight
          ? 0.24 + (idx % 4) * 0.05
          : 0.06 + (idx % 6) * 0.025,
        width: isHighlight ? 1.3 : 0.75,
        phase: idx * 0.13,
        speed: 0.25 + (idx % 7) * 0.04,
        isCrimson,
      };
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Base warm studio sheen + subtle crimson ambient gradient along the diagonal arc
      const glow = ctx.createRadialGradient(
        width * 0.56,
        height * 0.44,
        width * 0.04,
        width * 0.56,
        height * 0.46,
        width * 0.65
      );
      glow.addColorStop(0, "rgba(241, 235, 225, 0.24)");
      glow.addColorStop(0.32, "rgba(210, 128, 108, 0.14)");
      glow.addColorStop(0.62, "rgba(255, 59, 48, 0.09)");
      glow.addColorStop(1, "rgba(3, 3, 3, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const bandWidth = Math.max(width * 0.72, 620);

      for (let i = 0; i < streaks.length; i += 1) {
        const s = streaks[i];
        const shimmer = reducedMotion
          ? 0
          : Math.sin(timeSec * s.speed + s.phase) * 0.045;
        const t = s.ratio;
        const spread = (t - 0.5) * bandWidth;

        // Sweeping architectural S-curve rising from lower-left through center to upper-right
        const startX = width * 0.22 + spread * 0.92;
        const startY = height * 1.12;
        const cp1X = width * 0.26 + spread * 0.76;
        const cp1Y = height * 0.68;
        const cp2X = width * 0.56 + spread * 0.62;
        const cp2Y = height * 0.34;
        const endX = width * 0.98 + spread * 0.72;
        const endY = -height * 0.14;

        // Taper visibility softly toward band edges
        const edgeFade = Math.sin(Math.PI * t);
        const alpha = Math.max(0.008, (s.alpha + shimmer) * Math.pow(edgeFade, 0.75));

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.lineWidth = s.width;
        ctx.strokeStyle = s.isCrimson
          ? `rgba(255, 59, 48, ${alpha.toFixed(3)})`
          : `rgba(234, 224, 210, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }

      // Soft obsidian vignette on upper-left & lower-right corners for crisp typography contrast
      const topLeftFade = ctx.createRadialGradient(
        0,
        0,
        0,
        0,
        0,
        Math.max(width, height) * 0.55
      );
      topLeftFade.addColorStop(0, "rgba(3, 3, 3, 0.94)");
      topLeftFade.addColorStop(0.55, "rgba(3, 3, 3, 0.45)");
      topLeftFade.addColorStop(1, "rgba(3, 3, 3, 0)");
      ctx.fillStyle = topLeftFade;
      ctx.fillRect(0, 0, width, height);

      const bottomFade = ctx.createLinearGradient(0, height * 0.76, 0, height);
      bottomFade.addColorStop(0, "rgba(3, 3, 3, 0)");
      bottomFade.addColorStop(1, "rgba(3, 3, 3, 0.96)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height * 0.76, width, height * 0.24);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion) {
      drawFrame(0);
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Full-screen 100svh Atomik-inspired Hero for FOMO Films:
 * Sweeping brushed light streaks, centered live 3-role Camera Interface monitor,
 * asymmetric 3-part desktop / centered mobile grid, and edge-masked brand marquee.
 */
export function HeroSection({
  hasMp4,
  hasWebm,
  introReady,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const hasVideoFiles = hasMp4 || hasWebm;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setPrefersReducedMotion(reduced);
    if (reduced) {
      videoRef.current?.pause();
    }
  }, []);

  useEffect(() => {
    if (!introReady || !heroRef.current || prefersReducedMotion) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      if (rigRef.current) {
        gsap.fromTo(
          rigRef.current,
          { y: 24, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          }
        );

        gsap.to(rigRef.current, {
          y: -10,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.9,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [introReady, prefersReducedMotion]);

  // Delicate cursor parallax on desktop for the central cinema rig
  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !rigRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const { gsap } = ensureGsapRegistered();
    const rigEl = rigRef.current;
    const xTo = gsap.quickTo(rigEl, "x", { duration: 0.7, ease: "power3.out" });
    const rotTo = gsap.quickTo(rigEl, "rotation", {
      duration: 0.8,
      ease: "power3.out",
    });

    const onMove = (event: PointerEvent) => {
      const normX = event.clientX / window.innerWidth - 0.5;
      xTo(normX * 22);
      rotTo(normX * 3.5);
    };

    const el = heroRef.current;
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [prefersReducedMotion]);

  const logos: readonly BrandLogoSlot[] = siteContent.logos;

  const renderMarqueeSet = (prefix: string) =>
    logos.map((logo, idx) => (
      <div
        key={`${prefix}-${logo.id}`}
        className="flex shrink-0 items-center gap-2.5 text-white/55 transition-colors hover:text-white"
      >
        {logo.src ? (
          <img
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className="h-5 w-auto object-contain opacity-75"
          />
        ) : (
          <>
            <BrandSlotMark index={idx % 6} />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
              {logo.name}
            </span>
          </>
        )}
      </div>
    ));

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="FOMO Films Hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#030303] text-white"
    >
      {/* Atmospheric optional muted showreel subtly blended beneath brushed arcs */}
      {hasVideoFiles && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-25 mix-blend-screen"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={siteContent.hero.poster}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
          >
            {hasWebm && (
              <source src={siteContent.hero.videoWebm} type="video/webm" />
            )}
            {hasMp4 && (
              <source src={siteContent.hero.videoMp4} type="video/mp4" />
            )}
          </video>
        </div>
      )}

      {/* Sweeping brushed curve atmosphere */}
      <SweepingArcCanvas reducedMotion={prefersReducedMotion} />

      {/* Dashed architectural perimeter frame matching Atomik's side guides */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-between border-x border-dashed border-white/[0.1] px-6 pb-8 pt-24 sm:px-10 sm:pt-28">
        {/* Main Hero Grid: Asymmetric 3-part on Desktop, Centered Stack on Mobile */}
        <div
          ref={contentRef}
          className="my-auto grid grid-cols-1 items-center gap-6 py-4 md:grid-cols-12 md:gap-4"
        >
          {/* Left column: Headline (+ Mobile centered descriptor & dual pill CTAs) */}
          <div className="hero-reveal flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left">
            <h1 className="text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[36px] lg:text-[38px]">
              <span className="block">{siteContent.hero.headlineLine1}</span>
              <span className="block">{siteContent.hero.headlineLine2}</span>
              <span className="block whitespace-nowrap">
                {siteContent.hero.headlineStart}
                <span className="font-serif italic font-normal text-[#FF3B30]">
                  {siteContent.hero.headlineFocus}
                </span>
                <span className="text-[#FF3B30]">.</span>
              </span>
            </h1>

            {/* Mobile-only description directly beneath H1 (hidden on desktop where it sits on the right) */}
            <p className="mt-4 max-w-[33ch] text-sm leading-[1.5] text-white/75 md:hidden">
              {siteContent.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start md:gap-6">
              <a
                href={siteContent.hero.primaryCta.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold tracking-tight text-[#030303] transition-all duration-200 hover:scale-[1.02] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
              >
                <span>{siteContent.hero.primaryCta.label}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteContent.hero.secondaryCta.href}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30] md:rounded-sm md:border-0 md:bg-transparent md:px-0 md:py-1 md:text-white/90 md:backdrop-blur-none md:hover:bg-transparent md:hover:text-white"
              >
                {siteContent.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Centerpiece: Live 3-role Camera Interface monitor with flash cuts */}
          <div className="flex items-center justify-center pt-4 md:col-span-5 md:pt-0">
            <div ref={rigRef} className="w-full max-w-[470px] will-change-transform">
              <HeroCameraFeed
                hasMp4={hasMp4}
                hasWebm={hasWebm}
                mp4Src={siteContent.hero.videoMp4}
                webmSrc={siteContent.hero.videoWebm}
                posterSrc={siteContent.hero.poster}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>

          {/* Right column: Desktop descriptor opposite H1 */}
          <div className="hero-reveal hidden md:col-span-3 md:flex md:justify-end">
            <p className="max-w-[30ch] text-left text-[15px] leading-[1.5] text-white/85 lg:text-base">
              {siteContent.hero.description}
            </p>
          </div>
        </div>

        {/* Bottom integrated horizontal brand marquee with soft side fade */}
        <div
          aria-label="Featured brand slots"
          className="hero-reveal w-full overflow-hidden pt-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div
            className={
              prefersReducedMotion
                ? "flex flex-wrap items-center justify-center gap-8 py-2"
                : "animate-marquee flex w-max items-center gap-14 py-2"
            }
          >
            <div className="flex shrink-0 items-center gap-14">
              {renderMarqueeSet("a")}
            </div>
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-14"
              >
                {renderMarqueeSet("b")}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
