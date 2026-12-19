import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const stockSchema = z.object({
  variantSizeId: z.string().min(1),
  stockQty: z.number().int().min(0).max(999),
});

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = stockSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid stock value" }, { status: 400 });
    }

    const updated = await db.variantSize.update({
      where: { id: parsed.data.variantSizeId },
      data: { stockQty: parsed.data.stockQty },
    });

    return NextResponse.json({ size: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to update stock" }, { status: 500 });
  }
}
