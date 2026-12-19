import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { code, subtotal } = (await req.json()) as { code?: string; subtotal?: number };
    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Enter a promo code" }, { status: 400 });
    }

    const promo = await db.promoCode.findUnique({
      where: { code: code.trim().toUpperCase() },
    });

    if (!promo || !promo.active) {
      return NextResponse.json({ error: "Invalid or expired promo code" }, { status: 404 });
    }

    if (promo.expiresAt && promo.expiresAt < new Date()) {
      return NextResponse.json({ error: "This promo code has expired" }, { status: 400 });
    }

    if (typeof subtotal === "number" && subtotal < promo.minOrder) {
      return NextResponse.json(
        { error: `Minimum order of ₹${promo.minOrder.toLocaleString("en-IN")} required` },
        { status: 400 }
      );
    }

    return NextResponse.json({
      promo: {
        id: promo.id,
        code: promo.code,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        minOrder: promo.minOrder,
      },
    });
  } catch (err) {
    console.error("Promo validate error:", err);
    return NextResponse.json({ error: "Could not validate promo code" }, { status: 500 });
  }
}
