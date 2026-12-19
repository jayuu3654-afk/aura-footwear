import { db } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [allProducts, collections] = await Promise.all([
    db.product.findMany({
      include: {
        variants: {
          include: { sizes: true },
          orderBy: { isDefault: "desc" },
        },
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    }),
    db.collection.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  const mapped = allProducts.map((p) => ({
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
  }));

  const featuredProducts = mapped.filter((p) =>
    ["aura-zero-one", "aura-pearl-pro", "aura-kinetic-x", "aura-monolith-le"].includes(p.slug)
  );

  const newDrops = mapped.filter((p) =>
    [
      "aura-crimson-apex",
      "aura-sandstone-court",
      "aura-arctic-glide",
      "aura-olive-terra",
      "aura-cobalt-pulse",
      "aura-titanium-trail",
    ].includes(p.slug)
  );

  return (
    <HomeClient
      featuredProducts={featuredProducts}
      newDrops={newDrops}
      collections={collections}
    />
  );
}
