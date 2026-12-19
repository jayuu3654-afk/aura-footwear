import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const updateProductSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(2).max(100).optional(),
  basePrice: z.number().int().min(500).max(500000).optional(),
  badge: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
});

const createProductSchema = z.object({
  name: z.string().min(2).max(100),
  subtitle: z.string().min(4).max(180),
  description: z.string().min(10).max(1200).optional(),
  basePrice: z.number().int().min(500).max(500000),
  category: z.enum(["running", "lifestyle", "performance", "limited", "trail"]),
  material: z.string().min(2).max(80).default("Engineered Knit"),
  weightGrams: z.number().int().min(120).max(600).default(245),
  dropMm: z.number().int().min(0).max(14).default(8),
  badge: z.string().nullable().optional(),
  colorName: z.string().min(2).default("Obsidian"),
  colorHex: z.string().min(4).default("#141416"),
  imageUrl: z.string().min(1).default("/media/stills/obsidian-profile.webp"),
  collectionSlug: z.string().default("flagship"),
});

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slug = `${baseSlug}-${Date.now().toString(36).slice(-3)}`;

    const collection =
      (await db.collection.findUnique({ where: { slug: d.collectionSlug } })) ||
      (await db.collection.findFirst());
    if (!collection) {
      return NextResponse.json({ error: "No collection found" }, { status: 400 });
    }

    const skuBase = baseSlug.toUpperCase().replace(/-/g, "").slice(0, 6) + Date.now().toString(36).slice(-2).toUpperCase();

    const product = await db.product.create({
      data: {
        name: d.name.trim(),
        slug,
        subtitle: d.subtitle.trim(),
        description: d.description?.trim() || d.subtitle.trim(),
        basePrice: d.basePrice,
        category: d.category,
        material: d.material,
        weightGrams: d.weightGrams,
        dropMm: d.dropMm,
        badge: d.badge || "New",
        isFeatured: false,
        isLimited: d.category === "limited",
        collectionId: collection.id,
        specsJson: JSON.stringify([
          { label: "Weight", value: `${d.weightGrams} g (UK 8)` },
          { label: "Heel-to-Toe Drop", value: `${d.dropMm} mm` },
          { label: "Upper", value: d.material },
        ]),
        variants: {
          create: {
            colorName: d.colorName,
            colorHex: d.colorHex,
            skuPrefix: skuBase,
            imagesJson: JSON.stringify([d.imageUrl]),
            isDefault: true,
            sizes: {
              create: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"].map((size) => ({
                sizeLabel: size,
                stockQty: 10,
                sku: `${skuBase}-${size.replace(/\s+/g, "")}`,
              })),
            },
          },
        },
      },
      include: { variants: { include: { sizes: true } } },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    console.error("Admin product POST error:", err);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
    }

    const { id, ...data } = parsed.data;
    const product = await db.product.update({
      where: { id },
      data,
    });
    return NextResponse.json({ product });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await requireAdmin();
    const id = req.nextUrl.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
    await db.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
