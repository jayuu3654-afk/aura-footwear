"use client";

import { useState } from "react";
import { Mail, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const SWATCHES = [
  { name: "Obsidian", hex: "#141416" },
  { name: "Pearl", hex: "#EAE5DC" },
  { name: "Crimson", hex: "#6B1D26" },
  { name: "Titanium", hex: "#8E939B" },
  { name: "Cobalt", hex: "#1E4FA3" },
  { name: "Sage Olive", hex: "#626C57" },
  { name: "Champagne", hex: "#C8A97E" },
  { name: "Frost White", hex: "#F7F8FA" },
];

export default function StudioCustomizerPage() {
  const [upper, setUpper] = useState(SWATCHES[0]);
  const [sole, setSole] = useState(SWATCHES[7]);
  const [laces, setLaces] = useState(SWATCHES[6]);
  const [heel, setHeel] = useState(SWATCHES[6]);

  const reset = () => {
    setUpper(SWATCHES[0]);
    setSole(SWATCHES[7]);
    setLaces(SWATCHES[6]);
    setHeel(SWATCHES[6]);
  };

  const mailHref = `mailto:jayuu3654@gmail.com?subject=${encodeURIComponent(
    "Custom AURA Colorway Request"
  )}&body=${encodeURIComponent(
    `Hi AURA Studio,\n\nI designed a custom colorway:\n- Upper: ${upper.name}\n- Midsole: ${sole.name}\n- Laces: ${laces.name}\n- Heel Clip: ${heel.name}\n\nPlease share availability!`
  )}`;

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-32 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
            Bespoke Atelier
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Colorway Studio.
          </h1>
          <p className="mt-2 text-sm text-[#6e6e73]">
            Customize every architectural layer live and preview your studio build.
          </p>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2 text-xs font-semibold hover:bg-[#f5f5f7]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Build
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Live Vector Preview */}
        <div className="flex items-center justify-center rounded-[36px] bg-gradient-to-br from-[#f2f2f4] via-[#ffffff] to-[#e6e4df] p-10 shadow-inner lg:col-span-7">
          <svg
            viewBox="0 0 640 320"
            className="w-full max-w-2xl drop-shadow-[0_32px_36px_rgba(0,0,0,0.18)]"
            aria-label="Custom sneaker preview"
          >
            {/* Contact shadow */}
            <ellipse cx="320" cy="276" rx="235" ry="18" fill="rgba(0,0,0,0.12)" />
            {/* Midsole */}
            <path
              d="M78 214 C105 245, 220 260, 420 256 C520 254, 575 236, 580 212 C583 198, 558 190, 520 190 L130 190 C92 190, 68 202, 78 214 Z"
              fill={sole.hex}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
              style={{ transition: "fill 300ms ease" }}
            />
            {/* Outsole accent strip */}
            <path
              d="M95 236 C160 258, 360 262, 540 242 C558 240, 572 228, 576 220 C530 240, 350 250, 110 232 Z"
              fill="rgba(0,0,0,0.22)"
            />
            {/* Upper knit body */}
            <path
              d="M92 196 C92 150, 110 100, 152 84 C175 76, 188 124, 232 126 C268 128, 294 84, 326 84 C368 84, 420 128, 492 146 C548 160, 574 178, 566 196 Z"
              fill={upper.hex}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
              style={{ transition: "fill 300ms ease" }}
            />
            {/* Heel Clip */}
            <path
              d="M94 194 L94 150 C94 134, 112 122, 134 126 L168 152 L176 194 Z"
              fill={heel.hex}
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="1.5"
              style={{ transition: "fill 300ms ease" }}
            />
            {/* Subtle sculpted side line */}
            <path
              d="M174 172 C240 162, 330 164, 440 182"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Laces */}
            <g stroke={laces.hex} strokeWidth="6" strokeLinecap="round" style={{ transition: "stroke 300ms ease" }}>
              <line x1="316" y1="98" x2="346" y2="112" />
              <line x1="342" y1="114" x2="372" y2="128" />
              <line x1="368" y1="130" x2="398" y2="144" />
              <line x1="394" y1="146" x2="424" y2="158" />
            </g>
          </svg>
        </div>

        {/* Controls */}
        <div className="hairline-card space-y-6 rounded-[32px] bg-white p-7 lg:col-span-5">
          {[
            { label: "Upper Knit", state: upper, set: setUpper },
            { label: "AeroCore Midsole", state: sole, set: setSole },
            { label: "Tension Laces", state: laces, set: setLaces },
            { label: "Heel Stabilizer Clip", state: heel, set: setHeel },
          ].map((group) => (
            <div key={group.label}>
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                <span>{group.label}</span>
                <span className="text-[#1d1d1f]">{group.state.name}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SWATCHES.map((s) => (
                  <button
                    key={group.label + s.name}
                    onClick={() => group.set(s)}
                    title={s.name}
                    aria-label={`${group.label} ${s.name}`}
                    className={cn(
                      "h-8 w-8 rounded-full border transition",
                      group.state.name === s.name
                        ? "scale-110 ring-2 ring-[#1d1d1f] ring-offset-2"
                        : "border-black/20 hover:scale-105"
                    )}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="border-t border-black/8 pt-5">
            <p className="text-xs text-[#6e6e73]">
              Estimated bespoke build: <strong className="text-[#1d1d1f]">₹22,990</strong> · Ships in 10–14 days
            </p>
            <a
              href={mailHref}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1d1d1f] py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Request This Custom Build
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
