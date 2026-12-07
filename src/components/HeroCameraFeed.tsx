"use client";

import { useEffect, useState } from "react";

interface HeroCameraFeedProps {
  hasMp4: boolean;
  hasWebm: boolean;
  mp4Src: string;
  webmSrc: string;
  posterSrc: string;
  reducedMotion: boolean;
}

type BeatIndex = 0 | 1 | 2;

const BEATS: readonly {
  code: string;
  label: string;
  shortLabel: string;
  tc: string;
  lens: string;
  durationMs: number;
}[] = [
  {
    code: "01",
    label: "STORYBOARDING",
    shortLabel: "BOARD",
    tc: "01:12:04:08",
    lens: "24MM · PRE",
    durationMs: 1150,
  },
  {
    code: "02",
    label: "SHOOTING",
    shortLabel: "SHOOT",
    tc: "01:18:22:19",
    lens: "50MM · AF-C",
    durationMs: 1550,
  },
  {
    code: "03",
    label: "EDITING",
    shortLabel: "EDIT",
    tc: "01:24:09:23",
    lens: "24P · CUT",
    durationMs: 1150,
  },
];

/**
 * Animated cinema camera viewfinder monitor in the hero center:
 * Cycles rapidly ("in a jiffy") with crisp shutter flash-cuts across three human creators —
 * Storyboarding, Shooting (DP framing a small subject in the middle), and Editing —
 * inside a continuous live camera HUD interface. Plays real hero.mp4 when present.
 */
export function HeroCameraFeed({
  hasMp4,
  hasWebm,
  mp4Src,
  webmSrc,
  posterSrc,
  reducedMotion,
}: HeroCameraFeedProps) {
  const hasVideoFiles = hasMp4 || hasWebm;
  const [beat, setBeat] = useState<BeatIndex>(1); // Start on signature "shooting guy in the middle" shot
  const [cutCount, setCutCount] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reducedMotion || hasVideoFiles) return;

    const beatTimeout = window.setTimeout(() => {
      setBeat((prev) => (((prev + 1) % 3) as BeatIndex));
      setCutCount((prev) => prev + 1);
    }, BEATS[beat].durationMs);

    return () => window.clearTimeout(beatTimeout);
  }, [beat, reducedMotion, hasVideoFiles]);

  // Live timecode & audio meter ticker inside the viewfinder HUD
  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setTick((prev) => (prev + 1) % 24);
    }, 125);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const activeBeat = BEATS[beat];
  const frameStr = String(tick).padStart(2, "0");

  return (
    <div className="relative w-full max-w-[470px] select-none">
      {/* Matte-black field-monitor housing */}
      <div className="relative overflow-hidden rounded-[12px] border border-white/20 bg-[#08080A] p-2 shadow-[0_32px_70px_rgba(0,0,0,0.85)]">
        {/* Top hardware rail with tally LED (single-line at all widths) */}
        <div className="mb-1.5 flex items-center justify-between gap-2 px-1.5">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30] shadow-[0_0_8px_#FF3B30]"
              aria-hidden="true"
            />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
              FOMO MON-01
            </span>
          </div>
          <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
            SDI · {activeBeat.lens}
          </span>
        </div>

        {/* 16:10 Camera Viewfinder Screen */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#040405]">
          {hasVideoFiles ? (
            <video
              className="h-full w-full object-cover"
              poster={posterSrc}
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="FOMO Films human production reel inside camera monitor"
            >
              {hasWebm && <source src={webmSrc} type="video/webm" />}
              {hasMp4 && <source src={mp4Src} type="video/mp4" />}
            </video>
          ) : (
            <div className="relative h-full w-full">
              {/* Scene 0: Person 1 Storyboarding in a jiffy */}
              {beat === 0 && (
                <svg
                  viewBox="0 0 480 300"
                  className="h-full w-full"
                  aria-label="Filmmaker storyboarding shot frames rapidly"
                >
                  <defs>
                    <radialGradient id="sbLamp" cx="58%" cy="32%" r="62%">
                      <stop offset="0%" stopColor="#F1EBE1" stopOpacity="0.14" />
                      <stop offset="55%" stopColor="#FF3B30" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#040405" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="480" height="300" fill="#050507" />
                  <rect width="480" height="300" fill="url(#sbLamp)" />

                  {/* Desk surface perspective */}
                  <polygon
                    points="35,295 120,145 455,145 475,295"
                    fill="#0D0D10"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />

                  {/* Overhead studio lamp arm */}
                  <path
                    d="M395 0 L355 54 L320 68"
                    fill="none"
                    stroke="#2B2C32"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <polygon points="300,72 342,56 352,82 292,88" fill="#1B1C20" />
                  <polygon
                    points="296,86 348,80 390,195 210,195"
                    fill="rgba(241,235,225,0.04)"
                  />

                  {/* Storyboard sheet & 4 shot frames */}
                  <polygon
                    points="158,256 198,162 394,162 366,256"
                    fill="#18171A"
                    stroke="rgba(241,235,225,0.38)"
                    strokeWidth="1.2"
                  />
                  {/* Panel 1 */}
                  <rect
                    x="208"
                    y="172"
                    width="66"
                    height="34"
                    rx="2"
                    fill="#0A0A0D"
                    stroke="rgba(255,255,255,0.22)"
                  />
                  <circle cx="241" cy="186" r="5" fill="#F1EBE1" />
                  <path d="M233 200 c2 -8 14 -8 16 0" fill="#F1EBE1" />
                  {/* Panel 2 (red highlight active panel) */}
                  <rect
                    x="286"
                    y="172"
                    width="68"
                    height="34"
                    rx="2"
                    fill="#0A0A0D"
                    stroke="#FF3B30"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="296"
                    y1="192"
                    x2="342"
                    y2="184"
                    stroke="#FF3B30"
                    strokeWidth="2.2"
                  >
                    {!reducedMotion && (
                      <animate
                        attributeName="x2"
                        values="298;344;332"
                        dur="0.45s"
                        repeatCount="indefinite"
                      />
                    )}
                  </line>
                  {/* Panel 3 & 4 */}
                  <rect
                    x="190"
                    y="216"
                    width="72"
                    height="32"
                    rx="2"
                    fill="#0A0A0D"
                    stroke="rgba(255,255,255,0.16)"
                  />
                  <rect
                    x="274"
                    y="216"
                    width="76"
                    height="32"
                    rx="2"
                    fill="#0A0A0D"
                    stroke="rgba(255,255,255,0.16)"
                  />

                  {/* Storyboard artist torso & rapidly sketching arm */}
                  <g>
                    <circle
                      cx="122"
                      cy="108"
                      r="22"
                      fill="#16171B"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M64 252 C70 176 92 142 128 142 C158 142 178 168 186 218 L142 256 Z"
                      fill="#121317"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="1.2"
                    />
                    {/* Sketching forearm + red pen */}
                    <g>
                      {!reducedMotion && (
                        <animateTransform
                          attributeName="transform"
                          type="translate"
                          values="0,0; 14,-6; -4,5; 10,-3; 0,0"
                          dur="0.6s"
                          repeatCount="indefinite"
                        />
                      )}
                      <path
                        d="M150 184 L298 190 L306 198 L148 206 Z"
                        fill="#1E1F25"
                        stroke="rgba(255,255,255,0.2)"
                      />
                      <line
                        x1="302"
                        y1="194"
                        x2="322"
                        y2="186"
                        stroke="#FF3B30"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </svg>
              )}

              {/* Scene 1: Someone shooting a small guy in the middle */}
              {beat === 1 && (
                <svg
                  viewBox="0 0 480 300"
                  className="h-full w-full"
                  aria-label="Camera operator shooting a small subject standing in the middle"
                >
                  <defs>
                    <radialGradient id="centerSpot" cx="50%" cy="54%" r="48%">
                      <stop offset="0%" stopColor="#F1EBE1" stopOpacity="0.2" />
                      <stop offset="45%" stopColor="#FF3B30" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#040405" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="lensCone" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.24" />
                      <stop offset="65%" stopColor="#F1EBE1" stopOpacity="0.07" />
                      <stop offset="100%" stopColor="#F1EBE1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <rect width="480" height="300" fill="#050507" />
                  <rect width="480" height="300" fill="url(#centerSpot)" />

                  {/* Studio cyclorama floor horizon & back light stand */}
                  <line
                    x1="0"
                    y1="232"
                    x2="480"
                    y2="232"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="240"
                    cy="242"
                    rx="72"
                    ry="11"
                    fill="rgba(241,235,225,0.11)"
                  />

                  {/* Background C-stand on far right */}
                  <path
                    d="M398 54 L398 232 M380 242 L398 228 L416 242"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="2"
                    fill="none"
                  />
                  <rect
                    x="376"
                    y="44"
                    width="34"
                    height="20"
                    rx="2"
                    transform="rotate(-18 393 54)"
                    fill="#1A1B20"
                    stroke="rgba(255,255,255,0.22)"
                  />

                  {/* Camera optical beam from DP toward the small guy in the middle */}
                  <polygon
                    points="132,148 258,108 258,236 132,162"
                    fill="url(#lensCone)"
                  />

                  {/* SMALL GUY STANDING DEAD IN THE MIDDLE */}
                  <g>
                    {!reducedMotion && (
                      <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0,0; 0,-2; 0,0"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    )}
                    <ellipse cx="240" cy="240" rx="18" ry="4.5" fill="rgba(0,0,0,0.75)" />
                    <line
                      x1="234"
                      y1="204"
                      x2="231"
                      y2="238"
                      stroke="#E5DFD5"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="246"
                      y1="204"
                      x2="249"
                      y2="238"
                      stroke="#CFC8BD"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M227 166 C227 159 253 159 253 166 L251 206 L229 206 Z"
                      fill="#F1EBE1"
                    />
                    <circle cx="240" cy="147" r="10.5" fill="#F1EBE1" />
                    <path
                      d="M228 171 L215 180 L221 186"
                      fill="none"
                      stroke="#E5DFD5"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M252 171 L266 164"
                      fill="none"
                      stroke="#F1EBE1"
                      strokeWidth="4"
                      strokeLinecap="round"
                    >
                      {!reducedMotion && (
                        <animate
                          attributeName="d"
                          values="M252 171 L266 164; M252 171 L268 176; M252 171 L266 164"
                          dur="0.8s"
                          repeatCount="indefinite"
                        />
                      )}
                    </path>
                  </g>

                  {/* Active Autofocus tracking box locked onto the small guy in the middle */}
                  <g stroke="#FF3B30" strokeWidth="1.6" fill="none">
                    <path d="M210 138 V130 H218 M262 130 H270 V138 M210 238 V246 H218 M262 246 H270 V238" />
                    <rect
                      x="224"
                      y="133"
                      width="32"
                      height="26"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                      opacity="0.75"
                    />
                  </g>
                  <text
                    x="240"
                    y="258"
                    textAnchor="middle"
                    fill="#FF3B30"
                    fontSize="7.5"
                    fontFamily="monospace"
                    letterSpacing="2"
                  >
                    AF LOCK · SUBJECT
                  </text>

                  {/* FILMMAKER / DP ON LEFT SHOOTING THE SMALL GUY */}
                  <g>
                    {!reducedMotion && (
                      <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0,0; 3,-1.5; 0,0"
                        dur="1.5s"
                        repeatCount="indefinite"
                      />
                    )}
                    <line
                      x1="72"
                      y1="200"
                      x2="60"
                      y2="256"
                      stroke="#1B1C20"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="92"
                      y1="200"
                      x2="104"
                      y2="256"
                      stroke="#151619"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M56 138 C56 124 106 124 108 142 L102 204 L60 204 Z"
                      fill="#1F2026"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="84"
                      cy="108"
                      r="16"
                      fill="#23242B"
                      stroke="rgba(255,255,255,0.24)"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="78"
                      y="132"
                      width="48"
                      height="26"
                      rx="3"
                      fill="#2B2D34"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="124"
                      y="137"
                      width="18"
                      height="16"
                      rx="2"
                      fill="#111215"
                      stroke="#FF3B30"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M72 152 L102 162 L118 152"
                      fill="none"
                      stroke="#2B2C34"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="94" cy="140" r="2.6" fill="#FF3B30" />
                  </g>
                </svg>
              )}

              {/* Scene 2: Person 3 Editing rapidly on timeline */}
              {beat === 2 && (
                <svg
                  viewBox="0 0 480 300"
                  className="h-full w-full"
                  aria-label="Film editor slicing clips on a multi-track timeline"
                >
                  <defs>
                    <radialGradient id="editGlow" cx="50%" cy="42%" r="60%">
                      <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.16" />
                      <stop offset="50%" stopColor="#F1EBE1" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#040405" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="480" height="300" fill="#060608" />
                  <rect width="480" height="300" fill="url(#editGlow)" />

                  <rect
                    x="74"
                    y="44"
                    width="332"
                    height="156"
                    rx="7"
                    fill="#0C0C0F"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="88"
                    y="56"
                    width="174"
                    height="78"
                    rx="3"
                    fill="#141418"
                    stroke="rgba(255,255,255,0.12)"
                  />
                  <circle cx="175" cy="90" r="10" fill="#F1EBE1" opacity="0.85" />
                  <path d="M162 114 c3 -12 23 -12 26 0" fill="#F1EBE1" opacity="0.85" />

                  <rect
                    x="272"
                    y="56"
                    width="120"
                    height="78"
                    rx="3"
                    fill="#101014"
                    stroke="rgba(255,255,255,0.12)"
                  />
                  <path
                    d="M282 118 Q304 72 326 106 T382 84"
                    fill="none"
                    stroke="#FF3B30"
                    strokeWidth="2"
                  />
                  <path
                    d="M282 122 Q314 96 346 86 T382 112"
                    fill="none"
                    stroke="rgba(241,235,225,0.55)"
                    strokeWidth="1.4"
                  />

                  <rect x="88" y="144" width="304" height="44" rx="2" fill="#08080A" />
                  <rect x="94" y="150" width="66" height="14" rx="2" fill="#2A2B32" />
                  <rect x="164" y="150" width="92" height="14" rx="2" fill="#FF3B30" opacity="0.85" />
                  <rect x="260" y="150" width="54" height="14" rx="2" fill="#F1EBE1" opacity="0.75" />
                  <rect x="318" y="150" width="66" height="14" rx="2" fill="#2A2B32" />
                  <rect x="94" y="168" width="144" height="12" rx="2" fill="#1C1D22" />
                  <rect x="242" y="168" width="142" height="12" rx="2" fill="#23242B" />

                  <line
                    x1="210"
                    y1="142"
                    x2="210"
                    y2="192"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  >
                    {!reducedMotion && (
                      <animate
                        attributeName="x1"
                        values="110;360;190;295"
                        dur="0.8s"
                        repeatCount="indefinite"
                      />
                    )}
                    {!reducedMotion && (
                      <animate
                        attributeName="x2"
                        values="110;360;190;295"
                        dur="0.8s"
                        repeatCount="indefinite"
                      />
                    )}
                  </line>

                  <circle
                    cx="152"
                    cy="184"
                    r="23"
                    fill="#16171C"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M94 298 C100 226 120 208 152 208 C184 208 206 226 212 298 Z"
                    fill="#111216"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="290" cy="242" rx="18" ry="8" fill="#23242B">
                    {!reducedMotion && (
                      <animate
                        attributeName="cx"
                        values="286;298;286"
                        dur="0.45s"
                        repeatCount="indefinite"
                      />
                    )}
                  </ellipse>
                </svg>
              )}
            </div>
          )}

          {/* Crisp 120ms CSS shutter flash-cut pulse triggered cleanly per beat change */}
          {cutCount > 0 && !reducedMotion && (
            <div
              key={`flash-${cutCount}`}
              aria-hidden="true"
              className="animate-shutter-flash pointer-events-none absolute inset-0 z-20 bg-[#F1EBE1]"
            />
          )}

          {/* CONTINUOUS CAMERA VIEWFINDER HUD INTERFACE OVER THE WHOLE VIDEO */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-3 sm:p-4"
          >
            {/* Viewfinder corner frame brackets */}
            <span className="absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l-[1.5px] border-t-[1.5px] border-white/60" />
            <span className="absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r-[1.5px] border-t-[1.5px] border-white/60" />
            <span className="absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-white/60" />
            <span className="absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-white/60" />

            {/* Top HUD telemetry */}
            <div className="flex items-center justify-between px-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#030303]/70 px-1.5 py-0.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-[#FF3B30] ${
                      !reducedMotion && tick % 8 < 4 ? "opacity-100" : "opacity-45"
                    }`}
                  />
                  <span>REC</span>
                </span>
                <span className="text-white/75">
                  {activeBeat.tc.slice(0, -2)}
                  {frameStr}
                </span>
              </div>

              <div className="flex items-center gap-2 text-white/65">
                <span className="hidden sm:inline">4K RAW</span>
                <span>24.00P</span>
              </div>
            </div>

            {/* Center optical crosshair ticks */}
            <div className="pointer-events-none flex items-center justify-center opacity-35">
              <div className="relative h-5 w-5">
                <span className="absolute left-1/2 top-0 h-1.5 w-[1px] -translate-x-1/2 bg-white" />
                <span className="absolute bottom-0 left-1/2 h-1.5 w-[1px] -translate-x-1/2 bg-white" />
                <span className="absolute left-0 top-1/2 h-[1px] w-1.5 -translate-y-1/2 bg-white" />
                <span className="absolute right-0 top-1/2 h-[1px] w-1.5 -translate-y-1/2 bg-white" />
              </div>
            </div>

            {/* Bottom HUD bar: Live beat indicator + exposure + audio dB meters */}
            <div className="flex items-end justify-between gap-2 px-1.5">
              <div className="flex items-center gap-1.5">
                {BEATS.map((item, idx) => (
                  <span
                    key={item.code}
                    className={`whitespace-nowrap rounded-[2px] px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                      beat === idx
                        ? "bg-[#FF3B30] font-semibold text-white"
                        : "bg-[#030303]/75 text-white/50"
                    }`}
                  >
                    <span className="hidden sm:inline">
                      {item.code} {item.label}
                    </span>
                    <span className="sm:hidden">
                      {item.code} {item.shortLabel}
                    </span>
                  </span>
                ))}
              </div>

              {/* Exposure + live stereo audio meters */}
              <div className="hidden items-center gap-2 sm:flex">
                <span className="whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/60">
                  T2.0 · 180°
                </span>
                <div className="flex items-end gap-[2px]">
                  {[0, 1, 2, 3, 4].map((bar) => {
                    const active = ((tick + bar * 3) % 5) >= bar;
                    return (
                      <span
                        key={bar}
                        className={`w-[2.5px] transition-all duration-100 ${
                          bar === 4 ? "bg-[#FF3B30]" : "bg-white/75"
                        }`}
                        style={{
                          height: active ? `${5 + bar * 2.2}px` : "3px",
                          opacity: active ? 0.95 : 0.25,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
