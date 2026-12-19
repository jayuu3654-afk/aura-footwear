import { db } from "./db";
import { getCartSessionId, getSession } from "./auth";
import { calculateTotals } from "./pricing";
import { safeJsonParse } from "./utils";

export interface CartItemView {
  id: string;
  variantSizeId: string;
  quantity: number;
  productId: string;
  productName: string;
  productSlug: string;
  colorName: string;
  colorHex: string;
  sizeLabel: string;
  unitPrice: number;
  imageUrl: string;
  stockQty: number;
}

export async function getCartData(promoCode?: string | null) {
  const session = await getSession();
  const sid = await getCartSessionId();

  if (!session && !sid) {
    return {
      items: [] as CartItemView[],
      itemCount: 0,
      promo: null,
      ...calculateTotals(0, null),
    };
  }

  const where = session ? { userId: session.userId } : { sessionId: sid!, userId: null };

  const rows = await db.cartItem.findMany({
    where,
    include: {
      variantSize: {
        include: {
          variant: {
            include: {
              product: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const items: CartItemView[] = rows.map((r) => {
    const images = safeJsonParse<string[]>(r.variantSize.variant.imagesJson, []);
    return {
      id: r.id,
      variantSizeId: r.variantSizeId,
      quantity: r.quantity,
      productId: r.variantSize.variant.product.id,
      productName: r.variantSize.variant.product.name,
      productSlug: r.variantSize.variant.product.slug,
      colorName: r.variantSize.variant.colorName,
      colorHex: r.variantSize.variant.colorHex,
      sizeLabel: r.variantSize.sizeLabel,
      unitPrice: r.variantSize.variant.product.basePrice,
      imageUrl: images[0] || "/media/stills/obsidian-profile.webp",
      stockQty: r.variantSize.stockQty,
    };
  });

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  let promo = null;
  if (promoCode) {
    promo = await db.promoCode.findUnique({
      where: { code: promoCode.trim().toUpperCase() },
    });
  }

  return {
    items,
    itemCount,
    promo:
      promo && promo.active
        ? {
            id: promo.id,
            code: promo.code,
            discountType: promo.discountType,
            discountValue: promo.discountValue,
            minOrder: promo.minOrder,
          }
        : null,
    ...calculateTotals(subtotal, promo),
  };
}

export async function mergeGuestCartIntoUser(userId: string) {
  const sid = await getCartSessionId();
  if (!sid) return;

  const guestItems = await db.cartItem.findMany({
    where: { sessionId: sid, userId: null },
  });

  for (const item of guestItems) {
    const existing = await db.cartItem.findFirst({
      where: { userId, variantSizeId: item.variantSizeId },
    });
    if (existing) {
      await db.cartItem.update({
        where: { id: existing.id },
        data: { quantity: Math.min(10, existing.quantity + item.quantity) },
      });
      await db.cartItem.delete({ where: { id: item.id } });
    } else {
      await db.cartItem.update({
        where: { id: item.id },
        data: { userId, sessionId: null },
      });
    }
  }
}
