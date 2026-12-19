import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const { resolved } = (await req.json()) as { resolved?: boolean };
    const message = await db.contactMessage.update({
      where: { id },
      data: { resolved: Boolean(resolved) },
    });
    return NextResponse.json({ message });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}
