"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, Tag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/utils";

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, refreshCart, showToast } = useStore();
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const applyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = await fetch("/api/promo/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: promoInput.trim(), subtotal: cart.subtotal }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; promo?: { code: string } };
    if (!res.ok) {
      setPromoMsg(data.error || "Invalid promo code");
      return;
    }
    await refreshCart(data.promo?.code || promoInput.trim());
    setPromoMsg(`Code ${data.promo?.code} applied!`);
    showToast(`Promo ${data.promo?.code} applied`);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-24 pt-28 md:px-8">
      <h1 className="text-4xl font-semibold tracking-[-0.035em]">Your Bag</h1>
      <p className="mt-1 text-sm text-[#6e6e73]">
        {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"} · Complimentary express shipping over ₹10,000
      </p>

      {cart.items.length === 0 ? (
        <div className="mt-14 rounded-[32px] bg-[#f5f5f7] py-24 text-center">
          <p className="text-xl font-semibold">Your bag is currently empty.</p>
          <p className="mt-2 text-sm text-[#6e6e73]">Discover engineered silhouettes built for daily motion.</p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-[#1d1d1f] px-7 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="divide-y divide-black/8 lg:col-span-7">
            {cart.items.map((item) => (
              <div key={item.id} className="flex gap-5 py-6">
                <Link
                  href={`/products/${item.productSlug}`}
                  className="h-28 w-36 shrink-0 overflow-hidden rounded-2xl bg-[#f5f5f7]"
                >
                  <img src={item.imageUrl} alt={item.productName} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${item.productSlug}`} className="text-lg font-semibold hover:underline">
                        {item.productName}
                      </Link>
                      <span className="text-base font-semibold tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#6e6e73]">
                      {item.colorName} · {item.sizeLabel}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
                      <button
                        onClick={() => updateCartQty(item.id, item.quantity - 1)}
                        className="p-2 hover:opacity-60"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.id, item.quantity + 1)}
                        className="p-2 hover:opacity-60"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6e6e73] hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#f5f5f7] p-7">
              <h2 className="text-lg font-semibold tracking-tight">Order Summary</h2>
              <form onSubmit={applyPromo} className="mt-5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868b]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try AURA10)"
                    className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
                >
                  Apply
                </button>
              </form>
              {promoMsg && <p className="mt-2 text-xs font-medium text-[#4a4a4f]">{promoMsg}</p>}

              <dl className="mt-6 space-y-3 border-t border-black/8 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Subtotal</dt>
                  <dd className="font-medium tabular-nums">{formatINR(cart.subtotal)}</dd>
                </div>
                {cart.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Discount ({cart.promo?.code})</dt>
                    <dd className="font-medium tabular-nums">-{formatINR(cart.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Shipping</dt>
                  <dd className="font-medium">{cart.shipping === 0 ? "Free" : formatINR(cart.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatINR(cart.total)}</dd>
                </div>
              </dl>

              <Link
                href={cart.promo ? `/checkout?promo=${encodeURIComponent(cart.promo.code)}` : "/checkout"}
                className="mt-6 flex w-full items-center justify-center rounded-full bg-[#1d1d1f] py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Proceed to Checkout
              </Link>
              <p className="mt-3 text-center text-[11px] text-[#6e6e73]">
                Try codes: <span className="font-semibold">AURA10</span> or{" "}
                <span className="font-semibold">WELCOME1500</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
