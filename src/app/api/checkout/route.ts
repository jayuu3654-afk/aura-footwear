import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCartSessionId, getSession } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validators";
import { calculateTotals, generateOrderNumber } from "@/lib/pricing";
import { safeJsonParse } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid checkout details" },
        { status: 400 }
      );
    }

    const session = await getSession();
    const sid = await getCartSessionId();

    if (!session && !sid) {
      return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
    }

    const result = await db.$transaction(async (tx) => {
      const where = session ? { userId: session.userId } : { sessionId: sid!, userId: null };
      const cartItems = await tx.cartItem.findMany({
        where,
        include: {
          variantSize: {
            include: {
              variant: {
                include: { product: true },
              },
            },
          },
        },
      });

      if (cartItems.length === 0) {
        throw new Error("EMPTY_CART");
      }

      // Check stock & decrement atomically
      for (const item of cartItems) {
        if (item.variantSize.stockQty < item.quantity) {
          throw new Error(
            `INSUFFICIENT_STOCK:${item.variantSize.variant.product.name} (${item.variantSize.sizeLabel})`
          );
        }
        await tx.variantSize.update({
          where: { id: item.variantSizeId },
          data: { stockQty: { decrement: item.quantity } },
        });
      }

      const subtotal = cartItems.reduce(
        (sum, item) => sum + item.variantSize.variant.product.basePrice * item.quantity,
        0
      );

      let promo = null;
      if (parsed.data.promoCode) {
        promo = await tx.promoCode.findUnique({
          where: { code: parsed.data.promoCode.trim().toUpperCase() },
        });
        if (!promo || !promo.active || subtotal < promo.minOrder) {
          promo = null;
        }
      }

      const totals = calculateTotals(subtotal, promo);
      const orderNumber = generateOrderNumber();

      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: session?.userId ?? null,
          email: parsed.data.email.toLowerCase(),
          status: "CONFIRMED",
          paymentStatus: parsed.data.paymentMethod === "COD" ? "COD" : "PAID",
          paymentMethod: parsed.data.paymentMethod,
          subtotal: totals.subtotal,
          discount: totals.discount,
          shipping: totals.shipping,
          tax: totals.tax,
          total: totals.total,
          promoCodeId: promo?.id ?? null,
          addressJson: JSON.stringify(parsed.data.address),
          giftNote: parsed.data.giftNote || null,
          items: {
            create: cartItems.map((item) => {
              const images = safeJsonParse<string[]>(item.variantSize.variant.imagesJson, []);
              return {
                variantSizeId: item.variantSizeId,
                productName: item.variantSize.variant.product.name,
                productSlug: item.variantSize.variant.product.slug,
                colorName: item.variantSize.variant.colorName,
                sizeLabel: item.variantSize.sizeLabel,
                unitPrice: item.variantSize.variant.product.basePrice,
                quantity: item.quantity,
                imageUrl: images[0] || "/media/stills/obsidian-profile.webp",
              };
            }),
          },
        },
        include: { items: true },
      });

      await tx.cartItem.deleteMany({ where });
      return order;
    });

    return NextResponse.json({ order: result }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "EMPTY_CART") {
      return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
    }
    if (message.startsWith("INSUFFICIENT_STOCK:")) {
      return NextResponse.json(
        { error: `Out of stock: ${message.replace("INSUFFICIENT_STOCK:", "")}` },
        { status: 409 }
      );
    }
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}
