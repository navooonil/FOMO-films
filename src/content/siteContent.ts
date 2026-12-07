export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BrandLogoSlot {
  id: string;
  name: string;
  src?: string;
}

export interface StatCounterItem {
  id: string;
  value: number;
  unit?: string;
  label: string;
}

export interface ServiceCardItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
  videoSrc: string;
}

export interface ReelWorkItem {
  id: string;
  number: string;
  title: string;
  format: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  placeholderLabel: string;
}

export interface LongFormWorkItem {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
  videoSrc: string;
  posterSrc: string;
  placeholderLabel: string;
}

export interface ProcessStepItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  humanNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteContent = {
  brand: {
    name: "FOMO Films",
    tagline: "Powered by humans.",
    location: "Kolkata · Worldwide",
    logoSrc: "/images/fomo-logo.png",
    logoWidth: 281,
    logoHeight: 351,
  },
  nav: {
    links: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Blog", href: "/blog" },
    ] satisfies NavLinkItem[],
    ctaLabel: "Book a call",
    ctaHref: "#contact",
  },
  hero: {
    videoMp4: "/video/hero.mp4",
    videoWebm: "/video/hero.webm",
    poster: "/video/hero-poster.jpg",
    headlineLine1: "The Human Studio",
    headlineLine2: "for Brand Stories.",
    headlineStart: "Powered by ",
    headlineFocus: "humans",
    description:
      "Brand films, reels, documentaries, and post. From first story beat to final cut.",
    primaryCta: { label: "Book a call", href: "#contact" },
    secondaryCta: { label: "View our work", href: "#work" },
    servicesInline: [
      "Creative Direction",
      "Pre-production",
      "Production",
      "Post-production",
    ],
  },
  logos: [
    { id: "brand-01", name: "Brand 01" },
    { id: "brand-02", name: "Brand 02" },
    { id: "brand-03", name: "Brand 03" },
    { id: "brand-04", name: "Brand 04" },
    { id: "brand-05", name: "Brand 05" },
    { id: "brand-06", name: "Brand 06" },
  ] satisfies BrandLogoSlot[],
  /**
   * Editable placeholder counters — swap in real FOMO Films numbers when ready.
   */
  numbers: [
    { id: "brands", value: 25, label: "Brands worked with" },
    { id: "people", value: 120, unit: "K", label: "People engaged" },
    { id: "creators", value: 40, label: "Creators worked with" },
  ] satisfies StatCounterItem[],
  work: {
    eyebrow: "Work",
    ctaLabel: "Book a call",
    ctaHref: "#contact",
    shortForm: {
      eyebrow: "01 · Short Form",
      headingStart: "Our ",
      headingItalic: "short form",
      headingEnd: " videos",
      subcopy: "Vertical cuts for Instagram Reels and brand stories.",
      endCardTitle: "Want short form videos like these?",
      reels: [
        {
          id: "reel-01",
          number: "01",
          title: "Talking Head",
          format: "Insta Reel · 9:16",
          duration: "00:54",
          videoSrc: "/video/reel-01.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "REEL 01 // /public/video/reel-01.mp4",
        },
        {
          id: "reel-02",
          number: "02",
          title: "Documentary",
          format: "Insta Reel · 9:16",
          duration: "00:42",
          videoSrc: "/video/reel-02.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "REEL 02 // /public/video/reel-02.mp4",
        },
        {
          id: "reel-03",
          number: "03",
          title: "Storytelling",
          format: "Insta Reel · 9:16",
          duration: "01:05",
          videoSrc: "/video/reel-03.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "REEL 03 // /public/video/reel-03.mp4",
        },
        {
          id: "reel-04",
          number: "04",
          title: "Brand Launch",
          format: "Insta Reel · 9:16",
          duration: "00:48",
          videoSrc: "/video/reel-04.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "REEL 04 // /public/video/reel-04.mp4",
        },
        {
          id: "reel-05",
          number: "05",
          title: "Event Film",
          format: "Insta Reel · 9:16",
          duration: "01:12",
          videoSrc: "/video/reel-05.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "REEL 05 // /public/video/reel-05.mp4",
        },
      ] satisfies ReelWorkItem[],
    },
    longForm: {
      eyebrow: "02 · Long Form",
      headingStart: "Our ",
      headingItalic: "long form",
      headingEnd: " videos",
      subcopy: "Unhurried 16:9 brand stories, documentaries and launch films.",
      films: [
        {
          id: "film-01",
          number: "01",
          title: "Founder Documentary",
          category: "Brand Film · 16:9",
          duration: "03:40",
          summary: "An intimate look inside the people, late nights, and decisions behind the brand.",
          videoSrc: "/video/film-01.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "FILM 01 // /public/video/film-01.mp4",
        },
        {
          id: "film-02",
          number: "02",
          title: "Product Launch",
          category: "Launch Film · 16:9",
          duration: "02:35",
          summary: "High-craft storytelling built to introduce your product with clarity and soul.",
          videoSrc: "/video/film-02.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "FILM 02 // /public/video/film-02.mp4",
        },
        {
          id: "film-03",
          number: "03",
          title: "Origin Story",
          category: "Documentary · 16:9",
          duration: "04:15",
          summary: "Shot on location in Kolkata following real conversations from pre to post.",
          videoSrc: "/video/film-03.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "FILM 03 // /public/video/film-03.mp4",
        },
        {
          id: "film-04",
          number: "04",
          title: "Commercial",
          category: "Cinema Cut · 16:9",
          duration: "01:50",
          summary: "Natural light, sync sound, and human emotion sculpted in our edit suite.",
          videoSrc: "/video/film-04.mp4",
          posterSrc: "/video/hero-poster.jpg",
          placeholderLabel: "FILM 04 // /public/video/film-04.mp4",
        },
      ] satisfies LongFormWorkItem[],
    },
  },
  services: {
    eyebrow: "Services · End-to-End Craft",
    headingStart: "All ",
    headingAccent: "Productions",
    ctaLabel: "Book a call",
    ctaHref: "#contact",
    items: [
      {
        id: "creative-direction",
        number: "01",
        title: "Creative Direction",
        description:
          "Finding the human truth at the heart of your brand and shaping the visual language around it.",
        deliverables: "Concept · Narrative · Visual treatment",
        videoSrc: "/video/service-creative.mp4",
      },
      {
        id: "production",
        number: "02",
        title: "Production",
        description:
          "On-set direction, cinematography, and sync sound—capturing real people and unscripted human moments.",
        deliverables: "Cinematography · Direction · Sync Sound",
        videoSrc: "/video/service-production.mp4",
      },
      {
        id: "post-production",
        number: "03",
        title: "Post-Production",
        description:
          "Edit, colour grading and sound finished in-house by the same team that heard your story from day one.",
        deliverables: "Editorial · Colour grade · Sound mix",
        videoSrc: "/video/service-post.mp4",
      },
    ] satisfies ServiceCardItem[],
  },
  howWeWork: {
    eyebrow: "How we work",
    headingStart: "How we ",
    headingAccent: "work",
    subcopy: "Real conversations, messy walls, intentional design, and human hands from start to finish.",
    ctaLabel: "Book a call",
    ctaHref: "#contact",
    steps: [
      {
        number: "01",
        tag: "Work · Listen",
        title: "We listen before we shoot.",
        description:
          "Every project starts over coffee and an open notebook. We sit with your founders and team to find the unfiltered truth behind what you built.",
        humanNote: "No templates—just honest questions until the real story surfaces.",
      },
      {
        number: "02",
        tag: "Brainstorm",
        title: "Messy walls, sharp angles.",
        description:
          "We pull threads apart on paper—pinning hooks, cutting clichés, and arguing for the moments people will actually remember.",
        humanNote: "Ten rough cards on the table to earn one unforgettable idea.",
      },
      {
        number: "03",
        tag: "Design",
        title: "Frame, rhythm & look.",
        description:
          "Before a camera rolls, we sketch shot boards, map lighting moods, and choose lenses tailored to your subject's energy.",
        humanNote: "Every cut, colour tone, and pause is designed around emotion.",
      },
      {
        number: "04",
        tag: "Do It",
        title: "One crew, camera to cut.",
        description:
          "The people who heard your story on day one are the same hands shooting on location and sculpting sound and colour in our edit suite.",
        humanNote: "Technology helps—human taste decides what makes the final frame.",
      },
    ] satisfies ProcessStepItem[],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions, answered.",
    items: [
      {
        id: "scope",
        question: "Do you handle everything from concept to final edit?",
        answer:
          "Yes. From creative direction and pre-production scripting to on-set shooting, editing, colour grading and sound design, one team stays with your story end to end.",
      },
      {
        id: "location",
        question: "Where is FOMO Films based, and do you travel for shoots?",
        answer:
          "We are based in Kolkata and shoot brand stories on location across India and worldwide.",
      },
      {
        id: "reels",
        question: "Do you produce vertical Insta Reels alongside main brand films?",
        answer:
          "Yes. Every production can be framed and edited natively for vertical 9:16 Insta Reels as well as widescreen hero and documentary cuts.",
      },
      {
        id: "ai",
        question: "How do you approach AI tools in your workflow?",
        answer:
          "Technology helps where it makes the work better, but we never replace real human stories with synthetic faces or voices. Taste, judgement and emotion stay human.",
      },
      {
        id: "start",
        question: "How do we start a project with you?",
        answer:
          "Book a call or write to hello@fomofilms.in. We start with an honest conversation about what you're building and map out scope and timeline from there.",
      },
    ] satisfies FaqItem[],
  },
  contact: {
    eyebrow: "Kolkata · Worldwide",
    headlineStart: "Let's tell your ",
    headlineAccent: "story",
    ctaLabel: "Book a call",
    ctaHref: "mailto:hello@fomofilms.in?subject=FOMO%20Films%20Project%20Inquiry",
    email: "hello@fomofilms.in",
    instagramLabel: "@fomofilms",
    instagramHref: "https://instagram.com/",
  },
} as const;
