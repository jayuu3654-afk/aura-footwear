"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

export function FlashDropBanner() {
  const [visible, setVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ h: 11, m: 42, s: 18 });

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return { h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (!visible) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="fixed inset-x-0 top-0 z-[55] flex h-8 items-center justify-center bg-[#111113] px-4 text-[11px] font-medium text-white">
      <div className="flex items-center gap-2.5 truncate">
        <span className="rounded-full bg-[#c8a97e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
          Limited Drop
        </span>
        <span className="hidden sm:inline">Crimson Apex (500 pairs) —</span>
        <span className="font-mono tabular-nums text-[#c8a97e]">
          {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)} left
        </span>
        <Link
          href="/products/aura-crimson-apex"
          className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#c8a97e]"
        >
          Shop <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss drop banner"
        className="absolute right-3 p-1 text-white/60 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
