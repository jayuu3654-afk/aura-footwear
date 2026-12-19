import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { AccountClient } from "@/components/account/AccountClient";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [orders, wishlist, addresses] = await Promise.all([
    db.order.findMany({
      where: { userId: user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    }),
    db.wishlistItem.findMany({
      where: { userId: user.id },
      include: {
        product: { include: { variants: { where: { isDefault: true }, take: 1 } } },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.address.findMany({
      where: { userId: user.id },
      orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
    }),
  ]);

  return (
    <AccountClient
      user={{
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
      }}
      orders={orders.map((o) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        status: o.status,
        total: o.total,
        createdAt: o.createdAt.toISOString(),
        items: o.items,
      }))}
      wishlist={wishlist.map((w) => ({
        id: w.id,
        name: w.product.name,
        slug: w.product.slug,
        basePrice: w.product.basePrice,
        imageUrl:
          safeJsonParse<string[]>(w.product.variants[0]?.imagesJson, [])[0] ||
          "/media/stills/obsidian-profile.webp",
      }))}
      initialAddresses={addresses}
    />
  );
}
