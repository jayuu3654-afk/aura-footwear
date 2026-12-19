"use client";

import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { ProductCard, type ProductCardData } from "@/components/product/ProductCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = (await res.json()) as { products: ProductCardData[] };
          setProducts(data.products);
        }
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
        Global Search
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">
        Find your silhouette.
      </h1>

      <div className="relative mt-8 max-w-2xl">
        <SearchIcon className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#86868b]" />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by model, colorway, material (e.g. Titanium, Pearl, Trail)..."
          className="w-full rounded-full border border-black/10 bg-white py-4 pl-13 pr-6 text-base shadow-sm outline-none transition focus:border-[#1d1d1f]"
        />
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {["Obsidian", "Pearl", "Titanium", "Trail", "Carbon", "Crimson", "Cobalt"].map((tag) => (
          <button
            key={tag}
            onClick={() => setQuery(tag)}
            className="rounded-full bg-[#f5f5f7] px-4 py-1.5 text-xs font-medium text-[#4a4a4f] transition hover:bg-black/10"
          >
            {tag}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-14 text-sm text-[#6e6e73]">Searching studio catalog…</p>
      ) : products.length === 0 ? (
        <div className="mt-14 rounded-[28px] bg-[#f5f5f7] py-20 text-center">
          <p className="text-lg font-semibold">No shoes matched &ldquo;{query}&rdquo;</p>
          <button
            onClick={() => setQuery("")}
            className="mt-4 rounded-full bg-[#1d1d1f] px-5 py-2 text-xs font-medium text-white"
          >
            Show All Silhouettes
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
