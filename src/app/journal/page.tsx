import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal — Running Science, Design & Care",
  description:
    "Editorial stories on footwear engineering, carbon cushioning science, minimalist sneaker design, and knit care.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
        AURA Journal
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
        Stories engineered for motion.
      </h1>
      <p className="mt-2 max-w-xl text-sm text-[#6e6e73]">
        Deep dives into materials, biomechanics, studio craft, and minimalist sneaker care.
      </p>

      <div className="mt-12 grid gap-7 md:grid-cols-3">
        {JOURNAL_ARTICLES.map((a) => (
          <Link
            key={a.slug}
            href={`/journal/${a.slug}`}
            className="group hairline-card flex flex-col overflow-hidden rounded-[28px] bg-white transition hover:shadow-xl"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#111113]">
              <img
                src={a.coverImage}
                alt={a.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
                  <span className="text-[#c8a97e]">{a.category}</span>
                  <span>·</span>
                  <span>{a.readTime}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold tracking-tight group-hover:underline">
                  {a.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">{a.excerpt}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1d1d1f]">
                Read article <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
