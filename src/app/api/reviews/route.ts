import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { reviewSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Please sign in to leave a review" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid review" },
        { status: 400 }
      );
    }

    const hasPurchased = await db.order.findFirst({
      where: {
        userId: session.userId,
        items: { some: { variantSize: { variant: { productId: parsed.data.productId } } } },
      },
    });

    const review = await db.review.create({
      data: {
        productId: parsed.data.productId,
        userId: session.userId,
        rating: parsed.data.rating,
        title: parsed.data.title.trim(),
        comment: parsed.data.comment.trim(),
        verifiedPurchase: Boolean(hasPurchased),
      },
      include: { user: { select: { name: true } } },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (err) {
    console.error("Review POST error:", err);
    return NextResponse.json({ error: "Could not submit review" }, { status: 500 });
  }
}
