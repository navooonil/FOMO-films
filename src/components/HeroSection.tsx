"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteContent } from "@/content/siteContent";

interface HeroSectionProps {
  hasMp4: boolean;
  hasWebm: boolean;
  introReady: boolean;
}

/**
 * Full-bleed warm 35mm cinema atmosphere canvas echoing Creora's golden-hour motion film:
 * Warm amber backlight rays, soft-focus human figure, floating bokeh flares,
 * and an organic periodic film light-leak flash sweep (paused when offscreen or toggled).
 */
function AnalogFilmCanvas({
  paused,
  reducedMotion,
}: {
  paused: boolean;
  reducedMotion: boolean;
}) {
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

    const bokehOrbs = Array.from({ length: 18 }, (_, i) => ({
      baseX: (Math.sin(i * 7.13) * 0.5 + 0.5) * 0.9 + 0.05,
      baseY: (Math.cos(i * 4.37) * 0.5 + 0.5) * 0.72 + 0.14,
      radius: 26 + (i % 5) * 22,
      speed: 0.35 + (i % 4) * 0.14,
      phase: i * 1.1,
      tone: i % 5 === 0 ? "crimson" : i % 2 === 0 ? "amber" : "cream",
    }));

    const resize = () => {
      const nextW = canvas.clientWidth || window.innerWidth;
      dpr = Math.min(window.devicePixelRatio || 1, nextW < 768 ? 1 : 1.5);
      width = nextW;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      // Base twilight twilight-obsidian backdrop with warm olive/bronze shadow depth
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, "#0A0C0E");
      baseGrad.addColorStop(0.42, "#15110E");
      baseGrad.addColorStop(0.76, "#22170F");
      baseGrad.addColorStop(1, "#070708");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Warm window / golden-hour flare source on upper-left/center-left
      const sway = Math.sin(t * 0.45) * 0.025;
      const sunGlow = ctx.createRadialGradient(
        width * (0.28 + sway),
        height * 0.42,
        width * 0.02,
        width * 0.42,
        height * 0.48,
        width * 0.68
      );
      sunGlow.addColorStop(0, "rgba(241, 235, 225, 0.32)");
      sunGlow.addColorStop(0.28, "rgba(232, 155, 84, 0.28)");
      sunGlow.addColorStop(0.58, "rgba(255, 59, 48, 0.12)");
      sunGlow.addColorStop(1, "rgba(3, 3, 3, 0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);

      // Soft warm doorway/window frame glow on far left (like Creora analog interior light)
      const isCompact = width < 768;
      ctx.save();
      const winX = width * 0.05;
      const winY = height * 0.22;
      const winW = Math.max(width * 0.14, 90);
      const winH = height * 0.56;
      const winGrad = ctx.createLinearGradient(winX, winY, winX + winW, winY + winH);
      winGrad.addColorStop(0, "rgba(241, 235, 225, 0.22)");
      winGrad.addColorStop(0.5, "rgba(232, 155, 84, 0.18)");
      winGrad.addColorStop(1, "rgba(20, 17, 16, 0.05)");
      ctx.fillStyle = winGrad;
      if (!isCompact) ctx.filter = "blur(18px)";
      ctx.fillRect(winX, winY, winW, winH);
      ctx.restore();

      // Shallow-DOF golden bokeh orbs drifting gently in backlight
      ctx.save();
      for (let i = 0; i < bokehOrbs.length; i += 1) {
        const orb = bokehOrbs[i];
        const ox = (orb.baseX + Math.sin(t * orb.speed + orb.phase) * 0.025) * width;
        const oy = (orb.baseY + Math.cos(t * orb.speed * 0.8 + orb.phase) * 0.02) * height;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        const rgb =
          orb.tone === "crimson"
            ? "255, 59, 48"
            : orb.tone === "amber"
            ? "232, 155, 84"
            : "241, 235, 225";
        g.addColorStop(0, `rgba(${rgb}, 0.24)`);
        g.addColorStop(0.6, `rgba(${rgb}, 0.08)`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Soft-focus backlit human silhouette centered gently moving forward (as in film)
      ctx.save();
      const figScale = Math.min(width, height) * 0.00125;
      const strideX = Math.sin(t * 0.55) * 14;
      const strideY = Math.abs(Math.sin(t * 1.1)) * 5;
      const cx = width * 0.5 + strideX;
      const cy = height * 0.54 + strideY;

      ctx.translate(cx, cy);
      ctx.scale(figScale, figScale);
      if (!isCompact) ctx.filter = "blur(10px)";

      // Rim halo around human shoulders
      const halo = ctx.createRadialGradient(0, -110, 10, 0, -40, 230);
      halo.addColorStop(0, "rgba(241, 235, 225, 0.36)");
      halo.addColorStop(0.55, "rgba(232, 155, 84, 0.2)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -40, 230, 0, Math.PI * 2);
      ctx.fill();

      // Warm coat / torso silhouette
      ctx.fillStyle = "rgba(24, 20, 18, 0.88)";
      ctx.beginPath();
      ctx.arc(0, -210, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-115, -138);
      ctx.quadraticCurveTo(0, -162, 115, -138);
      ctx.lineTo(96, 110);
      ctx.lineTo(-96, 110);
      ctx.closePath();
      ctx.fill();

      // Warm golden rim-lit shoulder highlight
      ctx.fillStyle = "rgba(232, 196, 156, 0.38)";
      ctx.beginPath();
      ctx.moveTo(-115, -138);
      ctx.quadraticCurveTo(-50, -158, -12, -148);
      ctx.lineTo(-34, 90);
      ctx.lineTo(-102, 95);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Periodic 35mm warm amber-cream film light-leak transition pulse (~every 4.4s)
      const cycle = (t % 4.4) / 4.4;
      if (cycle > 0.68 && cycle < 0.84) {
        const leakProgress = (cycle - 0.68) / 0.16;
        const intensity = Math.sin(leakProgress * Math.PI);
        const sweepX = width * (1.15 - leakProgress * 1.45);
        const leakGrad = ctx.createRadialGradient(
          sweepX,
          height * 0.48,
          width * 0.04,
          sweepX,
          height * 0.48,
          width * 0.56
        );
        leakGrad.addColorStop(0, `rgba(241, 235, 225, ${(0.55 * intensity).toFixed(3)})`);
        leakGrad.addColorStop(0.38, `rgba(232, 155, 84, ${(0.42 * intensity).toFixed(3)})`);
        leakGrad.addColorStop(0.72, `rgba(255, 59, 48, ${(0.22 * intensity).toFixed(3)})`);
        leakGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = leakGrad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion || paused) {
      drawFrame(0.8);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Full-bleed 100svh warm cinema hero styled after Creora's atmospheric visual restraint:
 * Full-screen human film motion, centered 2-line display headline, frosted glass CTA pill,
 * protective WCAG contrast scrim, and accessible offscreen-aware pause control.
 */
export function HeroSection({
  hasMp4,
  hasWebm,
  introReady,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const hasVideoFiles = hasMp4 || hasWebm;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setPrefersReducedMotion(reduced);
    if (reduced) {
      setIsPaused(true);
      videoRef.current?.pause();
    }
  }, []);

  // Pause hero background film / canvas loop when offscreen per UI/UX Pro Max performance/sustainability
  useEffect(() => {
    if (!sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isPaused || !isInView || prefersReducedMotion) {
      videoRef.current.pause();
    } else {
      const p = videoRef.current.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }, [isPaused, isInView, prefersReducedMotion]);

  useEffect(() => {
    if (!introReady || !contentRef.current || prefersReducedMotion) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [introReady, prefersReducedMotion]);

  const effectivePaused = isPaused || !isInView;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="FOMO Films Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#030303] text-white"
    >
      {/* Full-bleed film video if supplied, otherwise warm 35mm cinema motion simulation */}
      {hasVideoFiles ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={siteContent.hero.poster}
          autoPlay={!prefersReducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          {hasWebm && (
            <source src={siteContent.hero.videoWebm} type="video/webm" />
          )}
          {hasMp4 && (
            <source src={siteContent.hero.videoMp4} type="video/mp4" />
          )}
        </video>
      ) : (
        <AnalogFilmCanvas
          paused={effectivePaused}
          reducedMotion={prefersReducedMotion}
        />
      )}

      {/* Subtle protective radial & bottom contrast scrim so centered text clears 4.5:1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(3,3,3,0.48)_0%,rgba(3,3,3,0.22)_52%,rgba(3,3,3,0.68)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030303] to-transparent"
      />

      {/* Centered Serene Display Stage matching Creora */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1080px] flex-col items-center justify-center px-6 py-24 text-center sm:px-10"
      >
        <p className="hero-reveal mb-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#F1EBE1]/75 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.26em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30]" aria-hidden="true" />
          <span>Kolkata · Brand Storytelling · Pre to Post</span>
        </p>

        <h1 className="hero-reveal font-display text-[38px] font-bold leading-[0.95] tracking-[-0.045em] text-[#F1EBE1] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-[62px] lg:text-[82px]">
          <span className="block">{siteContent.hero.headlineLine1}</span>
          <span className="block">
            {siteContent.hero.headlineStart}
            <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
              {siteContent.hero.headlineFocus}
            </span>
            <span className="text-[#FF3B30]">.</span>
          </span>
        </h1>

        <div className="hero-reveal mt-9 flex flex-col items-center gap-4">
          <a
            href={siteContent.hero.primaryCta.href}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/25 bg-[#141110]/60 px-8 py-3 text-sm font-semibold tracking-tight text-[#F1EBE1] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-[#FF3B30] hover:bg-[#FF3B30] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            {siteContent.hero.primaryCta.label}
          </a>

          <a
            href={siteContent.hero.secondaryCta.href}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <span>{siteContent.hero.secondaryCta.label}</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Quiet bottom-left 3-craft signature */}
      <div className="hero-reveal pointer-events-none absolute bottom-7 left-6 z-20 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 sm:left-10 md:flex">
        {siteContent.hero.servicesInline.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-3">
            <span>{item}</span>
            {idx < siteContent.hero.servicesInline.length - 1 && (
              <span className="h-1 w-1 rounded-full bg-[#FF3B30]/70" aria-hidden="true" />
            )}
          </span>
        ))}
      </div>

      {/* Discreet accessible film motion pause toggle in bottom-right */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-pressed={isPaused}
        aria-label={isPaused ? "Play hero motion" : "Pause hero motion"}
        className="absolute bottom-6 right-6 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#030303]/45 text-white/75 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B30] sm:bottom-8 sm:right-8"
      >
        {isPaused ? (
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </section>
  );
}
