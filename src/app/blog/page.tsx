import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { siteContent } from "@/content/siteContent";

const JOURNAL_NOTES = [
  {
    number: "01",
    tag: "Craft · Listen",
    title: "Why we start with coffee, not a camera",
    excerpt:
      "Before lenses or lighting plots enter the room, we spend hours listening to the founders and people behind a brand—because the real story lives in the pauses and small details nobody writes into a brief.",
  },
  {
    number: "02",
    tag: "Humans · Voice",
    title: "Imperfect voices build more trust than gloss",
    excerpt:
      "A rehearsed script sounds like an ad in three seconds. Real human cadence—a laugh, a hesitation, an unguarded memory—holds attention without tricks.",
  },
  {
    number: "03",
    tag: "Kolkata · Studio",
    title: "Pre to post under one roof",
    excerpt:
      "When the same crew shapes the treatment, pulls focus on location, and grades the final cut, nothing of the original emotion gets lost in handoffs.",
  },
] as const;

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#030303] text-white">
      <Navbar />
      <main className="mx-auto flex w-full max-w-[1360px] flex-col px-6 pb-20 pt-32 sm:px-10 sm:pt-36">
        <div className="border-b border-white/15 pb-10">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF3B30]">
            Journal · {siteContent.brand.name}
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[0.96] tracking-[-0.045em] sm:text-7xl">
            Notes from{" "}
            <span className="font-serif text-[1.12em] font-normal italic text-[#FF3B30]">
              set
            </span>
            .
          </h1>
          <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-white/70">
            Field notes on human-led storytelling, pre-production conversations,
            and cinema craft from our crew in Kolkata.
          </p>
        </div>

        <div className="divide-y divide-white/12 border-b border-white/12">
          {JOURNAL_NOTES.map((note) => (
            <article
              key={note.number}
              className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <div className="flex items-baseline gap-4 sm:col-span-3">
                <span className="font-serif text-3xl italic text-[#FF3B30]">
                  {note.number}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                  {note.tag}
                </span>
              </div>
              <div className="sm:col-span-9">
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                  {note.title}
                </h2>
                <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-white/70 sm:text-base">
                  {note.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FF3B30] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3B30]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
