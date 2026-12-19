"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/utils";

interface SearchHit {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  basePrice: number;
  category: string;
  variants: { images: string[] }[];
}

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchOpen) {
      setQuery("");
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = (await res.json()) as { products: SearchHit[] };
          setResults(data.products.slice(0, 6));
        }
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-20 z-50 w-[92%] max-w-2xl -translate-x-1/2 overflow-hidden rounded-3xl bg-[#fbfbfd] text-[#1d1d1f] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-black/8 px-5 py-4">
              <Search className="h-5 w-5 text-[#6e6e73]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search silhouettes, materials, editions..."
                className="w-full bg-transparent text-base outline-none placeholder:text-[#86868b]"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1 hover:bg-black/5"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {loading && (
                <p className="px-3 py-6 text-center text-sm text-[#6e6e73]">Searching…</p>
              )}
              {!loading && results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-[#6e6e73]">
                  No shoes matched &ldquo;{query}&rdquo;.
                </p>
              )}
              {!loading &&
                results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-[#f5f5f7]"
                  >
                    <img
                      src={p.variants[0]?.images[0] || "/media/stills/obsidian-profile.webp"}
                      alt={p.name}
                      className="h-14 w-20 rounded-xl bg-black/5 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold tracking-tight">{p.name}</p>
                      <p className="truncate text-xs text-[#6e6e73]">{p.subtitle}</p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatINR(p.basePrice)}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#86868b]" />
                  </Link>
                ))}
            </div>
            <div className="flex items-center justify-between border-t border-black/6 bg-[#f5f5f7] px-5 py-2.5 text-[11px] text-[#6e6e73]">
              <span>Tip: Press Cmd+K / Ctrl+K anytime</span>
              <Link
                href="/shop"
                onClick={() => setSearchOpen(false)}
                className="font-medium text-[#1d1d1f] hover:underline"
              >
                Browse full catalog →
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
