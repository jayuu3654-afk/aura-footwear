import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrCreateCartSessionId, getSession } from "@/lib/auth";
import { getCartData } from "@/lib/cart-server";
import { cartAddSchema, cartUpdateSchema } from "@/lib/validators";

export async function GET(req: NextRequest) {
  try {
    const promo = req.nextUrl.searchParams.get("promo");
    const data = await getCartData(promo);
    return NextResponse.json(data);
  } catch (err) {
    console.error("Cart GET error:", err);
    return NextResponse.json({ error: "Failed to load bag" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = cartAddSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request" },
        { status: 400 }
      );
    }

    const size = await db.variantSize.findUnique({
      where: { id: parsed.data.variantSizeId },
    });
    if (!size) {
      return NextResponse.json({ error: "Selected size not found" }, { status: 404 });
    }
    if (size.stockQty < parsed.data.quantity) {
      return NextResponse.json({ error: "Insufficient stock for this size" }, { status: 409 });
    }

    const session = await getSession();
    const sid = session ? null : await getOrCreateCartSessionId();

    const existing = await db.cartItem.findFirst({
      where: session
        ? { userId: session.userId, variantSizeId: size.id }
        : { sessionId: sid!, userId: null, variantSizeId: size.id },
    });

    if (existing) {
      const nextQty = Math.min(size.stockQty, Math.min(10, existing.quantity + parsed.data.quantity));
      await db.cartItem.update({
        where: { id: existing.id },
        data: { quantity: nextQty },
      });
    } else {
      await db.cartItem.create({
        data: {
          userId: session?.userId ?? null,
          sessionId: sid,
          variantSizeId: size.id,
          quantity: parsed.data.quantity,
        },
      });
    }

    const data = await getCartData();
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    console.error("Cart POST error:", err);
    return NextResponse.json({ error: "Failed to add to bag" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const parsed = cartUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }

    const session = await getSession();
    const sid = session ? null : await getOrCreateCartSessionId();

    const item = await db.cartItem.findUnique({
      where: { id: parsed.data.itemId },
      include: { variantSize: true },
    });
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const owned = session ? item.userId === session.userId : item.sessionId === sid;
    if (!owned) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (parsed.data.quantity === 0) {
      await db.cartItem.delete({ where: { id: item.id } });
    } else {
      const capped = Math.min(parsed.data.quantity, item.variantSize.stockQty);
      await db.cartItem.update({
        where: { id: item.id },
        data: { quantity: capped },
      });
    }

    const data = await getCartData();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Cart PATCH error:", err);
    return NextResponse.json({ error: "Failed to update bag" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const itemId = req.nextUrl.searchParams.get("itemId");
    const session = await getSession();
    const sid = session ? null : await getOrCreateCartSessionId();

    if (itemId) {
      const item = await db.cartItem.findUnique({ where: { id: itemId } });
      if (item && (session ? item.userId === session.userId : item.sessionId === sid)) {
        await db.cartItem.delete({ where: { id: itemId } });
      }
    } else {
      await db.cartItem.deleteMany({
        where: session ? { userId: session.userId } : { sessionId: sid!, userId: null },
      });
    }

    const data = await getCartData();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Cart DELETE error:", err);
    return NextResponse.json({ error: "Failed to remove item" }, { status: 500 });
  }
}
