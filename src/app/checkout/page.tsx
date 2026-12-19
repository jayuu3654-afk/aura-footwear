"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, Lock, Smartphone, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, cn } from "@/lib/utils";

function CheckoutInner() {
  const sp = useSearchParams();
  const initialPromo = sp.get("promo") || "";
  const { cart, user, refreshCart, showToast } = useStore();

  const [email, setEmail] = useState(user?.email || "");
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"CARD" | "UPI" | "COD">("CARD");
  const [promoCode, setPromoCode] = useState(initialPromo);
  const [giftNote, setGiftNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<{
    orderNumber: string;
    total: number;
    email: string;
    paymentMethod: string;
  } | null>(null);

  useEffect(() => {
    if (user) {
      setEmail((e) => e || user.email);
      setFullName((n) => n || user.name);
      if (user.phone) setPhone((p) => p || user.phone || "");
    }
  }, [user]);

  useEffect(() => {
    if (initialPromo) refreshCart(initialPromo);
  }, [initialPromo, refreshCart]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        paymentMethod,
        promoCode: promoCode || undefined,
        giftNote: giftNote || undefined,
        address: {
          fullName,
          phone,
          line1,
          line2: line2 || undefined,
          city,
          state,
          postalCode,
          country: "India",
        },
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      order?: { orderNumber: string; total: number; email: string; paymentMethod: string };
    };
    setSubmitting(false);

    if (!res.ok) {
      setError(data.error || "Checkout failed");
      showToast(data.error || "Checkout failed");
      return;
    }

    if (data.order) {
      setOrder(data.order);
      await refreshCart();
    }
  };

  if (order) {
    return (
      <div className="mx-auto max-w-xl px-5 pb-24 pt-32 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" strokeWidth={1.6} />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73]">
          Order Confirmed
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Thank you for your order.</h1>
        <p className="mt-3 text-sm text-[#6e6e73]">
          Confirmation sent to <span className="font-medium text-[#1d1d1f]">{order.email}</span>
        </p>

        <div className="mt-8 rounded-[28px] bg-[#f5f5f7] p-6 text-left text-sm">
          <div className="flex justify-between py-1.5">
            <span className="text-[#6e6e73]">Order Number</span>
            <span className="font-semibold tabular-nums">{order.orderNumber}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span className="text-[#6e6e73]">Payment Method</span>
            <span className="font-medium">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between border-t border-black/8 pt-3 mt-2 text-base font-semibold">
            <span>Total Paid</span>
            <span className="tabular-nums">{formatINR(order.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/account"
            className="rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Track Order
          </Link>
          <Link
            href="/shop"
            className="rounded-full bg-[#f5f5f7] px-6 py-3 text-sm font-medium text-[#1d1d1f] hover:bg-black/10"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-24 pt-28 md:px-8">
      <h1 className="text-4xl font-semibold tracking-[-0.035em]">Checkout</h1>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6e6e73]">
        <Lock className="h-3.5 w-3.5" /> Server-verified pricing & encrypted checkout
      </p>

      {cart.items.length === 0 ? (
        <div className="mt-12 rounded-[28px] bg-[#f5f5f7] p-16 text-center">
          <p className="text-lg font-medium">Your bag is empty.</p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="hairline-card rounded-[28px] bg-white p-6 md:p-7">
              <h2 className="text-lg font-semibold">1. Contact & Shipping</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="sm:col-span-2 rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <input
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="Street address"
                  className="sm:col-span-2 rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <input
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  placeholder="Apartment, suite, landmark (optional)"
                  className="sm:col-span-2 rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="State"
                    className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                  />
                  <input
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="PIN code"
                    className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
                  />
                </div>
              </div>
            </section>

            <section className="hairline-card rounded-[28px] bg-white p-6 md:p-7">
              <h2 className="text-lg font-semibold">2. Payment Method (Demo Mode)</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { id: "CARD" as const, label: "Card", icon: CreditCard },
                  { id: "UPI" as const, label: "UPI", icon: Smartphone },
                  { id: "COD" as const, label: "Cash on Delivery", icon: Truck },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium transition",
                      paymentMethod === m.id
                        ? "border-[#1d1d1f] bg-[#1d1d1f] text-white"
                        : "border-black/10 bg-[#fbfbfd] hover:border-black/30"
                    )}
                  >
                    <m.icon className="h-5 w-5" />
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (optional)"
                  className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none"
                />
                <input
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Gift note (optional)"
                  className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none"
                />
              </div>
            </section>

            {error && (
              <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[28px] bg-[#f5f5f7] p-7">
              <h2 className="text-lg font-semibold">Bag Summary</h2>
              <ul className="mt-4 divide-y divide-black/6">
                {cart.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-3">
                    <img
                      src={item.imageUrl}
                      alt={item.productName}
                      className="h-14 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.productName}</p>
                      <p className="text-xs text-[#6e6e73]">
                        {item.colorName} · {item.sizeLabel} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2.5 border-t border-black/8 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Subtotal</dt>
                  <dd className="tabular-nums">{formatINR(cart.subtotal)}</dd>
                </div>
                {cart.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Discount</dt>
                    <dd className="tabular-nums">-{formatINR(cart.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Shipping</dt>
                  <dd>{cart.shipping === 0 ? "Free" : formatINR(cart.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatINR(cart.total)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#1d1d1f] py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {submitting ? "Placing Order…" : `Place Order · ${formatINR(cart.total)}`}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-sm text-[#6e6e73]">Loading checkout…</div>}>
      <CheckoutInner />
    </Suspense>
  );
}
