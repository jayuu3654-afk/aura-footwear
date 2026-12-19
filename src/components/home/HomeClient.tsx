"use client";

import Link from "next/link";
import { ArrowRight, Feather, Layers, ShieldCheck, Zap } from "lucide-react";
import { ScrollVideoShowcase } from "@/components/motion/ScrollVideoShowcase";
import { FadeReveal } from "@/components/motion/FadeReveal";
import { ProductCard, type ProductCardData } from "@/components/product/ProductCard";

interface CollectionSummary {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  heroImage: string;
  theme: string;
}

export function HomeClient({
  featuredProducts,
  newDrops,
  collections,
}: {
  featuredProducts: ProductCardData[];
  newDrops: ProductCardData[];
  collections: CollectionSummary[];
}) {
  return (
    <div className="w-full overflow-x-clip">
      {/* 1. APPLE PRO DARK SCROLL-SCRUB HERO */}
      <ScrollVideoShowcase
        framesBasePath="/media/hero-obsidian/frames"
        frameCount={120}
        posterSrc="/media/hero-obsidian/poster.webp"
        fallbackVideoSrc="/media/hero-obsidian/loop.mp4"
        backgroundColor="#000000"
        textTheme="dark"
        heightClass="h-[360vh]"
        scrollHint="Scroll to explore"
        chapters={[
          {
            id: "hero-intro",
            eyebrow: "Introducing Zero One",
            title: "Engineered for Zero Gravity.",
            description:
              "Precision-molded AeroCore foam. Brushed titanium heel lock. A silhouette built to disappear on your foot.",
            start: 0.0,
            end: 0.28,
            align: "center",
          },
          {
            id: "hero-profile",
            eyebrow: "Architecture",
            title: "Sculpted down to the millimeter.",
            description:
              "Every curve directs kinetic energy forward while eliminating unnecessary bulk across 248 featherweight grams.",
            start: 0.3,
            end: 0.56,
            align: "left",
          },
          {
            id: "hero-knit",
            eyebrow: "3D Monofilament Knit",
            title: "Breathes like air. Locks like carbon.",
            description:
              "Heat-welded structural zones cradle the midfoot with zero seams and effortless all-day flex.",
            start: 0.58,
            end: 0.8,
            align: "right",
          },
          {
            id: "hero-cta",
            eyebrow: "Obsidian Edition",
            title: "Ready for every stride.",
            description: "Starting at ₹18,990. Complimentary express shipping included.",
            start: 0.82,
            end: 1.0,
            align: "center",
            cta: (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/products/aura-zero-one"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-7 py-3 text-sm font-semibold text-[#1d1d1f] transition hover:bg-white"
                >
                  Shop Zero One
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Explore All 12
                </Link>
              </div>
            ),
          },
        ]}
      />

      {/* 2. ENGINEERING BENTO GRID */}
      <section className="bg-[#0a0a0c] px-6 py-24 text-[#f5f5f7] md:px-8 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <FadeReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
              Performance Specs
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Built like precision hardware.
            </h2>
          </FadeReveal>

          <div className="mt-14 grid gap-5 md:grid-cols-4">
            {[
              {
                icon: Feather,
                value: "198 g",
                label: "Lightest Chassis",
                desc: "Arctic Glide marathon build — lighter than a smartphone.",
              },
              {
                icon: Zap,
                value: "87%",
                label: "Energy Return",
                desc: "Nitrogen-infused AeroCore rebounds on every toe-off.",
              },
              {
                icon: Layers,
                value: "8 mm",
                label: "Tuned Geometry",
                desc: "Optimal drop for natural urban & studio cadence.",
              },
              {
                icon: ShieldCheck,
                value: "500+",
                label: "Kilometer Durability",
                desc: "Micro-lug rubber compound engineered for grip.",
              },
            ].map((item, i) => (
              <FadeReveal key={item.label} delay={i * 0.08}>
                <div className="hairline-card-dark flex h-full flex-col justify-between rounded-[28px] bg-[#141416] p-7">
                  <item.icon className="h-6 w-6 text-[#c8a97e]" strokeWidth={1.6} />
                  <div className="mt-10">
                    <p className="text-4xl font-semibold tracking-tight tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#86868b]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIGHT STUDIO SCROLL-SCRUB: PEARL ATELIER */}
      <ScrollVideoShowcase
        framesBasePath="/media/edition-pearl/frames"
        frameCount={120}
        posterSrc="/media/edition-pearl/poster.webp"
        fallbackVideoSrc="/media/edition-pearl/loop.mp4"
        backgroundColor="#e5e1d9"
        textTheme="light"
        heightClass="h-[300vh]"
        chapters={[
          {
            id: "pearl-intro",
            eyebrow: "Pearl Atelier",
            title: "Sculpted in Light.",
            description:
              "Pearl white engineered knit accented with warm champagne-gold stitching and a forged carbon heel wing.",
            start: 0.0,
            end: 0.42,
            align: "center",
          },
          {
            id: "pearl-cta",
            eyebrow: "New Release",
            title: "Subtle luxury. Zero noise.",
            description: "Discover the AURA Pearl Pro — engineered for 12-hour effortless comfort.",
            start: 0.52,
            end: 1.0,
            align: "center",
            cta: (
              <Link
                href="/products/aura-pearl-pro"
                className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-85"
              >
                Shop Pearl Pro
                <ArrowRight className="h-4 w-4" />
              </Link>
            ),
          },
        ]}
      />

      {/* 4. FEATURED SILHOUETTES */}
      <section className="bg-[#fbfbfd] px-6 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <FadeReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
                The Icons
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
                Featured silhouettes.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071e3] hover:underline"
            >
              View all 12 shoes <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {featuredProducts.map((p, idx) => (
              <FadeReveal key={p.id} delay={idx * 0.06}>
                <ProductCard product={p} />
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NOCTURNAL SPOTLIGHT: CRIMSON APEX */}
      <section className="bg-[#050507] px-6 py-24 text-white md:px-8 md:py-32">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-12">
          <FadeReveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
              Limited Drop · 500 Pairs
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Crimson Apex.
              <br />
              Forged after dark.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#a1a1a6]">
              Deep oxblood monofilament knit layered over a glossy stealth midsole and brushed
              bronze heel alloy. Built for collectors who demand quiet dominance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products/aura-crimson-apex"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
              >
                Shop Limited Drop <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collections/limited"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Archive
              </Link>
            </div>
          </FadeReveal>

          <FadeReveal delay={0.1} className="lg:col-span-7">
            <Link href="/products/aura-crimson-apex" className="block overflow-hidden rounded-[32px] border border-white/10 bg-black">
              <img
                src="/images/products/crimson-apex.webp"
                alt="AURA Crimson Apex"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </Link>
          </FadeReveal>
        </div>
      </section>

      {/* 6. SEASONAL STUDIO DROPS (6 NEW SILHOUETTES) */}
      <section className="bg-[#fbfbfd] px-6 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <FadeReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
                Season 04 Releases
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
                New Studio Arrivals.
              </h2>
              <p className="mt-2 text-sm text-[#6e6e73]">
                From sandstone Italian suede courts to weather-sealed titanium trail runners.
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d1d1f] hover:underline"
            >
              Search catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newDrops.map((p, idx) => (
              <FadeReveal key={p.id} delay={idx * 0.05}>
                <ProductCard product={p} />
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DUAL EDITORIAL SPLIT: SANDSTONE & TRAIL */}
      <section className="bg-[#f5f5f7] px-6 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-6 lg:grid-cols-2">
          <FadeReveal>
            <Link
              href="/products/aura-sandstone-court"
              className="group relative flex aspect-[16/11] flex-col justify-end overflow-hidden rounded-[32px] bg-[#edeae4] p-8"
            >
              <img
                src="/images/products/sandstone-court.webp"
                alt="Sandstone Court"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="relative z-10 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  Court Atelier
                </p>
                <h3 className="mt-1 text-3xl font-semibold tracking-tight">Sandstone Court</h3>
                <p className="mt-1 text-sm text-white/80">Italian suede. Ivory full-grain leather.</p>
              </div>
            </Link>
          </FadeReveal>

          <FadeReveal delay={0.1}>
            <Link
              href="/collections/trail"
              className="group relative flex aspect-[16/11] flex-col justify-end overflow-hidden rounded-[32px] bg-[#e6e4df] p-8"
            >
              <img
                src="/images/products/olive-terra.webp"
                alt="All-Terrain Trail"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="relative z-10 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  All-Terrain Series
                </p>
                <h3 className="mt-1 text-3xl font-semibold tracking-tight">Olive Terra & Titanium</h3>
                <p className="mt-1 text-sm text-white/80">Weather-sealed ripstop built beyond pavement.</p>
              </div>
            </Link>
          </FadeReveal>
        </div>
      </section>

      {/* 8. MACRO CUSHION STORY BAND */}
      <section className="bg-[#fbfbfd] px-6 py-24 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-12">
          <FadeReveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
              Craftsmanship
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#1d1d1f]">
              Every layer tuned for effortless rebound.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#6e6e73]">
              We replaced harsh traditional EVA blocks with a sculpted dual-density chamber
              that compresses smoothly on heel strike and snaps back with crisp momentum.
            </p>
            <Link
              href="/story"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-medium text-white transition hover:opacity-85"
            >
              Explore the Engineering <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeReveal>

          <FadeReveal delay={0.12} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[32px] bg-[#e5e1d9] shadow-2xl shadow-black/5">
              <video
                src="/media/story-macro/loop.mp4"
                poster="/media/story-macro/poster.webp"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* 9. CURATED COLLECTIONS */}
      <section className="bg-[#f5f5f7] px-6 py-24 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <FadeReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
              Collections
            </p>
            <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#1d1d1f]">
              Find your edition.
            </h2>
          </FadeReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {collections.map((c, idx) => (
              <FadeReveal key={c.id} delay={idx * 0.05}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[28px] bg-[#111113] p-5"
                >
                  <img
                    src={c.heroImage}
                    alt={c.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="relative z-10 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                      {c.tagline}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">{c.name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/90">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
