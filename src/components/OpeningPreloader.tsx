"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/siteContent";
import { FomoWordmark } from "./FomoWordmark";

interface OpeningPreloaderProps {
  durationMs?: number;
  onComplete: () => void;
}

const LOADER_SEGMENTS = 20;

/**
 * Exciting cinema-ingest opening sequence:
 * Rotating shutter aperture gauge around the SD-card logo, sequential pin ignition,
 * sweeping light flare, segmented LED meter, custom fomo FILMS. wordmark, and shutter flash exit.
 */
export function OpeningPreloader({
  durationMs = 1800,
  onComplete,
}: OpeningPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    let frameId = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / durationMs, 1);
      // Fast exciting ramp with snappy finish
      const eased = 1 - Math.pow(1 - linear, 2.4);
      setProgress(Math.round(eased * 100));

      if (linear < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        fadeTimer = setTimeout(() => {
          onComplete();
        }, 160);
        doneTimer = setTimeout(() => {
          setVisible(false);
        }, 520);
      }
    };

    frameId = requestAnimationFrame(tick);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        cancelAnimationFrame(frameId);
        if (fadeTimer) clearTimeout(fadeTimer);
        if (doneTimer) clearTimeout(doneTimer);
        setVisible(false);
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (doneTimer) clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  const radius = 114;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const litSegments = Math.max(1, Math.round((progress / 100) * LOADER_SEGMENTS));
  const litPins = Math.ceil((progress / 100) * 6);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading FOMO Films"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#030303] px-6 py-7 text-white transition-all duration-500 sm:px-10 sm:py-9 ${
        exiting ? "pointer-events-none scale-105 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      {/* Dynamic crimson studio aura & diagonal anamorphic flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255,59,48,0.22) 0%, rgba(232,155,84,0.08) 32%, rgba(3,3,3,0) 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FF3B30]/45 to-transparent"
      />

      {/* Camera Viewfinder Corner Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l-2 border-t-2 border-white/40 sm:left-8 sm:top-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r-2 border-t-2 border-white/40 sm:right-8 sm:top-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-2 border-l-2 border-white/40 sm:bottom-8 sm:left-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-2 border-r-2 border-white/40 sm:bottom-8 sm:right-8"
      />

      {/* Top HUD Telemetry Bar */}
      <div className="relative z-10 flex w-full max-w-[1240px] items-center justify-between px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3B30] shadow-[0_0_10px_#FF3B30]" />
          <span>REC · KOLKATA</span>
        </div>
        <span className="hidden sm:inline text-white/45">
          CFEXPRESS // HUMAN REEL INIT
        </span>
        <span>24.00 FPS</span>
      </div>

      {/* Center Core: Dual Shutter Aperture Dial + Illuminated SD-Card Emblem */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          {/* Outer rotating degree dial */}
          <svg
            viewBox="0 0 280 280"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full transition-transform duration-150"
            style={{ transform: `rotate(${progress * 0.72}deg)` }}
          >
            <circle
              cx="140"
              cy="140"
              r="130"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
              strokeDasharray="2 10"
            />
            {/* Cardinal optical tick marks */}
            {[0, 90, 180, 270].map((deg) => (
              <line
                key={deg}
                x1="140"
                y1="4"
                x2="140"
                y2="14"
                stroke="#FF3B30"
                strokeWidth="2"
                transform={`rotate(${deg} 140 140)`}
              />
            ))}
          </svg>

          {/* Inner continuous crimson shutter gauge */}
          <svg
            viewBox="0 0 260 260"
            aria-hidden="true"
            className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] -rotate-90"
          >
            <circle
              cx="130"
              cy="130"
              r={radius}
              fill="rgba(12, 10, 10, 0.72)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <circle
              cx="130"
              cy="130"
              r={radius}
              fill="none"
              stroke="#FF3B30"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Center SD-Card Logo Emblem + sequential red pin flash glow */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Sequential pin ignition bar matching SD top gold/red contacts */}
            <div
              aria-hidden="true"
              className="mb-1.5 flex items-center gap-1"
            >
              {[1, 2, 3, 4, 5, 6].map((pin) => (
                <span
                  key={pin}
                  className={`h-1 w-2.5 rounded-[1px] transition-all duration-150 ${
                    pin <= litPins
                      ? "bg-[#FF3B30] shadow-[0_0_8px_rgba(255,59,48,0.9)]"
                      : "bg-white/15"
                  }`}
                />
              ))}
            </div>

            <img
              src={siteContent.brand.logoSrc}
              alt="fomo FILMS."
              width={siteContent.brand.logoWidth}
              height={siteContent.brand.logoHeight}
              className="h-auto w-28 select-none object-contain drop-shadow-[0_0_24px_rgba(255,59,48,0.28)] sm:w-32"
            />
          </div>
        </div>

        {/* Custom Wordmark + Tabular Percentage + 20-Segment LED Loader */}
        <div className="mt-5 flex w-64 flex-col items-center gap-4 sm:w-80">
          <FomoWordmark className="h-auto w-44 sm:w-52" />

          <div className="flex w-full items-baseline justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
              Powered by humans
            </span>
            <span className="font-mono text-xl font-bold tabular-nums tracking-tight text-white">
              {String(progress).padStart(2, "0")}
              <span className="text-[#FF3B30]">%</span>
            </span>
          </div>

          {/* 20-Segment Illuminated Meter */}
          <div
            className="grid w-full gap-1"
            style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
            aria-hidden="true"
          >
            {Array.from({ length: LOADER_SEGMENTS }).map((_, idx) => {
              const isLit = idx < litSegments;
              const isTip = idx === litSegments - 1;
              return (
                <span
                  key={idx}
                  className={`h-2 rounded-[1px] transition-all duration-100 ${
                    isTip
                      ? "bg-white shadow-[0_0_10px_#FFFFFF]"
                      : isLit
                      ? "bg-[#FF3B30]"
                      : "bg-white/10"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Skip Trigger */}
      <div className="relative z-10 flex w-full max-w-[1240px] items-center justify-between px-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
          Press ESC to skip
        </span>
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/75 transition-colors hover:border-[#FF3B30] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
        >
          Skip Intro →
        </button>
      </div>

      {/* Bright Shutter Gate Flash when progress hits 100% */}
      {exiting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#F1EBE1]/35 mix-blend-screen"
        />
      )}
    </div>
  );
}
