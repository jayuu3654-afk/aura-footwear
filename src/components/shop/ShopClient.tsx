"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { ProductCard, type ProductCardData } from "@/components/product/ProductCard";
import { cn, formatINR } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "running", label: "Running" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "performance", label: "Performance" },
  { id: "trail", label: "Trail" },
  { id: "limited", label: "Limited Drops" },
];

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

export function ShopClient({ products }: { products: ProductCardData[] }) {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.basePrice > maxPrice) return false;
      if (
        q &&
        !`${p.name} ${p.subtitle} ${p.category} ${p.variants.map((v) => v.colorName).join(" ")}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (selectedSize) {
        const hasSize = p.variants.some((v) =>
          v.sizes.some((s) => s.sizeLabel === selectedSize && s.stockQty > 0)
        );
        if (!hasSize) return false;
      }
      if (inStockOnly && !p.variants.some((v) => v.sizes.some((s) => s.stockQty > 0))) {
        return false;
      }
      return true;
    });

    if (sort === "price_asc") list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    return list;
  }, [products, category, sort, query, inStockOnly, selectedSize, maxPrice]);

  const hasActiveFilters =
    category !== "all" || Boolean(query) || inStockOnly || Boolean(selectedSize) || maxPrice < 30000;

  const resetAll = () => {
    setCategory("all");
    setQuery("");
    setInStockOnly(false);
    setSelectedSize(null);
    setMaxPrice(30000);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-8">
      <div className="flex flex-col gap-6 border-b border-black/8 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
            Catalog
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">
            All Silhouettes.
          </h1>
          <p className="mt-2 text-sm text-[#6e6e73]">
            {filtered.length} studio-engineered {filtered.length === 1 ? "pair" : "pairs"} available
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868b]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter shoes or color..."
              className="rounded-full border border-black/10 bg-white py-2 pl-10 pr-4 text-sm outline-none transition focus:border-[#1d1d1f]"
            />
          </div>

          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
              filtersOpen
                ? "border-[#1d1d1f] bg-[#1d1d1f] text-white"
                : "border-black/10 bg-white hover:border-black/30"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition",
                category === c.id
                  ? "bg-[#1d1d1f] text-white"
                  : "bg-[#f5f5f7] text-[#4a4a4f] hover:bg-black/10"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071e3] hover:underline"
          >
            <X className="h-3.5 w-3.5" /> Reset all
          </button>
        )}
      </div>

      {/* Expandable Advanced Filter Bar */}
      {filtersOpen && (
        <div className="mt-5 grid gap-6 rounded-[24px] bg-[#f5f5f7] p-6 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
              Size Availability
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition tabular-nums",
                    selectedSize === s
                      ? "border-[#1d1d1f] bg-[#1d1d1f] text-white"
                      : "border-black/10 bg-white hover:border-black/40"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
              <span>Max Price</span>
              <span className="tabular-nums text-[#1d1d1f]">{formatINR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={30000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-4 w-full accent-[#1d1d1f]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#86868b] tabular-nums">
              <span>₹10,000</span>
              <span>₹30,000</span>
            </div>
          </div>

          <div className="flex items-center">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1d1d1f]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded accent-[#1d1d1f]"
              />
              Show in-stock pairs only
            </label>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-20 rounded-[28px] bg-[#f5f5f7] py-20 text-center">
          <p className="text-lg font-semibold text-[#1d1d1f]">No silhouettes match your filter.</p>
          <button
            onClick={resetAll}
            className="mt-4 rounded-full bg-[#1d1d1f] px-5 py-2 text-sm font-medium text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
