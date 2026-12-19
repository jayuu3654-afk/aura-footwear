import { db } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";
import { CompareClient } from "@/components/compare/CompareClient";

export const dynamic = "force-dynamic";

export default async function ComparePage() {
  const rows = await db.product.findMany({
    include: { variants: { orderBy: { isDefault: "desc" } } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "asc" }],
  });

  const products = rows.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    basePrice: p.basePrice,
    category: p.category,
    material: p.material,
    weightGrams: p.weightGrams,
    dropMm: p.dropMm,
    badge: p.badge,
    imageUrl:
      safeJsonParse<string[]>(p.variants[0]?.imagesJson, [])[0] ||
      "/media/stills/obsidian-profile.webp",
    colorCount: p.variants.length,
  }));

  return <CompareClient products={products} />;
}
