"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import { siteContent } from "@/content/siteContent";

/**
 * Top navigation bar styled after Atomik's clean transparent top header:
 * left FOMO mark, borderless centered nav links, white "Book a call >" pill,
 * and a subtle frosted bar on scroll so scrolled sections remain crisp.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#030303]/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-6 px-6 py-4 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr]"
      >
        {/* Left: FOMO Films logo mark */}
        <div className="flex items-center justify-start">
          <Link
            href="/"
            aria-label={`${siteContent.brand.name} home`}
            className="inline-flex items-center gap-2.5 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <img
              src={siteContent.brand.logoSrc}
              alt="fomo FILMS."
              width={siteContent.brand.logoWidth}
              height={siteContent.brand.logoHeight}
              className="h-8 w-auto select-none object-contain sm:h-9"
            />
            <span className="text-[15px] font-semibold tracking-[-0.025em] text-white">
              FOMO
            </span>
          </Link>
        </div>

        {/* Center: Clean borderless navigation links */}
        <ul className="hidden items-center justify-center gap-8 md:flex">
          {siteContent.nav.links.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="rounded-sm text-sm font-medium text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Pill CTA + clean two-bar mobile menu icon */}
        <div className="flex items-center justify-end gap-3">
          <a
            href={siteContent.nav.ctaHref}
            className="hidden items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-tight text-[#030303] transition-all duration-200 hover:scale-[1.02] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30] md:inline-flex"
          >
            <span>{siteContent.nav.ctaLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B30] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
                <span className="h-[1.5px] w-full bg-white" />
                <span className="h-[1.5px] w-full bg-white" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030303]/96 px-6 py-6 backdrop-blur-md md:hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={siteContent.brand.logoSrc}
                alt="fomo FILMS."
                width={siteContent.brand.logoWidth}
                height={siteContent.brand.logoHeight}
                className="h-8 w-auto object-contain"
              />
              <span className="text-[15px] font-semibold tracking-[-0.025em] text-white">
                FOMO
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B30]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="flex flex-col gap-6">
            {siteContent.nav.links.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-3xl font-semibold tracking-tight text-white/90 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/15 pt-6">
            <a
              href={siteContent.nav.ctaHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3.5 text-base font-semibold tracking-tight text-[#030303]"
            >
              <span>{siteContent.nav.ctaLabel}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
