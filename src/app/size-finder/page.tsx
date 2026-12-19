"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Ruler, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const CHART = [
  { min: 0, max: 25.2, uk: "UK 6", us: "US 7", eu: "EU 40" },
  { min: 25.2, max: 26.2, uk: "UK 7", us: "US 8", eu: "EU 41" },
  { min: 26.2, max: 27.2, uk: "UK 8", us: "US 9", eu: "EU 42.5" },
  { min: 27.2, max: 28.2, uk: "UK 9", us: "US 10", eu: "EU 44" },
  { min: 28.2, max: 29.1, uk: "UK 10", us: "US 11", eu: "EU 45" },
  { min: 29.1, max: 29.9, uk: "UK 11", us: "US 12", eu: "EU 46" },
  { min: 29.9, max: 40, uk: "UK 12", us: "US 13", eu: "EU 47.5" },
];

export default function SizeFinderPage() {
  const [footCm, setFootCm] = useState(26.8);
  const [width, setWidth] = useState<"narrow" | "regular" | "wide">("regular");
  const [fit, setFit] = useState<"snug" | "balanced" | "roomy">("balanced");
  const [useCase, setUseCase] = useState<"daily" | "running" | "trail">("running");

  const effectiveCm =
    footCm +
    (width === "wide" ? 0.5 : width === "narrow" ? -0.2 : 0) +
    (fit === "roomy" ? 0.5 : fit === "snug" ? -0.2 : 0) +
    (useCase === "running" ? 0.3 : 0);

  const match = CHART.find((c) => effectiveCm >= c.min && effectiveCm < c.max) || CHART[2];

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
          <Sparkles className="h-3.5 w-3.5 text-[#c8a97e]" /> Smart Fit Engine
        </span>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
          Find your exact AURA size.
        </h1>
        <p className="mt-2 text-sm text-[#6e6e73]">
          Tune 4 inputs below — instant UK / IND / US / EU recommendation.
        </p>
      </div>

      <div className="hairline-card mt-10 space-y-7 rounded-[32px] bg-white p-7 md:p-9">
        <div>
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-[#6e6e73]" /> Foot Length
            </span>
            <span className="tabular-nums text-[#0071e3]">{footCm.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min={24}
            max={31}
            step={0.1}
            value={footCm}
            onChange={(e) => setFootCm(Number(e.target.value))}
            className="mt-4 w-full accent-[#1d1d1f]"
          />
          <div className="mt-1 flex justify-between text-[11px] text-[#86868b] tabular-nums">
            <span>24.0 cm</span>
            <span>31.0 cm</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Foot Width</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {(["narrow", "regular", "wide"] as const).map((w) => (
              <button
                key={w}
                onClick={() => setWidth(w)}
                className={cn(
                  "rounded-2xl border py-3 text-sm font-medium capitalize transition",
                  width === w ? "border-[#1d1d1f] bg-[#1d1d1f] text-white" : "border-black/10 hover:border-black/30"
                )}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Preferred Fit</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {(["snug", "balanced", "roomy"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFit(f)}
                className={cn(
                  "rounded-2xl border py-3 text-sm font-medium capitalize transition",
                  fit === f ? "border-[#1d1d1f] bg-[#1d1d1f] text-white" : "border-black/10 hover:border-black/30"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Primary Use</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {(["daily", "running", "trail"] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUseCase(u)}
                className={cn(
                  "rounded-2xl border py-3 text-sm font-medium capitalize transition",
                  useCase === u ? "border-[#1d1d1f] bg-[#1d1d1f] text-white" : "border-black/10 hover:border-black/30"
                )}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-[#111113] p-6 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Recommended Size
          </p>
          <p className="mt-2 text-5xl font-semibold tracking-tight tabular-nums">{match.uk}</p>
          <p className="mt-2 text-xs text-white/65">
            Equivalent to {match.us} · {match.eu} · Optimized for {useCase}
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
          >
            Shop {match.uk} Pairs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
