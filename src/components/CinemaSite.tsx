"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Link from "next/link";

const WORKS: readonly [string, string, string][] = [
  [
    "Talking Head",
    "00:54",
    "A musician talks through the phrase that changed a song.",
  ],
  [
    "Documentary",
    "00:42",
    "A potter takes a bowl from wet clay to a finished rim.",
  ],
  [
    "Storytelling",
    "01:05",
    "A portrait on the coast, told through wind, fabric and a glance.",
  ],
  [
    "Brand Launch",
    "00:48",
    "A fragrance reveal built around the changing light of a single afternoon.",
  ],
  [
    "Event Film",
    "01:12",
    "A live show seen from the middle of the crowd.",
  ],
  [
    "Founder Documentary",
    "03:40",
    "A textile maker revisits the first loom on the factory floor.",
  ],
  [
    "Product Launch",
    "02:35",
    "A track day shot from the rider’s point of view and the edge of the circuit.",
  ],
  [
    "Origin Story",
    "04:15",
    "A morning on the Hooghly with a fishing family.",
  ],
  [
    "Commercial",
    "01:50",
    "A sprinter’s breathing sets the pace for a sports campaign.",
  ],
];

const SERVICES: readonly [string, string, number][] = [
  [
    "Creative direction",
    "We turn the brief into a script, storyboard and visual treatment.",
    2,
  ],
  [
    "Production",
    "We bring the crew, direct the people on camera and record sound on location.",
    5,
  ],
  [
    "Post-production",
    "We shape the edit, grade the colour and mix the sound for each screen.",
    6,
  ],
];

const PROCESS: readonly [string, string][] = [
  [
    "Listen",
    "Over coffee, we ask your team what happened before the story you usually tell.",
  ],
  [
    "Brainstorm",
    "We put ideas on the wall and work out which one deserves a film.",
  ],
  [
    "Design",
    "We sketch the frames, test the light and plan the shoot around your people.",
  ],
  [
    "Shoot & edit",
    "The crew you met at the start stays with you through the final cut.",
  ],
];

const QUESTIONS: readonly [string, string][] = [
  [
    "Can you take a film from idea to final cut?",
    "Yes. One team handles the script, shoot, edit, colour and sound.",
  ],
  [
    "Do you travel for shoots?",
    "We’re based in Kolkata and film across India and abroad.",
  ],
  [
    "Can we get vertical reels too?",
    "Yes. We plan for both 9:16 and 16:9 frames before the shoot.",
  ],
  [
    "How do you use AI?",
    "We use tools where they help. We never replace the people in our films with synthetic faces or voices. The images in this design preview are illustrative AI stills.",
  ],
  [
    "How do we start?",
    "Email hello@fomofilms.in with your idea and timing. We’ll arrange a call to talk through the scope.",
  ],
];

const delayStyle = (ms: number): CSSProperties =>
  ({ "--delay": `${ms}ms` }) as CSSProperties;

export function CinemaSite() {
  const filmRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const railRef = useRef<HTMLSpanElement | null>(null);
  const statsRef = useRef<HTMLElement | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackHidden, setPlaybackHidden] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stats, setStats] = useState([25, 120, 40]);

  const syncControl = useCallback(() => {
    const film = filmRef.current;
    if (!film) return;
    setIsPlaying(!film.paused);
  }, []);

  const startPlayback = useCallback(() => {
    const film = filmRef.current;
    if (!film) return;
    film
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        syncControl();
      });
  }, [syncControl]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      if (motion.matches && filmRef.current) {
        filmRef.current.pause();
        setIsPlaying(false);
      }
    };

    motion.addEventListener("change", onMotionChange);
    if (!motion.matches) {
      startPlayback();
    }

    return () => {
      motion.removeEventListener("change", onMotionChange);
    };
  }, [startPlayback]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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

        if (heroRef.current && window.innerWidth > 720 && !reduced) {
          const y = Math.min(window.scrollY, window.innerHeight);
          heroRef.current.style.setProperty("--hero-bg-y", `${(y * 0.14).toFixed(1)}px`);
          heroRef.current.style.setProperty("--hero-fg-y", `${(-y * 0.06).toFixed(1)}px`);
        }
      });
    };

    window.addEventListener("scroll", updateRail, { passive: true });
    updateRail();

    if (reduced) {
      return () => window.removeEventListener("scroll", updateRail);
    }

    document.documentElement.classList.add("anim-ready");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const revealVisibleAndAbove = () => {
      const triggerY = window.innerHeight * 0.98;
      for (const el of elements) {
        if (el.getAttribute("data-reveal") === "in") continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          el.setAttribute("data-reveal", "in");
        }
      }
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.setAttribute("data-reveal", "in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "40px 0px -10px 0px" }
    );

    for (const el of elements) {
      revealObserver.observe(el);
    }
    revealVisibleAndAbove();
    window.addEventListener("scroll", revealVisibleAndAbove, { passive: true });

    let statsRaf = 0;
    const statsEl = statsRef.current;
    let statsObserver: IntersectionObserver | undefined;
    if (statsEl) {
      const targets = [25, 120, 40];
      statsObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          statsObserver?.disconnect();
          const start = performance.now();
          const duration = 850;
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setStats(targets.map((v) => Math.round(v * eased)));
            if (p < 1) {
              statsRaf = window.requestAnimationFrame(step);
            }
          };
          statsRaf = window.requestAnimationFrame(step);
        },
        { threshold: 0.25 }
      );
      statsObserver.observe(statsEl);
    }

    return () => {
      window.removeEventListener("scroll", updateRail);
      window.removeEventListener("scroll", revealVisibleAndAbove);
      revealObserver.disconnect();
      statsObserver?.disconnect();
      if (statsRaf) window.cancelAnimationFrame(statsRaf);
    };
  }, []);

  const togglePlayback = () => {
    const film = filmRef.current;
    if (!film) return;
    if (film.paused) {
      startPlayback();
    } else {
      film.pause();
      setIsPlaying(false);
    }
  };

  const showStill = (index: number) => {
    setActiveIndex(index);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const activeWork = WORKS[activeIndex] ?? WORKS[0];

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
        <a className="logo" href="#top">
          <img src="/fomo.svg" alt="FOMO Films" />
        </a>

        <nav className={menuOpen ? "open" : undefined}>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <Link href="/blog">Blog</Link>
        </nav>

        <a className="call" href="#contact">
          Book a call
        </a>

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
        <section ref={heroRef} className="hero">
          <video
            id="banner"
            ref={filmRef}
            muted
            playsInline
            loop
            preload="auto"
            poster="/studio.jpg"
            src="/studio.mp4"
            aria-hidden="true"
            onPlay={syncControl}
            onPause={syncControl}
            onError={() => setPlaybackHidden(true)}
          />

          <div className="lead">
            <small>Kolkata, India &nbsp; / &nbsp; Film studio</small>
            <h1>
              Human
              <br />
              filmmaking<span>.</span>
              <br />
              <em>
                Powered by humans<span>.</span>
              </em>
            </h1>
            <a className="explore" href="#work">
              Explore work
            </a>
          </div>

          <button
            id="playback"
            type="button"
            hidden={playbackHidden}
            className={isPlaying ? "playing" : undefined}
            aria-label={`${isPlaying ? "Pause" : "Play"} background video`}
            aria-controls="banner"
            onClick={togglePlayback}
          >
            <span />
          </button>
        </section>

        <section ref={statsRef} className="stats">
          <div data-reveal="" style={delayStyle(0)}>
            {stats[0]}
            <span>+</span> <b>brands</b>
          </div>
          <div data-reveal="" style={delayStyle(80)}>
            {stats[1]}K<span>+</span> <b>people engaged</b>
          </div>
          <div data-reveal="" style={delayStyle(160)}>
            {stats[2]}
            <span>+</span> <b>creators</b>
          </div>
        </section>

        <section id="work">
          <small data-reveal="">
            Portfolio preview &nbsp; / &nbsp; AI concept stills
          </small>
          <h2 data-reveal="">
            Short <em>form</em>
          </h2>
          <div className="short gallery">
            {WORKS.slice(0, 5).map(([title, duration], idx) => (
              <button
                key={title}
                type="button"
                data-reveal=""
                style={delayStyle(idx * 60)}
                aria-label={`View ${title} concept`}
                onClick={() => showStill(idx)}
              >
                <div className="frame">
                  <img alt="" src={`/${idx}.jpg`} />
                </div>
                <strong>
                  {title}
                  <time>{duration}</time>
                </strong>
              </button>
            ))}
          </div>

          <h2 data-reveal="">
            Long <em>form</em>
          </h2>
          <div className="long gallery">
            {WORKS.slice(5).map(([title, duration], offset) => {
              const idx = offset + 5;
              return (
                <button
                  key={title}
                  type="button"
                  data-reveal=""
                  style={delayStyle(offset * 80)}
                  aria-label={`View ${title} concept`}
                  onClick={() => showStill(idx)}
                >
                  <img alt="" src={`/${idx}.jpg`} />
                  <strong>
                    {title}
                    <time>{duration}</time>
                  </strong>
                </button>
              );
            })}
          </div>
        </section>

        <section id="services">
          <h2 data-reveal="">Services</h2>
          <div className="services">
            {SERVICES.map(([title, copy, imgIndex], idx) => (
              <article
                key={title}
                data-reveal=""
                style={delayStyle(idx * 90)}
              >
                <div className="frame">
                  <img alt="" src={`/${imgIndex}.jpg`} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process">
          <h2 data-reveal="">
            How we <em>work</em>
          </h2>
          <div className="process">
            {PROCESS.map(([title, copy], idx) => (
              <article
                key={title}
                data-reveal=""
                style={delayStyle(idx * 80)}
              >
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq">
          <h2 data-reveal="">FAQ</h2>
          <div className="questions">
            {QUESTIONS.map(([title, copy], idx) => (
              <details
                key={title}
                data-reveal=""
                style={delayStyle(idx * 55)}
              >
                <summary>{title}</summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
        </section>

        <footer id="contact">
          <small data-reveal="">
            Kolkata, India &nbsp; / &nbsp; Available worldwide
          </small>
          <h2 data-reveal="">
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
            © 2026 FOMO Films <a href="#top">Back to top</a>
          </div>
        </footer>
      </main>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDialog();
          }
        }}
      >
        <button className="close" type="button" onClick={closeDialog}>
          Close ×
        </button>
        <img alt="" src={`/${activeIndex}.jpg`} />
        <h3>
          {activeWork[0]} / {activeWork[1]}
        </h3>
        <p>{activeWork[2]}</p>
        <small>AI concept still · Preview only</small>
        <br />
        <button
          className="next"
          type="button"
          onClick={() => showStill((activeIndex + 1) % WORKS.length)}
        >
          Next still
        </button>
      </dialog>
    </>
  );
}
