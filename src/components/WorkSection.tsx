"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import {
  siteContent,
  type LongFormWorkItem,
  type ReelWorkItem,
} from "@/content/siteContent";

interface WorkSectionProps {
  availableShortVideos: boolean[];
  availableLongVideos: boolean[];
}

type ActiveModalState =
  | {
      kind: "short";
      item: ReelWorkItem;
      hasVideo: boolean;
    }
  | {
      kind: "long";
      item: LongFormWorkItem;
      hasVideo: boolean;
    };

const FRAME_GLOWS = [
  "radial-gradient(circle at 50% 44%, rgba(255,59,48,0.17), rgba(8,8,10,0.98) 74%)",
  "radial-gradient(circle at 50% 44%, rgba(232,155,84,0.17), rgba(8,8,10,0.98) 74%)",
  "radial-gradient(circle at 50% 44%, rgba(241,235,225,0.12), rgba(8,8,10,0.98) 74%)",
] as const;

/**
 * Editorial Work showcase:
 * 1) Short Form: loader bar transforms open into oversized 9:16 editorial reel cards
 *    that transform in and glide smoothly from right to left on scroll.
 * 2) Long Form: large 2x2 16:9 cinema cards sized to fit cleanly within a single viewport.
 */
export function WorkSection({
  availableShortVideos,
  availableLongVideos,
}: WorkSectionProps) {
  const shortSectionRef = useRef<HTMLDivElement | null>(null);
  const shortPinRef = useRef<HTMLDivElement | null>(null);
  const shortStageRef = useRef<HTMLDivElement | null>(null);
  const shortLoaderRef = useRef<HTMLDivElement | null>(null);
  const shortLoaderFillRef = useRef<HTMLDivElement | null>(null);
  const shortTrackRef = useRef<HTMLDivElement | null>(null);
  const longSectionRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastOpenerRef = useRef<HTMLElement | null>(null);

  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = shortTrackRef.current;
        const pinEl = shortPinRef.current;
        const loaderEl = shortLoaderRef.current;
        const loaderFill = shortLoaderFillRef.current;

        if (track && pinEl) {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - pinEl.clientWidth + 80);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: shortSectionRef.current,
              pin: pinEl,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.95}`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          // Stage 1: Loader bar fills and transforms open into the reel stage
          if (loaderFill && loaderEl) {
            tl.fromTo(
              loaderFill,
              { scaleX: 0.08 },
              { scaleX: 1, duration: 0.14, ease: "power2.out" },
              0
            ).to(
              loaderEl,
              {
                scaleX: 2.2,
                scaleY: 0.2,
                opacity: 0,
                duration: 0.14,
                ease: "power3.inOut",
              },
              0.12
            );
          }

          // Stage 2: Reels transform from condensed frames into full-size cards
          tl.fromTo(
            ".short-reel-card",
            { scaleY: 0.72, scaleX: 0.86, opacity: 0 },
            {
              scaleY: 1,
              scaleX: 1,
              opacity: 1,
              stagger: 0.03,
              duration: 0.18,
              ease: "power3.out",
            },
            0.12
          );

          // Stage 3: Entire reel strip glides smoothly from right to left
          tl.fromTo(
            track,
            { x: () => pinEl.clientWidth * 0.42 },
            {
              x: () => -getDistance(),
              duration: 0.72,
              ease: "none",
            },
            0.22
          );

          // Stage 4: Smooth Short-Form -> Long-Form transition (stage recedes as Long Form enters)
          if (shortStageRef.current) {
            tl.to(
              shortStageRef.current,
              {
                scale: 0.93,
                opacity: 0.3,
                y: -24,
                duration: 0.14,
                ease: "power2.inOut",
              },
              0.9
            );
          }
        }

        // Long Form magazine entrance rising over the receding Short Form stage
        if (longSectionRef.current) {
          gsap.fromTo(
            longSectionRef.current,
            { y: 36 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: longSectionRef.current,
                start: "top bottom",
                end: "top 35%",
                scrub: true,
              },
            }
          );
        }

        // Long Form 2x2 editorial reveal
        gsap.fromTo(
          ".long-form-card",
          { y: 24, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".long-form-grid",
              start: "top 86%",
              once: true,
            },
          }
        );

        // Long Form gently recedes into darkness as Services glides over it
        const servicesEl = document.querySelector("#services");
        if (servicesEl) {
          gsap.to(".long-form-grid", {
            scale: 0.95,
            y: -26,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: servicesEl,
              start: "top bottom",
              end: "top 25%",
              scrub: 0.7,
            },
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    lastOpenerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lastOpenerRef.current?.focus?.();
    };
  }, [activeModal]);

  const renderShortCard = (reel: ReelWorkItem, index: number) => {
    const hasVideo = availableShortVideos[index];
    const glow = FRAME_GLOWS[index % FRAME_GLOWS.length];

    return (
      <button
        key={reel.id}
        type="button"
        onClick={() => setActiveModal({ kind: "short", item: reel, hasVideo })}
        aria-label={`Play ${reel.title}`}
        className="short-reel-card group flex w-[74vw] max-w-[290px] shrink-0 snap-center origin-center cursor-pointer flex-col overflow-hidden rounded-[12px] border border-white/15 bg-[#09090B] p-3 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF3B30]/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30] md:w-[336px] md:max-w-none lg:w-[360px]"
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[6px] bg-[#050507] md:max-h-[62svh]">
          {hasVideo ? (
            <video
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              src={reel.videoSrc}
              poster={reel.posterSrc}
              muted
              loop
              playsInline
              preload="metadata"
              onMouseEnter={(e) => {
                const p = e.currentTarget.play();
                if (p && typeof p.catch === "function") p.catch(() => {});
              }}
              onMouseLeave={(e) => e.currentTarget.pause()}
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
              style={{ background: glow }}
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#030303]/85 text-[#F1EBE1] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF3B30] group-hover:bg-[#FF3B30] group-hover:text-white">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <p className="mt-5 font-serif text-3xl italic text-[#F1EBE1] transition-colors group-hover:text-white">
                {reel.title}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-baseline justify-between px-1.5 pb-1 pt-3.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif italic text-lg text-[#FF3B30]">
              {reel.number}
            </span>
            <span className="font-display text-base font-bold tracking-[-0.025em] text-white">
              {reel.title}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
            {reel.duration}
          </span>
        </div>
      </button>
    );
  };

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="w-full border-t border-white/10 bg-[#040404] text-white"
    >
      {/* 1. SHORT FORM: Loader-transforming entrance + right-to-left horizontal reel strip */}
      <div ref={shortSectionRef} className="relative w-full">
        <div
          ref={shortPinRef}
          className="relative flex flex-col justify-between overflow-hidden pb-12 pt-24 md:h-[100svh] md:pb-6 md:pt-24"
        >
          <div
            ref={shortStageRef}
            className="flex h-full w-full flex-col justify-between will-change-transform"
          >
          {/* Editorial magazine header */}
          <div className="mx-auto w-full max-w-[1360px] px-6 text-center sm:px-10">
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF3B30]">
              {siteContent.work.shortForm.eyebrow}
            </p>
            <h2 className="font-display text-4xl font-bold leading-[0.94] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.35rem]">
              {siteContent.work.shortForm.headingStart}
              <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
                {siteContent.work.shortForm.headingItalic}
              </span>
              {siteContent.work.shortForm.headingEnd}
            </h2>
            <p className="mx-auto mt-2.5 max-w-[44ch] text-sm leading-relaxed text-white/60 sm:text-base">
              {siteContent.work.shortForm.subcopy}
            </p>
          </div>

          {/* Loader bar that fills and transforms into the Short Form reel track */}
          <div
            ref={shortLoaderRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden w-72 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 md:flex"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">
              Loading 9:16 Reels
            </span>
            <div className="h-[2px] w-full overflow-hidden bg-white/15">
              <div
                ref={shortLoaderFillRef}
                className="h-full w-full origin-left bg-[#FF3B30]"
              />
            </div>
          </div>

          {/* Desktop oversized horizontal track */}
          <div className="my-auto hidden w-full md:block">
            <div
              ref={shortTrackRef}
              className="flex w-max items-stretch gap-7 px-10 will-change-transform"
            >
              {siteContent.work.shortForm.reels.map((reel, idx) =>
                renderShortCard(reel, idx)
              )}

              {/* Warm Paper End CTA card */}
              <div className="short-reel-card flex w-[336px] shrink-0 flex-col items-start justify-between rounded-[12px] border border-[#FF3B30]/40 bg-[#F1EBE1] p-8 text-[#141110] lg:w-[360px]">
                <div>
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF3B30]" />
                  <h3 className="mt-5 font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#141110]">
                    {siteContent.work.shortForm.endCardTitle}
                  </h3>
                </div>

                <a
                  href={siteContent.work.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#141110] px-7 py-3.5 text-sm font-semibold tracking-tight text-[#F1EBE1] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
                >
                  <span>{siteContent.work.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile native snap-swipe reel strip for fast scrolling */}
          <div className="mt-7 md:hidden">
            <div className="mb-3 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              <span>5 Reels · 9:16</span>
              <span className="text-[#FF3B30]">Swipe →</span>
            </div>
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
              {siteContent.work.shortForm.reels.map((reel, idx) =>
                renderShortCard(reel, idx)
              )}
              <div className="flex w-[74vw] max-w-[290px] shrink-0 snap-center flex-col items-start justify-between gap-5 rounded-[12px] border border-[#FF3B30]/40 bg-[#F1EBE1] p-6 text-[#141110]">
                <div>
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF3B30]" />
                  <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#141110]">
                    {siteContent.work.shortForm.endCardTitle}
                  </h3>
                </div>
                <a
                  href={siteContent.work.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141110] px-6 py-3 text-sm font-semibold text-[#F1EBE1]"
                >
                  <span>{siteContent.work.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* 2. LONG FORM: Full-page 2x2 large editorial grid sized to fit cleanly in 100svh */}
      <div
        ref={longSectionRef}
        id="work-long"
        className="relative z-20 flex min-h-[100svh] w-full flex-col justify-between border-t border-white/15 bg-[#030303] pb-10 pt-20 md:shadow-[0_-32px_90px_rgba(0,0,0,0.85)] sm:pb-8 sm:pt-32"
      >
        <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-6 sm:px-10">
          {/* Compact magazine header row so all 4 huge cards fit on one page */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/12 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF3B30]">
                {siteContent.work.longForm.eyebrow}
              </p>
              <h2 className="font-display text-4xl font-bold leading-[0.94] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.35rem]">
                {siteContent.work.longForm.headingStart}
                <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
                  {siteContent.work.longForm.headingItalic}
                </span>
                {siteContent.work.longForm.headingEnd}
              </h2>
              <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-white/60 sm:text-base">
                {siteContent.work.longForm.subcopy}
              </p>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={siteContent.work.ctaHref}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold tracking-tight text-[#030303] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
              >
                <span>{siteContent.work.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* 2x2 Large Editorial 16:9 Grid */}
          <div className="long-form-grid my-auto grid grid-cols-1 gap-5 py-4 md:grid-cols-2 lg:gap-6">
            {siteContent.work.longForm.films.map((film, idx) => {
              const hasVideo = availableLongVideos[idx];
              const glow = FRAME_GLOWS[(idx + 1) % FRAME_GLOWS.length];

              return (
                <button
                  key={film.id}
                  type="button"
                  onClick={() =>
                    setActiveModal({ kind: "long", item: film, hasVideo })
                  }
                  aria-label={`Play ${film.title}`}
                  className="long-form-card work-mobile-item group flex cursor-pointer flex-col overflow-hidden rounded-[12px] border border-white/15 bg-[#09090B] p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#FF3B30]/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#050507] md:max-h-[30svh]">
                    {hasVideo ? (
                      <video
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        src={film.videoSrc}
                        poster={film.posterSrc}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => {
                          const p = e.currentTarget.play();
                          if (p && typeof p.catch === "function") p.catch(() => {});
                        }}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                      />
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center p-5 text-center"
                        style={{ background: glow }}
                      >
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#030303]/85 text-[#F1EBE1] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF3B30] group-hover:bg-[#FF3B30] group-hover:text-white">
                          <Play
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                        <p className="mt-3 font-serif italic text-3xl text-[#F1EBE1] transition-colors group-hover:text-white">
                          {film.title}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between px-1.5 pb-1 pt-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif italic text-lg text-[#FF3B30]">
                        {film.number}
                      </span>
                      <span className="font-display text-base font-bold tracking-[-0.025em] text-white">
                        {film.title}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
                      {film.category} · {film.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible reel/film video player modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.item.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030303]/95 p-4 backdrop-blur-md"
        >
          <div
            className={`relative w-full overflow-hidden rounded-lg border border-white/20 bg-[#080808] ${
              activeModal.kind === "short" ? "max-w-md" : "max-w-5xl"
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF3B30]">
                  {activeModal.item.number} ·{" "}
                  {activeModal.kind === "short"
                    ? activeModal.item.format
                    : activeModal.item.category}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-white">
                  {activeModal.item.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close video player"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B30]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={
                activeModal.kind === "short"
                  ? "aspect-[9/16] max-h-[75svh] w-full bg-[#030303]"
                  : "aspect-video w-full bg-[#030303]"
              }
            >
              {activeModal.hasVideo ? (
                <video
                  className="h-full w-full object-contain"
                  src={activeModal.item.videoSrc}
                  poster={activeModal.item.posterSrc}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <p className="font-serif italic text-3xl text-white">
                    {activeModal.item.title}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
                    {activeModal.item.placeholderLabel}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
