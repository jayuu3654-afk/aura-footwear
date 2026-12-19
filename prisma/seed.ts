import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

async function main() {
  console.log("Seeding AURA Footwear database...");

  // Users
  const adminHash = await bcrypt.hash("admin1234", 10);
  const userHash = await bcrypt.hash("user1234", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@aura.store" },
    update: {},
    create: {
      name: "AURA Studio Admin",
      email: "admin@aura.store",
      passwordHash: adminHash,
      role: "ADMIN",
      phone: "+91 98765 00001",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "alex@aura.store" },
    update: {},
    create: {
      name: "Aarav Mehta",
      email: "alex@aura.store",
      passwordHash: userHash,
      role: "USER",
      phone: "+91 98765 43210",
    },
  });

  // Default Address for customer
  const existingAddr = await prisma.address.findFirst({ where: { userId: customer.id } });
  if (!existingAddr) {
    await prisma.address.create({
      data: {
        userId: customer.id,
        label: "Studio",
        fullName: "Aarav Mehta",
        phone: "+91 98765 43210",
        line1: "42 Indiranagar 100ft Road",
        line2: "Near CMH Metro",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560038",
        country: "India",
        isDefault: true,
      },
    });
  }

  // Collections
  const collectionsData = [
    {
      name: "Flagship",
      slug: "flagship",
      tagline: "Zero-gravity precision.",
      description:
        "Our defining silhouettes engineered with dual-density AeroCore foam, carbon-fiber stability plates, and seamless monofilament knit.",
      heroImage: "/media/stills/obsidian-profile.webp",
      theme: "dark",
      sortOrder: 1,
    },
    {
      name: "Pearl Atelier",
      slug: "pearl-atelier",
      tagline: "Sculpted in light.",
      description:
        "Minimalist studio editions pairing pearl white knit uppers with warm champagne-gold detailing and brushed carbon heel counters.",
      heroImage: "/media/stills/pearl-hero.webp",
      theme: "light",
      sortOrder: 2,
    },
    {
      name: "Performance",
      slug: "performance",
      tagline: "Tuned for velocity.",
      description:
        "Ultra-responsive trainers designed for long-distance energy return, breathable airflow, and effortless stride transition.",
      heroImage: "/media/stills/macro-mid.webp",
      theme: "light",
      sortOrder: 3,
    },
    {
      name: "Limited Drops",
      slug: "limited",
      tagline: "Small-batch engineering.",
      description:
        "Numbered seasonal releases finished with titanium hardware, custom woven uppers, and collector-grade studio packaging.",
      heroImage: "/media/stills/obsidian-front.webp",
      theme: "dark",
      sortOrder: 4,
    },
  ];

  const collections: Record<string, string> = {};
  for (const c of collectionsData) {
    const col = await prisma.collection.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    collections[c.slug] = col.id;
  }

  // Products
  const productsData = [
    {
      name: "AURA Zero One",
      slug: "aura-zero-one",
      subtitle: "Obsidian flagship runner with carbon-tuned rebound.",
      description:
        "Sculpted from a single piece of engineered obsidian mesh and locked with an anodized titanium heel clip. The Zero One delivers silent impact absorption and razor-sharp toe-off across city pavement and studio floors.",
      basePrice: 18990,
      compareAtPrice: 21990,
      category: "running",
      material: "Monofilament Knit & Carbon",
      weightGrams: 248,
      dropMm: 8,
      badge: "Flagship",
      isFeatured: true,
      isLimited: false,
      collectionSlug: "flagship",
      specs: [
        { label: "Weight", value: "248 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "8 mm" },
        { label: "Midsole", value: "Dual-Density AeroCore Foam" },
        { label: "Heel Counter", value: "Matte Brushed Titanium TPU" },
        { label: "Upper", value: "3D Breathable Monofilament Knit" },
        { label: "Outsole", value: "High-Abrasion Micro-Lug Rubber" },
      ],
      variants: [
        {
          colorName: "Obsidian Black",
          colorHex: "#141416",
          skuPrefix: "AZ1-OBS",
          images: [
            "/media/stills/obsidian-profile.webp",
            "/media/stills/obsidian-side.webp",
            "/media/stills/obsidian-front.webp",
            "/media/stills/obsidian-rear.webp",
          ],
          videoUrl: "/media/hero-obsidian/loop.mp4",
          isDefault: true,
        },
        {
          colorName: "Pearl & Champagne",
          colorHex: "#E8E3DA",
          skuPrefix: "AZ1-PRL",
          images: [
            "/media/stills/pearl-hero.webp",
            "/media/stills/pearl-side.webp",
            "/media/stills/pearl-rear.webp",
            "/media/stills/macro-mid.webp",
          ],
          videoUrl: "/media/edition-pearl/loop.mp4",
          isDefault: false,
        },
      ],
    },
    {
      name: "AURA Pearl Pro",
      slug: "aura-pearl-pro",
      subtitle: "Featherweight woven knit. Champagne gold precision.",
      description:
        "Built for effortless all-day elevation. The Pearl Pro balances cloud-like softness with a forged carbon heel wing, framing a sculpted midsole engineered to return energy with every step.",
      basePrice: 16990,
      compareAtPrice: 19490,
      category: "lifestyle",
      material: "3D Engineered Knit",
      weightGrams: 226,
      dropMm: 6,
      badge: "New",
      isFeatured: true,
      isLimited: false,
      collectionSlug: "pearl-atelier",
      specs: [
        { label: "Weight", value: "226 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "6 mm" },
        { label: "Midsole", value: "Nitrogen-Infused AeroLite" },
        { label: "Heel Wing", value: "Forged Carbon Weave" },
        { label: "Finish", value: "Champagne Metallic Stitch" },
        { label: "Insole", value: "Contoured OrthoAir" },
      ],
      variants: [
        {
          colorName: "Pearl / Gold",
          colorHex: "#E5DFD5",
          skuPrefix: "APP-PGL",
          images: [
            "/media/stills/pearl-hero.webp",
            "/media/stills/pearl-rear.webp",
            "/media/stills/pearl-side.webp",
            "/media/stills/macro-toe.webp",
          ],
          videoUrl: "/media/edition-pearl/loop.mp4",
          isDefault: true,
        },
        {
          colorName: "Obsidian Stealth",
          colorHex: "#1B1B1E",
          skuPrefix: "APP-OBS",
          images: [
            "/media/stills/obsidian-side.webp",
            "/media/stills/obsidian-profile.webp",
            "/media/stills/obsidian-front.webp",
          ],
          videoUrl: "/media/hero-obsidian/loop.mp4",
          isDefault: false,
        },
      ],
    },
    {
      name: "AURA Kinetic X",
      slug: "aura-kinetic-x",
      subtitle: "Macro-tuned cushioning for relentless mileage.",
      description:
        "Featuring our widest sculpted AeroCore geometry and an articulated heel bevel. Kinetic X smooths out hard urban tarmac while keeping your stride locked in and remarkably cool.",
      basePrice: 15490,
      compareAtPrice: null,
      category: "performance",
      material: "AeroMesh & Carbon Plate",
      weightGrams: 262,
      dropMm: 10,
      badge: "Bestseller",
      isFeatured: true,
      isLimited: false,
      collectionSlug: "performance",
      specs: [
        { label: "Weight", value: "262 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "10 mm" },
        { label: "Plate", value: "Full-Length Flex Carbon" },
        { label: "Stack Height", value: "38 mm / 28 mm" },
        { label: "Lacing", value: "Flat Tension Lock" },
        { label: "Terrain", value: "Road / Track / Studio" },
      ],
      variants: [
        {
          colorName: "Titanium Mist",
          colorHex: "#8C8D92",
          skuPrefix: "AKX-TIT",
          images: [
            "/media/stills/macro-mid.webp",
            "/media/stills/macro-heel.webp",
            "/media/stills/macro-toe.webp",
            "/media/stills/pearl-hero.webp",
          ],
          videoUrl: "/media/story-macro/loop.mp4",
          isDefault: true,
        },
        {
          colorName: "Midnight Carbon",
          colorHex: "#0E0E10",
          skuPrefix: "AKX-MID",
          images: [
            "/media/stills/obsidian-profile.webp",
            "/media/stills/obsidian-rear.webp",
            "/media/stills/obsidian-front.webp",
          ],
          videoUrl: "/media/hero-obsidian/loop.mp4",
          isDefault: false,
        },
      ],
    },
    {
      name: "AURA Monolith LE",
      slug: "aura-monolith-le",
      subtitle: "Numbered studio drop. Pure matte obsidian.",
      description:
        "Produced in a strictly limited run of 500 pairs worldwide. Every seam is heat-welded for a monolithic silhouette, finished with brushed gunmetal accents and wax-dipped laces.",
      basePrice: 24990,
      compareAtPrice: null,
      category: "limited",
      material: "Ballistic Knit & Titanium",
      weightGrams: 254,
      dropMm: 8,
      badge: "Limited",
      isFeatured: true,
      isLimited: true,
      collectionSlug: "limited",
      specs: [
        { label: "Edition Size", value: "500 Numbered Pairs" },
        { label: "Weight", value: "254 g (UK 8)" },
        { label: "Hardware", value: "CNC Gunmetal Lace Tips" },
        { label: "Midsole", value: "Sculpted Stealth AeroCore" },
        { label: "Packaging", value: "Magnetic Matte Archive Box" },
      ],
      variants: [
        {
          colorName: "Triple Obsidian",
          colorHex: "#0A0A0B",
          skuPrefix: "AML-OBS",
          images: [
            "/media/stills/obsidian-front.webp",
            "/media/stills/obsidian-rear.webp",
            "/media/stills/obsidian-profile.webp",
          ],
          videoUrl: "/media/hero-obsidian/loop.mp4",
          isDefault: true,
        },
      ],
    },
    {
      name: "AURA Stride Air",
      slug: "aura-stride-air",
      subtitle: "Daily minimalism with zero break-in time.",
      description:
        "Designed for the rhythm of modern commuting and travel. Open-cell knit breathes effortlessly while the balanced 7mm geometry keeps posture natural from morning flights to late dinners.",
      basePrice: 12990,
      compareAtPrice: 14990,
      category: "lifestyle",
      material: "Open-Cell Knit",
      weightGrams: 218,
      dropMm: 7,
      badge: null,
      isFeatured: false,
      isLimited: false,
      collectionSlug: "pearl-atelier",
      specs: [
        { label: "Weight", value: "218 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "7 mm" },
        { label: "Upper", value: "Recycled Open-Cell Knit" },
        { label: "Midsole", value: "Soft-Bounce EVA Blend" },
        { label: "Care", value: "Spot Clean / Cold Air Dry" },
      ],
      variants: [
        {
          colorName: "Chalk Sand",
          colorHex: "#DFDAD0",
          skuPrefix: "ASA-SND",
          images: [
            "/media/stills/pearl-side.webp",
            "/media/stills/pearl-hero.webp",
            "/media/stills/macro-toe.webp",
          ],
          videoUrl: "/media/edition-pearl/loop.mp4",
          isDefault: true,
        },
        {
          colorName: "Graphite",
          colorHex: "#2C2C30",
          skuPrefix: "ASA-GRP",
          images: [
            "/media/stills/obsidian-side.webp",
            "/media/stills/obsidian-profile.webp",
          ],
          videoUrl: null,
          isDefault: false,
        },
      ],
    },
    {
      name: "AURA Pulse Tempo",
      slug: "aura-pulse-tempo",
      subtitle: "Precision rebound tuned for speed sessions.",
      description:
        "A nimble tempo trainer stripped of every unnecessary gram. Dual-zone outsole traction grips wet and dry asphalt while the molded collar locks your heel down on sharp corners.",
      basePrice: 14490,
      compareAtPrice: null,
      category: "running",
      material: "Ripstop Knit & Foam",
      weightGrams: 209,
      dropMm: 6,
      badge: "New",
      isFeatured: false,
      isLimited: false,
      collectionSlug: "performance",
      specs: [
        { label: "Weight", value: "209 g (UK 8)" },
        { label: "Heel-to-Toe Drop", value: "6 mm" },
        { label: "Cushion", value: "Reactive Heel Pod" },
        { label: "Collar", value: "360° Molded Lock" },
        { label: "Breathability", value: "High-Flow Zone Mesh" },
      ],
      variants: [
        {
          colorName: "Stone Gray",
          colorHex: "#9EA0A6",
          skuPrefix: "APT-STN",
          images: [
            "/media/stills/macro-heel.webp",
            "/media/stills/macro-mid.webp",
            "/media/stills/pearl-rear.webp",
          ],
          videoUrl: "/media/story-macro/loop.mp4",
          isDefault: true,
        },
        {
          colorName: "Deep Onyx",
          colorHex: "#111113",
          skuPrefix: "APT-ONX",
          images: [
            "/media/stills/obsidian-rear.webp",
            "/media/stills/obsidian-profile.webp",
          ],
          videoUrl: null,
          isDefault: false,
        },
      ],
    },
  ];

  const createdProducts: Record<string, string> = {};

  for (const p of productsData) {
    const existing = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (existing) {
      createdProducts[p.slug] = existing.id;
      continue;
    }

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
        collectionId: collections[p.collectionSlug],
        specsJson: JSON.stringify(p.specs),
      },
    });
    createdProducts[p.slug] = prod.id;

    for (const v of p.variants) {
      const variant = await prisma.productVariant.create({
        data: {
          productId: prod.id,
          colorName: v.colorName,
          colorHex: v.colorHex,
          skuPrefix: v.skuPrefix,
          imagesJson: JSON.stringify(v.images),
          videoUrl: v.videoUrl,
          isDefault: v.isDefault,
        },
      });

      for (const size of SIZES) {
        const sizeCode = size.replace(/\s+/g, "");
        const stockQty =
          size === "UK 12" ? 4 : size === "UK 8" || size === "UK 9" ? 18 : 11;
        await prisma.variantSize.create({
          data: {
            variantId: variant.id,
            sizeLabel: size,
            stockQty,
            sku: `${v.skuPrefix}-${sizeCode}`,
          },
        });
      }
    }
  }

  // Promo Codes
  await prisma.promoCode.upsert({
    where: { code: "AURA10" },
    update: {},
    create: {
      code: "AURA10",
      discountType: "PERCENT",
      discountValue: 10,
      minOrder: 10000,
      active: true,
    },
  });

  await prisma.promoCode.upsert({
    where: { code: "WELCOME1500" },
    update: {},
    create: {
      code: "WELCOME1500",
      discountType: "FIXED",
      discountValue: 1500,
      minOrder: 12000,
      active: true,
    },
  });

  // Reviews
  const existingReviews = await prisma.review.count();
  if (existingReviews === 0 && createdProducts["aura-zero-one"]) {
    await prisma.review.createMany({
      data: [
        {
          productId: createdProducts["aura-zero-one"],
          userId: customer.id,
          rating: 5,
          title: "Unbelievably light and refined",
          comment:
            "Feels like slipping into a custom-molded studio piece. Zero heel slip and the Obsidian finish looks even sharper in person.",
          verifiedPurchase: true,
        },
        {
          productId: createdProducts["aura-pearl-pro"],
          userId: admin.id,
          rating: 5,
          title: "Pure Apple-level attention to detail",
          comment:
            "The champagne stitch against pearl knit is subtle luxury done right. Wore them for 10 hours straight with zero fatigue.",
          verifiedPurchase: true,
        },
        {
          productId: createdProducts["aura-kinetic-x"],
          userId: customer.id,
          rating: 4,
          title: "Serious cushion for daily runs",
          comment:
            "The heel bevel makes long pavements effortless. Slightly snug at the midfoot, go true to size if you like a locked fit.",
          verifiedPurchase: true,
        },
      ],
    });
  }

  // Sample Order
  const existingOrder = await prisma.order.findUnique({ where: { orderNumber: "AURA-2026-1001" } });
  if (!existingOrder) {
    const firstSize = await prisma.variantSize.findFirst({
      where: { sku: "AZ1-OBS-UK8" },
      include: { variant: { include: { product: true } } },
    });
    if (firstSize) {
      await prisma.order.create({
        data: {
          orderNumber: "AURA-2026-1001",
          userId: customer.id,
          email: customer.email,
          status: "SHIPPED",
          paymentStatus: "PAID",
          paymentMethod: "CARD",
          subtotal: firstSize.variant.product.basePrice,
          discount: 0,
          shipping: 0,
          tax: 0,
          total: firstSize.variant.product.basePrice,
          addressJson: JSON.stringify({
            fullName: "Aarav Mehta",
            phone: "+91 98765 43210",
            line1: "42 Indiranagar 100ft Road",
            city: "Bengaluru",
            state: "Karnataka",
            postalCode: "560038",
            country: "India",
          }),
          items: {
            create: {
              variantSizeId: firstSize.id,
              productName: firstSize.variant.product.name,
              productSlug: firstSize.variant.product.slug,
              colorName: firstSize.variant.colorName,
              sizeLabel: firstSize.sizeLabel,
              unitPrice: firstSize.variant.product.basePrice,
              quantity: 1,
              imageUrl: "/media/stills/obsidian-profile.webp",
            },
          },
        },
      });
    }
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
