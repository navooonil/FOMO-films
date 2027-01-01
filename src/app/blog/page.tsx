"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const NOTES: readonly [string, string, string][] = [
  [
    "01 · Craft",
    "Why we start with coffee, not a camera",
    "Before lenses or lighting plots enter the room, we spend hours listening to the people behind a brand—because the real story lives in the pauses nobody writes into a brief.",
  ],
  [
    "02 · Humans",
    "Imperfect voices build more trust than gloss",
    "A rehearsed script sounds like an ad in three seconds. Real human cadence—a laugh, a hesitation, an unguarded memory—holds attention without tricks.",
  ],
  [
    "03 · Studio",
    "Pre to post under one roof",
    "When the same crew shapes the treatment, pulls focus on location, and grades the final cut, nothing of the original emotion gets lost in handoffs.",
  ],
];

export default function BlogPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const railRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let rafPending = false;
    const updateRail = () => {
      if (rafPending || !railRef.current) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        if (!railRef.current) return;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        railRef.current.style.transform = `scaleX(${progress})`;
      });
    };

    window.addEventListener("scroll", updateRail, { passive: true });
    updateRail();
    return () => window.removeEventListener("scroll", updateRail);
  }, []);

  return (
    <>
      <div className="scroll-rail" aria-hidden="true">
        <span ref={railRef} />
      </div>

      <header
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) {
            setMenuOpen(false);
          }
        }}
      >
        <Link className="logo" href="/">
          <img src="/fomo.svg" alt="FOMO Films" />
        </Link>

        <nav className={menuOpen ? "open" : undefined}>
          <Link href="/#work">Work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#process">Process</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        <Link className="call" href="/#contact">
          Book a call
        </Link>

        <button
          id="menu"
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          Menu
        </button>
      </header>

      <main>
        <section className="blog-head">
          <small>Kolkata, India &nbsp; / &nbsp; Field notes</small>
          <h1>
            Notes from <em>set</em>
            <span>.</span>
          </h1>
          <p>
            Dispatches on human-led storytelling, conversations before cameras
            roll, and finishing brand films in Kolkata.
          </p>
        </section>

        <section>
          <div className="blog-list">
            {NOTES.map(([tag, title, copy]) => (
              <article key={title}>
                <small>{tag}</small>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <footer id="contact">
          <small>Kolkata, India &nbsp; / &nbsp; Available worldwide</small>
          <h2>
            Let’s tell <em>your story.</em>
          </h2>
          <a
            className="call"
            href="mailto:hello@fomofilms.in?subject=FOMO%20Films%20%E2%80%94%20Call%20request&body=Hi%20FOMO%2C%20I%27d%20like%20to%20schedule%20a%20call%20about%20"
          >
            Request a call
          </a>
          <a href="mailto:hello@fomofilms.in">hello@fomofilms.in</a>
          <div className="end">
            © 2026 FOMO Films <Link href="/">Back home</Link>
          </div>
        </footer>
      </main>
    </>
  );
}
