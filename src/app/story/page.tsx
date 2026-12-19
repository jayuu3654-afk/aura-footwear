"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollVideoShowcase } from "@/components/motion/ScrollVideoShowcase";
import { FadeReveal } from "@/components/motion/FadeReveal";

export default function StoryPage() {
  return (
    <div className="bg-[#fbfbfd]">
      {/* Scroll-scrub macro video section */}
      <ScrollVideoShowcase
        framesBasePath="/media/story-macro/frames"
        frameCount={100}
        posterSrc="/media/story-macro/poster.webp"
        fallbackVideoSrc="/media/story-macro/loop.mp4"
        backgroundColor="#e8e5df"
        textTheme="light"
        heightClass="h-[320vh]"
        scrollHint="Scroll through the sole"
        chapters={[
          {
            id: "story-1",
            eyebrow: "Craftsmanship",
            title: "Precision beneath every step.",
            description:
              "Designed from the midsole up. Every chamber is sculpted to compress cleanly and release elastic energy on toe-off.",
            start: 0.0,
            end: 0.34,
            align: "center",
          },
          {
            id: "story-2",
            eyebrow: "AeroCore Foam",
            title: "87% measurable rebound.",
            description:
              "Nitrogen-infused cells maintain structure across 500+ kilometers without packing out.",
            start: 0.36,
            end: 0.68,
            align: "left",
          },
          {
            id: "story-3",
            eyebrow: "Studio Built",
            title: "Minimal parts. Maximum control.",
            description:
              "Heat-welded monofilament knit eliminates glue seams and lowers overall weight by 22%.",
            start: 0.72,
            end: 1.0,
            align: "center",
            cta: (
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-85"
              >
                Explore the Lineup <ArrowRight className="h-4 w-4" />
              </Link>
            ),
          },
        ]}
      />

      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-8">
        <FadeReveal className="grid gap-10 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "3D Knit Architecture",
              body: "Single-pass woven uppers adapt to your instep with zoned ventilation where heat builds fastest.",
            },
            {
              step: "02",
              title: "Carbon & Titanium Stability",
              body: "An internal heel lock and brushed clip center your stride cleanly during rapid urban pivots.",
            },
            {
              step: "03",
              title: "Responsible Materials",
              body: "68% recycled monofilament yarn, water-based adhesives, and FSC-certified magnetic archive boxes.",
            },
          ].map((item) => (
            <div key={item.step} className="hairline-card rounded-[28px] bg-white p-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#c8a97e]">
                {item.step}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{item.body}</p>
            </div>
          ))}
        </FadeReveal>
      </section>
    </div>
  );
}
