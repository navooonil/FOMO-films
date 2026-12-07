import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { siteContent } from "@/content/siteContent";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#030303] text-white">
      <Navbar />
      <main className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col justify-center px-6 py-32 sm:px-10">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF3B30]">
          Journal · {siteContent.brand.name}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl">
          Notes from set, coming{" "}
          <span className="font-serif italic font-normal text-[#FF3B30]">
            soon
          </span>
          .
        </h1>
        <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-white/65">
          Stories from our shoots, pre-production conversations, and behind-the-scenes craft in Kolkata and beyond.
        </p>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
