import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const q = sp.get("q")?.trim().toLowerCase() || "";
    const category = sp.get("category")?.trim() || "";
    const collection = sp.get("collection")?.trim() || "";
    const sort = sp.get("sort")?.trim() || "featured";
    const featured = sp.get("featured") === "true";

    const where: Record<string, unknown> = {};
    if (category && category !== "all") {
      where.category = category;
    }
    if (collection && collection !== "all") {
      where.collection = { slug: collection };
    }
    if (featured) {
      where.isFeatured = true;
    }

    const orderBy =
      sort === "price_asc"
        ? { basePrice: "asc" as const }
        : sort === "price_desc"
        ? { basePrice: "desc" as const }
        : sort === "newest"
        ? { createdAt: "desc" as const }
        : [{ isFeatured: "desc" as const }, { createdAt: "desc" as const }];

    const products = await db.product.findMany({
      where,
      include: {
        collection: { select: { name: true, slug: true } },
        variants: {
          include: { sizes: true },
          orderBy: { isDefault: "desc" },
        },
        reviews: { select: { rating: true } },
      },
      orderBy,
    });

    const filtered = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            p.collection.name.toLowerCase().includes(q)
        )
      : products;

    const payload = filtered.map((p) => {
      const avgRating =
        p.reviews.length > 0
          ? Number(
              (p.reviews.reduce((a, r) => a + r.rating, 0) / p.reviews.length).toFixed(1)
            )
          : 5;
      return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        subtitle: p.subtitle,
        basePrice: p.basePrice,
        compareAtPrice: p.compareAtPrice,
        category: p.category,
        material: p.material,
        weightGrams: p.weightGrams,
        dropMm: p.dropMm,
        badge: p.badge,
        isFeatured: p.isFeatured,
        isLimited: p.isLimited,
        collection: p.collection,
        avgRating,
        reviewCount: p.reviews.length,
        variants: p.variants.map((v) => ({
          id: v.id,
          colorName: v.colorName,
          colorHex: v.colorHex,
          images: safeJsonParse<string[]>(v.imagesJson, []),
          videoUrl: v.videoUrl,
          isDefault: v.isDefault,
          sizes: v.sizes,
        })),
      };
    });

    return NextResponse.json({ products: payload });
  } catch (err) {
    console.error("Products GET error:", err);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}
