import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

async function main() {
  console.log("Expanding AURA catalog with 6 new studio silhouettes...");

  // Ensure Trail collection exists
  const trailCol = await prisma.collection.upsert({
    where: { slug: "trail" },
    update: {
      heroImage: "/images/products/olive-terra.webp",
    },
    create: {
      name: "All-Terrain Trail",
      slug: "trail",
      tagline: "Built beyond pavement.",
      description:
        "Weather-sealed ripstop uppers paired with architectural segmented outsoles tuned for wet rock, gravel, and city rain.",
      heroImage: "/images/products/olive-terra.webp",
      theme: "light",
      sortOrder: 5,
    },
  });

  const flagshipCol = await prisma.collection.findUnique({ where: { slug: "flagship" } });
  const pearlCol = await prisma.collection.findUnique({ where: { slug: "pearl-atelier" } });
  const perfCol = await prisma.collection.findUnique({ where: { slug: "performance" } });
  const limitedCol = await prisma.collection.findUnique({ where: { slug: "limited" } });

  const newProducts = [
    {
      name: "AURA Crimson Apex",
      slug: "aura-crimson-apex",
      subtitle: "Deep oxblood knit meets brushed bronze carbon.",
      description:
        "A statement runner crafted in deep oxblood monofilament knit over a sculpted gloss-obsidian midsole. Anchored by a brushed bronze heel stabilizer for commanding nocturnal presence.",
      basePrice: 21490,
      compareAtPrice: 24990,
      category: "limited",
      material: "Oxblood Knit & Bronze TPU",
      weightGrams: 256,
      dropMm: 8,
      badge: "Limited",
      isFeatured: true,
      isLimited: true,
      collectionId: limitedCol!.id,
      colorName: "Oxblood / Obsidian",
      colorHex: "#5C1B24",
      skuPrefix: "ACA-OXB",
      images: [
        "/images/products/crimson-apex.webp",
        "/media/stills/obsidian-profile.webp",
        "/media/stills/obsidian-front.webp",
      ],
      specs: [
        { label: "Weight", value: "256 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "8 mm" },
        { label: "Heel Clip", value: "Brushed Bronze Alloy" },
        { label: "Midsole", value: "Gloss Stealth AeroCore" },
      ],
    },
    {
      name: "AURA Sandstone Court",
      slug: "aura-sandstone-court",
      subtitle: "Warm suede and supple ivory full-grain leather.",
      description:
        "Timeless architectural court proportions distilled to pure essence. Supple ivory leather panels framed by brushed sandstone suede and a single champagne-gold top eyelet.",
      basePrice: 17490,
      compareAtPrice: null,
      category: "lifestyle",
      material: "Italian Suede & Full-Grain Leather",
      weightGrams: 312,
      dropMm: 4,
      badge: "New",
      isFeatured: true,
      isLimited: false,
      collectionId: pearlCol!.id,
      colorName: "Sandstone / Ivory",
      colorHex: "#C7B6A0",
      skuPrefix: "ASC-SND",
      images: [
        "/images/products/sandstone-court.webp",
        "/media/stills/pearl-hero.webp",
        "/media/stills/pearl-side.webp",
      ],
      specs: [
        { label: "Weight", value: "312 g (UK 8)" },
        { label: "Upper", value: "LWG Full-Grain Leather & Suede" },
        { label: "Outsole", value: "Tonal Cream Stitched Cupsole" },
        { label: "Eyelet", value: "Champagne-Gold Brass" },
      ],
    },
    {
      name: "AURA Arctic Glide",
      slug: "aura-arctic-glide",
      subtitle: "Glacier mesh with translucent frost-blue rebound.",
      description:
        "Our fastest marathon chassis yet. Featherlight glacier-white mesh floats above a translucent frost-blue nitrogen chamber and a forged silver carbon wing for effortless forward propulsion.",
      basePrice: 20990,
      compareAtPrice: 23990,
      category: "running",
      material: "Translucent AirMesh & Carbon",
      weightGrams: 198,
      dropMm: 9,
      badge: "Flagship",
      isFeatured: true,
      isLimited: false,
      collectionId: flagshipCol!.id,
      colorName: "Glacier / Frost Blue",
      colorHex: "#C9DCEE",
      skuPrefix: "AAG-GLC",
      images: [
        "/images/products/arctic-glide.webp",
        "/media/stills/macro-mid.webp",
        "/media/stills/pearl-rear.webp",
      ],
      specs: [
        { label: "Weight", value: "198 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "9 mm" },
        { label: "Plate", value: "Full-Length Silver Carbon Wing" },
        { label: "Midsole", value: "Frost Nitrogen AeroLite" },
      ],
    },
    {
      name: "AURA Olive Terra",
      slug: "aura-olive-terra",
      subtitle: "Sage ripstop built for wet stone and wild trails.",
      description:
        "Engineered for unpredictable terrain without sacrificing clean studio lines. Hydrophobic sage-olive ripstop meets espresso nubuck guards and a deep architectural slate lug outsole.",
      basePrice: 18490,
      compareAtPrice: null,
      category: "trail",
      material: "Water-Repellent Ripstop & Nubuck",
      weightGrams: 294,
      dropMm: 7,
      badge: "New",
      isFeatured: true,
      isLimited: false,
      collectionId: trailCol.id,
      colorName: "Sage Olive / Espresso",
      colorHex: "#6E7563",
      skuPrefix: "AOT-OLV",
      images: [
        "/images/products/olive-terra.webp",
        "/media/stills/macro-heel.webp",
      ],
      specs: [
        { label: "Weight", value: "294 g (UK 8)" },
        { label: "Upper", value: "DWR Ripstop & Nubuck" },
        { label: "Outsole", value: "Multi-Directional Slate Lug" },
        { label: "Weathering", value: "Splash-Proof Seam Tape" },
      ],
    },
    {
      name: "AURA Cobalt Pulse",
      slug: "aura-cobalt-pulse",
      subtitle: "Electric cobalt sprint trainer tuned for speed.",
      description:
        "Built for interval sessions and crisp city miles. Deep midnight navy knit transitions into electric cobalt micro-vents over a high-rebound architectural white sole.",
      basePrice: 16490,
      compareAtPrice: 18990,
      category: "performance",
      material: "Cobalt AeroWeave Knit",
      weightGrams: 224,
      dropMm: 8,
      badge: "Bestseller",
      isFeatured: false,
      isLimited: false,
      collectionId: perfCol!.id,
      colorName: "Midnight / Cobalt",
      colorHex: "#1E4FA3",
      skuPrefix: "ACP-CBL",
      images: [
        "/images/products/cobalt-pulse.webp",
        "/media/stills/macro-toe.webp",
      ],
      specs: [
        { label: "Weight", value: "224 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "8 mm" },
        { label: "Heel Clip", value: "Matte Obsidian Stabilizer" },
        { label: "Terrain", value: "Road / Track / Tempo" },
      ],
    },
    {
      name: "AURA Titanium Trail",
      slug: "aura-titanium-trail",
      subtitle: "Brushed titanium knit with segmented grip.",
      description:
        "Minimalist trail engineering in cool brushed titanium silver and charcoal gray. A segmented outsole articulates naturally over uneven surfaces while locking down the heel.",
      basePrice: 19490,
      compareAtPrice: null,
      category: "trail",
      material: "Titanium Knit & Segmented Rubber",
      weightGrams: 278,
      dropMm: 6,
      badge: "New",
      isFeatured: false,
      isLimited: false,
      collectionId: trailCol.id,
      colorName: "Titanium / Charcoal",
      colorHex: "#9DA1A8",
      skuPrefix: "ATT-TIT",
      images: [
        "/images/products/titanium-runner.webp",
        "/media/stills/macro-mid.webp",
      ],
      specs: [
        { label: "Weight", value: "278 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "6 mm" },
        { label: "Outsole", value: "Segmented All-Terrain Compound" },
        { label: "Finish", value: "Brushed Cool Titanium" },
      ],
    },
  ];

  for (const p of newProducts) {
    const existing = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (existing) continue;

    const prod = await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        subtitle: p.subtitle,
        description: p.description,
        basePrice: p.basePrice,
        compareAtPrice: p.compareAtPrice,
        category: p.category,
        material: p.material,
        weightGrams: p.weightGrams,
        dropMm: p.dropMm,
        badge: p.badge,
        isFeatured: p.isFeatured,
        isLimited: p.isLimited,
        collectionId: p.collectionId,
        specsJson: JSON.stringify(p.specs),
      },
    });

    const variant = await prisma.productVariant.create({
      data: {
        productId: prod.id,
        colorName: p.colorName,
        colorHex: p.colorHex,
        skuPrefix: p.skuPrefix,
        imagesJson: JSON.stringify(p.images),
        isDefault: true,
      },
    });

    for (const size of SIZES) {
      await prisma.variantSize.create({
        data: {
          variantId: variant.id,
          sizeLabel: size,
          stockQty: size === "UK 12" ? 4 : 14,
          sku: `${p.skuPrefix}-${size.replace(/\s+/g, "")}`,
        },
      });
    }
  }

  const total = await prisma.product.count();
  console.log(`Catalog expansion complete! Total products in DB: ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
