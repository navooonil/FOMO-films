"use client";

import { useEffect, useState } from "react";
import { siteContent, type BrandLogoSlot } from "@/content/siteContent";

function BrandMark({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-white/60"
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
 * Horizontal scrolling brand logo marquee strip directly beneath the hero ("← Logos →").
 */
export function LogosStrip() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const logos: readonly BrandLogoSlot[] = siteContent.logos;

  const renderSet = (prefix: string) =>
    logos.map((logo, idx) => (
      <div
        key={`${prefix}-${logo.id}`}
        className="flex shrink-0 items-center gap-3 text-white/60 transition-colors hover:text-white"
      >
        {logo.src ? (
          <img
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className="h-6 w-auto object-contain opacity-80"
          />
        ) : (
          <>
            <BrandMark index={idx % 6} />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              {logo.name}
            </span>
          </>
        )}
      </div>
    ));

  return (
    <section
      aria-label="Partner brand logo slots"
      className="w-full border-t border-white/10 bg-[#050505]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        {reducedMotion ? (
          <div className="flex flex-wrap items-center justify-between gap-6 py-6">
            {renderSet("static")}
          </div>
        ) : (
          <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee flex w-max items-center">
              <div className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
                {renderSet("a")}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
              >
                {renderSet("b")}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
