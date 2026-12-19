import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const [orders, products, usersCount, messages, subscribersCount] = await Promise.all([
      db.order.findMany({
        include: { items: true },
        orderBy: { createdAt: "desc" },
        take: 30,
      }),
      db.product.findMany({
        include: {
          collection: { select: { name: true } },
          variants: { include: { sizes: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      db.user.count(),
      db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      db.newsletterSubscriber.count(),
    ]);

    const revenue = orders
      .filter((o) => o.status !== "CANCELLED")
      .reduce((sum, o) => sum + o.total, 0);

    const lowStock = products.flatMap((p) =>
      p.variants.flatMap((v) =>
        v.sizes
          .filter((s) => s.stockQty <= 5)
          .map((s) => ({
            id: s.id,
            productName: p.name,
            colorName: v.colorName,
            sizeLabel: s.sizeLabel,
            stockQty: s.stockQty,
            sku: s.sku,
          }))
      )
    );

    return NextResponse.json({
      kpis: {
        revenue,
        ordersCount: orders.length,
        productsCount: products.length,
        usersCount,
        subscribersCount,
        lowStockCount: lowStock.length,
      },
      orders,
      products,
      lowStock,
      messages,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    console.error("Admin overview error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
