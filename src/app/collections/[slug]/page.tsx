import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";
import { ProductCard } from "@/components/product/ProductCard";

export const dynamic = "force-dynamic";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await db.collection.findUnique({
    where: { slug },
    include: {
      products: {
        include: {
          variants: { include: { sizes: true }, orderBy: { isDefault: "desc" } },
        },
      },
    },
  });

  if (!collection) notFound();

  const isDark = collection.theme === "dark";

  return (
    <div className="min-h-screen bg-[#fbfbfd] pb-24">
      <section
        className={`relative flex min-h-[58vh] items-end overflow-hidden pt-24 ${
          isDark ? "bg-black text-white" : "bg-[#e5e1d9] text-[#1d1d1f]"
        }`}
      >
        <img
          src={collection.heroImage}
          alt={collection.name}
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-t from-black via-black/45 to-black/25"
              : "bg-gradient-to-t from-[#fbfbfd] via-white/30 to-transparent"
          }`}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-14 md:px-8">
          <Link
            href="/shop"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] opacity-75 hover:opacity-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Collections
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
            {collection.tagline}
          </p>
          <h1 className="mt-2 text-5xl font-semibold tracking-[-0.035em] sm:text-6xl">
            {collection.name}
          </h1>
          <p className="mt-4 max-w-xl text-base opacity-80">{collection.description}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-6 pt-16 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collection.products.map((p) => (
            <ProductCard
              key={p.id}
              product={{
                id: p.id,
                name: p.name,
                slug: p.slug,
                subtitle: p.subtitle,
                basePrice: p.basePrice,
                compareAtPrice: p.compareAtPrice,
                category: p.category,
                badge: p.badge,
                weightGrams: p.weightGrams,
                variants: p.variants.map((v) => ({
                  id: v.id,
                  colorName: v.colorName,
                  colorHex: v.colorHex,
                  images: safeJsonParse<string[]>(v.imagesJson, []),
                  sizes: v.sizes.map((s) => ({
                    id: s.id,
                    sizeLabel: s.sizeLabel,
                    stockQty: s.stockQty,
                  })),
                })),
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
