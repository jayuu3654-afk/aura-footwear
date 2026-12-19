"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/utils";

export interface CompareProduct {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  category: string;
  material: string;
  weightGrams: number;
  dropMm: number;
  badge: string | null;
  imageUrl: string;
  colorCount: number;
}

export function CompareClient({ products }: { products: CompareProduct[] }) {
  const { currency } = useStore();
  const [selected, setSelected] = useState<string[]>([
    products[0]?.slug || "",
    products[1]?.slug || "",
    products[2]?.slug || "",
  ]);

  const picks = selected
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean) as CompareProduct[];

  const rows: { label: string; render: (p: CompareProduct) => string }[] = [
    { label: "Price", render: (p) => formatINR(p.basePrice, currency) },
    { label: "Category", render: (p) => p.category.toUpperCase() },
    { label: "Weight (UK 8)", render: (p) => `${p.weightGrams} g` },
    { label: "Heel-to-Toe Drop", render: (p) => `${p.dropMm} mm` },
    { label: "Upper Material", render: (p) => p.material },
    { label: "Colorways", render: (p) => `${p.colorCount} edition${p.colorCount === 1 ? "" : "s"}` },
    { label: "Badge", render: (p) => p.badge || "Core Lineup" },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
        Side by Side
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
        Compare silhouettes.
      </h1>
      <p className="mt-2 text-sm text-[#6e6e73]">
        Select any 3 shoes to compare weight, drop, materials, and pricing side by side.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <select
            key={idx}
            value={selected[idx]}
            onChange={(e) => {
              const next = [...selected];
              next[idx] = e.target.value;
              setSelected(next);
            }}
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-medium outline-none"
          >
            {products.map((p) => (
              <option key={p.id} value={p.slug}>
                {p.name} ({formatINR(p.basePrice, currency)})
              </option>
            ))}
          </select>
        ))}
      </div>

      <div className="hairline-card mt-8 overflow-x-auto rounded-[28px] bg-white">
        <table className="w-full min-w-[700px] table-fixed text-left">
          <thead>
            <tr className="border-b border-black/8">
              <th className="w-44 p-5 text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                Spec
              </th>
              {picks.map((p, i) => (
                <th key={p.id + i} className="p-5 align-top">
                  <Link href={`/products/${p.slug}`} className="group block">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="aspect-[16/10] w-full rounded-2xl object-cover transition group-hover:scale-[1.02]"
                    />
                    <p className="mt-3 text-lg font-semibold tracking-tight group-hover:underline">
                      {p.name}
                    </p>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/6 text-sm">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="p-5 font-medium text-[#6e6e73]">{row.label}</td>
                {picks.map((p, i) => (
                  <td key={p.id + row.label + i} className="p-5 font-semibold tabular-nums">
                    {row.render(p)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-5" />
              {picks.map((p, i) => (
                <td key={p.id + "cta" + i} className="p-5">
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-85"
                  >
                    View & Buy <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
