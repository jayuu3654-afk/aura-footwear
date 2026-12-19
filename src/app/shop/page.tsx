import { db } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";
import { ShopClient } from "@/components/shop/ShopClient";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const rows = await db.product.findMany({
    include: {
      variants: {
        include: { sizes: true },
        orderBy: { isDefault: "desc" },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "asc" }],
  });

  const products = rows.map((p) => ({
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

  return <ShopClient products={products} />;
}
