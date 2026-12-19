import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { formatINR, safeJsonParse } from "@/lib/utils";
import { PrintButton } from "@/components/account/PrintButton";

export const dynamic = "force-dynamic";

export default async function InvoicePage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { orderNumber } = await params;
  const order = await db.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) notFound();
  if (order.userId !== user.id && user.role !== "ADMIN") {
    redirect("/account");
  }

  const address = safeJsonParse<{
    fullName?: string;
    line1?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    phone?: string;
  }>(order.addressJson, {});

  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/account" className="text-xs font-semibold text-[#6e6e73] hover:text-[#1d1d1f]">
          ← Back to Account
        </Link>
        <PrintButton />
      </div>

      <div className="hairline-card rounded-[28px] bg-white p-8 shadow-sm md:p-12">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="text-2xl font-semibold tracking-[0.22em]">AURA</p>
            <p className="mt-1 text-xs text-[#6e6e73]">AURA Footwear Studio · jayuu3654@gmail.com</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
              Tax Invoice
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums">{order.orderNumber}</p>
            <p className="text-xs text-[#6e6e73]">
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">Billed To</p>
            <p className="mt-1 font-semibold">{address.fullName || order.email}</p>
            <p className="text-[#6e6e73]">{address.line1}</p>
            <p className="text-[#6e6e73]">
              {address.city}, {address.state} {address.postalCode}
            </p>
            <p className="text-[#6e6e73]">{address.phone || order.email}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
              Order Status
            </p>
            <p className="mt-1 font-semibold">{order.status}</p>
            <p className="text-xs text-[#6e6e73]">
              Payment: {order.paymentMethod} ({order.paymentStatus})
            </p>
          </div>
        </div>

        <table className="mt-8 w-full text-left text-sm">
          <thead className="border-b border-black/10 text-xs uppercase tracking-wider text-[#6e6e73]">
            <tr>
              <th className="py-3">Item</th>
              <th className="py-3">Finish / Size</th>
              <th className="py-3 text-center">Qty</th>
              <th className="py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/6">
            {order.items.map((item) => (
              <tr key={item.id}>
                <td className="py-3.5 font-medium">{item.productName}</td>
                <td className="py-3.5 text-[#6e6e73]">
                  {item.colorName} · {item.sizeLabel}
                </td>
                <td className="py-3.5 text-center tabular-nums">{item.quantity}</td>
                <td className="py-3.5 text-right font-semibold tabular-nums">
                  {formatINR(item.unitPrice * item.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="ml-auto mt-6 max-w-xs space-y-2 border-t border-black/10 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#6e6e73]">Subtotal</dt>
            <dd className="tabular-nums">{formatINR(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Discount</dt>
              <dd className="tabular-nums">-{formatINR(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-[#6e6e73]">Shipping</dt>
            <dd>{order.shipping === 0 ? "Free" : formatINR(order.shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-2 text-base font-semibold">
            <dt>Total (Incl. GST)</dt>
            <dd className="tabular-nums">{formatINR(order.total)}</dd>
          </div>
        </dl>

        <p className="mt-10 text-center text-xs text-[#86868b]">
          Thank you for choosing AURA Footwear Studio. For support, email jayuu3654@gmail.com.
        </p>
      </div>
    </div>
  );
}
