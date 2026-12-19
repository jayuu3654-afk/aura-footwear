import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({
    where: { slug },
    include: { variants: { where: { isDefault: true }, take: 1 } },
  });
  if (!product) return { title: "Not Found | AURA" };
  const img = safeJsonParse<string[]>(product.variants[0]?.imagesJson, [])[0];
  return {
    title: `${product.name} — ${product.subtitle} | AURA`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | AURA Footwear`,
      description: product.subtitle,
      images: img ? [img] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await getSession();

  const product = await db.product.findUnique({
    where: { slug },
    include: {
      collection: { select: { name: true, slug: true } },
      variants: {
        include: { sizes: { orderBy: { sku: "asc" } } },
        orderBy: { isDefault: "desc" },
      },
      reviews: {
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!product) notFound();

  const [relatedRows, wishlist] = await Promise.all([
    db.product.findMany({
      where: { id: { not: product.id } },
      include: {
        variants: { include: { sizes: true }, orderBy: { isDefault: "desc" } },
      },
      take: 3,
    }),
    session
      ? db.wishlistItem.findUnique({
          where: { userId_productId: { userId: session.userId, productId: product.id } },
        })
      : Promise.resolve(null),
  ]);

  const primaryImage =
    safeJsonParse<string[]>(product.variants[0]?.imagesJson, [])[0] ||
    "/media/stills/obsidian-profile.webp";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: primaryImage,
    brand: { "@type": "Brand", name: "AURA" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.basePrice,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          subtitle: product.subtitle,
          description: product.description,
          basePrice: product.basePrice,
          compareAtPrice: product.compareAtPrice,
          material: product.material,
          weightGrams: product.weightGrams,
          dropMm: product.dropMm,
          badge: product.badge,
          collection: product.collection,
          specs: safeJsonParse<{ label: string; value: string }[]>(product.specsJson, []),
          variants: product.variants.map((v) => ({
            id: v.id,
            colorName: v.colorName,
            colorHex: v.colorHex,
            images: safeJsonParse<string[]>(v.imagesJson, []),
            videoUrl: v.videoUrl,
            sizes: v.sizes.map((s) => ({
              id: s.id,
              sizeLabel: s.sizeLabel,
              stockQty: s.stockQty,
              sku: s.sku,
            })),
          })),
          reviews: product.reviews.map((r) => ({
            id: r.id,
            rating: r.rating,
            title: r.title,
            comment: r.comment,
            verifiedPurchase: r.verifiedPurchase,
            createdAt: r.createdAt.toISOString(),
            userName: r.user.name,
          })),
        }}
        related={relatedRows.map((p) => ({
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
        }))}
        initialWishlisted={Boolean(wishlist)}
      />
    </>
  );
}
