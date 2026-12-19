"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, cn } from "@/lib/utils";

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  basePrice: number;
  compareAtPrice: number | null;
  category: string;
  badge: string | null;
  weightGrams: number;
  variants: {
    id: string;
    colorName: string;
    colorHex: string;
    images: string[];
    sizes: { id: string; sizeLabel: string; stockQty: number }[];
  }[];
}

export function ProductCard({
  product,
  dark = false,
}: {
  product: ProductCardData;
  dark?: boolean;
}) {
  const { addToCart, currency } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [adding, setAdding] = useState(false);

  const activeVariant = product.variants[variantIdx] || product.variants[0];
  const heroImg = activeVariant?.images[0] || "/media/stills/obsidian-profile.webp";
  const defaultSize =
    activeVariant?.sizes.find((s) => s.sizeLabel === "UK 8" && s.stockQty > 0) ||
    activeVariant?.sizes.find((s) => s.stockQty > 0);

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!defaultSize) return;
    setAdding(true);
    await addToCart(defaultSize.id, 1);
    setAdding(false);
  };

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] transition-all duration-500",
        dark
          ? "hairline-card-dark bg-[#111113] text-[#f5f5f7] hover:bg-[#161618]"
          : "hairline-card bg-white text-[#1d1d1f] hover:shadow-xl hover:shadow-black/[0.04]"
      )}
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-[16/11] overflow-hidden">
        <img
          src={heroImg}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={cn(
              "absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md",
              product.badge === "Limited"
                ? "bg-[#c8a97e]/90 text-black"
                : dark
                ? "bg-white/15 text-white"
                : "bg-black/75 text-white"
            )}
          >
            {product.badge}
          </span>
        )}
        {defaultSize && (
          <button
            onClick={handleQuickAdd}
            disabled={adding}
            className="absolute bottom-3.5 right-3.5 flex translate-y-2 items-center gap-1.5 rounded-full bg-[#1d1d1f]/90 px-3.5 py-2 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-black group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Plus className="h-3.5 w-3.5" />
            {adding ? "Adding…" : `Quick Add · ${defaultSize.sizeLabel}`}
          </button>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link href={`/products/${product.slug}`}>
              <h3 className="text-lg font-semibold tracking-tight hover:underline">
                {product.name}
              </h3>
            </Link>
            <div className="text-right tabular-nums">
              <p className="text-base font-semibold">{formatINR(product.basePrice, currency)}</p>
              {product.compareAtPrice && (
                <p className={cn("text-xs line-through", dark ? "text-white/40" : "text-[#86868b]")}>
                  {formatINR(product.compareAtPrice, currency)}
                </p>
              )}
            </div>
          </div>
          <p
            className={cn(
              "mt-1 line-clamp-2 text-sm leading-relaxed",
              dark ? "text-[#a1a1a6]" : "text-[#6e6e73]"
            )}
          >
            {product.subtitle}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                aria-label={v.colorName}
                title={v.colorName}
                onClick={() => setVariantIdx(idx)}
                className={cn(
                  "h-4 w-4 rounded-full border transition-transform",
                  idx === variantIdx
                    ? dark
                      ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#111113]"
                      : "scale-110 ring-2 ring-[#1d1d1f] ring-offset-2 ring-offset-white"
                    : "border-black/20 hover:scale-110"
                )}
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
            <span className={cn("ml-1 text-xs", dark ? "text-white/50" : "text-[#86868b]")}>
              {activeVariant?.colorName}
            </span>
          </div>
          <span className={cn("text-xs tabular-nums", dark ? "text-white/40" : "text-[#86868b]")}>
            {product.weightGrams}g
          </span>
        </div>
      </div>
    </div>
  );
}
