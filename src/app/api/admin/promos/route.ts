import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const createPromoSchema = z.object({
  code: z.string().min(3).max(24),
  discountType: z.enum(["PERCENT", "FIXED"]),
  discountValue: z.number().int().min(1).max(100000),
  minOrder: z.number().int().min(0).default(0),
});

export async function GET() {
  try {
    await requireAdmin();
    const promos = await db.promoCode.findMany({ orderBy: { code: "asc" } });
    return NextResponse.json({ promos });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = createPromoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid promo code" }, { status: 400 });
    }
    const promo = await db.promoCode.create({
      data: {
        code: parsed.data.code.trim().toUpperCase(),
        discountType: parsed.data.discountType,
        discountValue: parsed.data.discountValue,
        minOrder: parsed.data.minOrder,
        active: true,
      },
    });
    return NextResponse.json({ promo }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Promo code already exists or invalid" }, { status: 409 });
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const { id, active } = (await req.json()) as { id?: string; active?: boolean };
    if (!id || typeof active !== "boolean") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const promo = await db.promoCode.update({ where: { id }, data: { active } });
    return NextResponse.json({ promo });
  } catch {
    return NextResponse.json({ error: "Failed to toggle promo" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await requireAdmin();
    const id = req.nextUrl.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
    await db.promoCode.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete promo" }, { status: 500 });
  }
}
