import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ items: [] });

  const items = await db.wishlistItem.findMany({
    where: { userId: session.userId },
    include: {
      product: {
        include: {
          variants: { where: { isDefault: true }, take: 1 },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please sign in to save favorites" }, { status: 401 });
  }

  const { productId } = (await req.json()) as { productId?: string };
  if (!productId) {
    return NextResponse.json({ error: "productId required" }, { status: 400 });
  }

  const existing = await db.wishlistItem.findUnique({
    where: { userId_productId: { userId: session.userId, productId } },
  });

  if (existing) {
    await db.wishlistItem.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false });
  }

  await db.wishlistItem.create({
    data: { userId: session.userId, productId },
  });
  return NextResponse.json({ saved: true });
}
