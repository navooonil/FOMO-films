"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { siteContent } from "@/content/siteContent";
import { FomoWordmark } from "./FomoWordmark";

/**
 * Clean, architectural editorial Footer & Contact closing chapter:
 * Uncluttered two-column directory, tactile email copy pill, oversized custom
 * fomo FILMS. wordmark, and minimal colophon.
 */
export function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(siteContent.contact.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex w-full flex-col border-t border-white/15 bg-[#030303] pb-10 pt-20 text-white sm:pb-12 sm:pt-24"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 sm:px-10">
        {/* Top Clean Asymmetric Closing Band */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left: Core Story Invitation & Direct Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-display text-5xl font-bold leading-[0.94] tracking-[-0.045em] text-white sm:text-7xl lg:text-[5rem]"
            >
              {siteContent.contact.headlineStart}
              <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
                {siteContent.contact.headlineAccent}
              </span>
              <span className="text-[#FF3B30]">.</span>
            </h2>

            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-white/65 sm:text-base">
              Based in Kolkata, filming brand stories across India and
              worldwide—from first conversation to final cut.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={siteContent.contact.ctaHref}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold tracking-tight text-[#030303] transition-transform duration-200 hover:scale-[1.03] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
              >
                <span>{siteContent.contact.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-[#FF3B30] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#FF3B30]"
                      aria-hidden="true"
                    />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-3.5 w-3.5 text-white/55"
                      aria-hidden="true"
                    />
                    <span>{siteContent.contact.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Clean 2-Column Editorial Index */}
          <div className="grid grid-cols-2 gap-10 border-t border-white/12 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF3B30]">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-white/70 sm:text-base">
                <li>
                  <a href="#work" className="transition-colors hover:text-white">
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="transition-colors hover:text-white"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#how-we-work"
                    className="transition-colors hover:text-white"
                  >
                    How we work
                  </a>
                </li>
                <li>
                  <Link href="/blog" className="transition-colors hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E89B54]">
                Studio
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-white/70 sm:text-base">
                <li>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    Email us
                  </a>
                </li>
                <li>
                  <a
                    href={siteContent.contact.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>{siteContent.contact.instagramLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li className="pt-2 text-xs text-white/60 sm:text-sm">
                  Kolkata · Worldwide
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pure Full-Width Custom Wordmark in FOMO Logo Typography */}
        <div className="border-t border-white/12 pt-10">
          <FomoWordmark className="h-auto w-full select-none" />
        </div>

        {/* Minimal Colophon */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src={siteContent.brand.logoSrc}
              alt="fomo FILMS."
              width={siteContent.brand.logoWidth}
              height={siteContent.brand.logoHeight}
              className="h-7 w-auto object-contain opacity-90"
            />
            <span>
              © {new Date().getFullYear()} {siteContent.brand.name} ·{" "}
              {siteContent.brand.tagline}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
