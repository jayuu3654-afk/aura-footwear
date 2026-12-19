"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, cn } from "@/lib/utils";
import { LogoutButton } from "./LogoutButton";

interface AddressItem {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface OrderView {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  createdAt: string;
  items: {
    id: string;
    productName: string;
    colorName: string;
    sizeLabel: string;
    quantity: number;
    imageUrl: string;
  }[];
}

interface WishlistView {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  imageUrl: string;
}

const TIMELINE_STEPS = ["PLACED", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED"];

export function AccountClient({
  user: initialUser,
  orders,
  wishlist,
  initialAddresses,
}: {
  user: { id: string; name: string; email: string; role: string; phone: string | null };
  orders: OrderView[];
  wishlist: WishlistView[];
  initialAddresses: AddressItem[];
}) {
  const { showToast, setUser } = useStore();
  const [name, setName] = useState(initialUser.name);
  const [phone, setPhone] = useState(initialUser.phone || "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [addresses, setAddresses] = useState<AddressItem[]>(initialAddresses);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrName, setAddrName] = useState(initialUser.name);
  const [addrPhone, setAddrPhone] = useState(initialUser.phone || "");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPin, setAddrPin] = useState("");

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });
    setSavingProfile(false);
    if (res.ok) {
      const data = (await res.json()) as { user: { id: string; name: string; email: string; role: string; phone: string | null } };
      setUser(data.user);
      showToast("Profile updated");
    } else {
      showToast("Could not update profile");
    }
  };

  const addAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: addrLabel,
        fullName: addrName,
        phone: addrPhone,
        line1: addrLine1,
        city: addrCity,
        state: addrState,
        postalCode: addrPin,
        country: "India",
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { address: AddressItem };
      setAddresses([data.address, ...addresses]);
      setShowAddrForm(false);
      setAddrLine1("");
      setAddrCity("");
      setAddrState("");
      setAddrPin("");
      showToast("Address saved");
    } else {
      showToast("Check address fields");
    }
  };

  const deleteAddress = async (id: string) => {
    const res = await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAddresses(addresses.filter((a) => a.id !== id));
      showToast("Address removed");
    }
  };

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-24 pt-28 md:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-black/8 pb-8 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
            Account
          </p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight">Hello, {name}.</h1>
          <p className="mt-1 text-sm text-[#6e6e73]">{initialUser.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {initialUser.role === "ADMIN" && (
            <Link
              href="/admin"
              className="rounded-full bg-[#c8a97e] px-5 py-2.5 text-xs font-semibold text-black hover:opacity-90"
            >
              Admin Dashboard
            </Link>
          )}
          <LogoutButton />
        </div>
      </div>

      {/* ORDERS WITH TRACKING TIMELINE */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Your Orders</h2>
        {orders.length === 0 ? (
          <div className="mt-5 rounded-[24px] bg-[#f5f5f7] p-10 text-center">
            <p className="text-sm text-[#6e6e73]">You haven&apos;t placed any orders yet.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-medium text-white"
            >
              Explore Shoes
            </Link>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {orders.map((order) => {
              const stepIdx = TIMELINE_STEPS.indexOf(order.status);
              return (
                <div key={order.id} className="hairline-card rounded-[24px] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/6 pb-4">
                    <div>
                      <p className="text-sm font-semibold tabular-nums">{order.orderNumber}</p>
                      <p className="text-xs text-[#6e6e73]">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/account/invoice/${order.orderNumber}`}
                        className="rounded-full border border-black/15 px-3 py-1 text-xs font-semibold hover:bg-[#f5f5f7]"
                      >
                        Invoice PDF
                      </Link>
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
                          order.status === "CANCELLED"
                            ? "bg-red-100 text-red-700"
                            : "bg-[#f5f5f7] text-[#1d1d1f]"
                        )}
                      >
                        {order.status}
                      </span>
                      <span className="text-base font-semibold tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>

                  {/* Order Status Timeline */}
                  {order.status !== "CANCELLED" && (
                    <div className="mt-5 grid grid-cols-5 gap-2">
                      {TIMELINE_STEPS.map((step, i) => {
                        const done = i <= stepIdx;
                        return (
                          <div key={step} className="flex flex-col items-center gap-1.5 text-center">
                            <div
                              className={cn(
                                "h-1.5 w-full rounded-full transition-colors",
                                done ? "bg-[#1d1d1f]" : "bg-black/10"
                              )}
                            />
                            <span
                              className={cn(
                                "text-[10px] font-semibold tracking-wide",
                                done ? "text-[#1d1d1f]" : "text-[#86868b]"
                              )}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="h-14 w-16 rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold">{item.productName}</p>
                          <p className="text-xs text-[#6e6e73]">
                            {item.colorName} · {item.sizeLabel} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* PROFILE & SAVED ADDRESSES */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-semibold tracking-tight">Profile Details</h2>
          <form onSubmit={saveProfile} className="hairline-card mt-5 space-y-4 rounded-[24px] bg-white p-6">
            <div>
              <label className="text-xs font-medium text-[#6e6e73]">Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-[#1d1d1f]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#6e6e73]">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-[#1d1d1f]"
              />
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-2.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {savingProfile ? "Saving…" : "Save Changes"}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Saved Addresses</h2>
            <button
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-4 py-2 text-xs font-semibold hover:bg-black/10"
            >
              <Plus className="h-3.5 w-3.5" /> Add Address
            </button>
          </div>

          {showAddrForm && (
            <form onSubmit={addAddress} className="hairline-card mt-4 grid gap-3 rounded-[24px] bg-white p-5 sm:grid-cols-2">
              <input required value={addrLabel} onChange={(e) => setAddrLabel(e.target.value)} placeholder="Label (Home / Studio)" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              <input required value={addrName} onChange={(e) => setAddrName(e.target.value)} placeholder="Full name" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              <input required value={addrPhone} onChange={(e) => setAddrPhone(e.target.value)} placeholder="Phone" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              <input required value={addrLine1} onChange={(e) => setAddrLine1(e.target.value)} placeholder="Street address" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              <input required value={addrCity} onChange={(e) => setAddrCity(e.target.value)} placeholder="City" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              <div className="grid grid-cols-2 gap-2">
                <input required value={addrState} onChange={(e) => setAddrState(e.target.value)} placeholder="State" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
                <input required value={addrPin} onChange={(e) => setAddrPin(e.target.value)} placeholder="PIN" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
              </div>
              <button type="submit" className="sm:col-span-2 rounded-full bg-[#1d1d1f] py-2.5 text-xs font-semibold text-white">
                Save Address
              </button>
            </form>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {addresses.map((a) => (
              <div key={a.id} className="hairline-card flex flex-col justify-between rounded-[24px] bg-white p-5 text-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-2.5 py-0.5 text-[11px] font-semibold">
                      <MapPin className="h-3 w-3" /> {a.label}
                    </span>
                    <button onClick={() => deleteAddress(a.id)} className="text-[#86868b] hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-3 font-semibold">{a.fullName}</p>
                  <p className="text-xs text-[#6e6e73]">{a.line1}</p>
                  <p className="text-xs text-[#6e6e73]">
                    {a.city}, {a.state} {a.postalCode}
                  </p>
                  <p className="mt-1 text-xs text-[#86868b]">{a.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WISHLIST */}
      <section id="wishlist" className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Saved Wishlist</h2>
        {wishlist.length === 0 ? (
          <p className="mt-4 text-sm text-[#6e6e73]">No saved items yet. Tap the heart on any silhouette.</p>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((w) => (
              <Link
                key={w.id}
                href={`/products/${w.slug}`}
                className="hairline-card overflow-hidden rounded-[24px] bg-white transition hover:shadow-lg"
              >
                <img src={w.imageUrl} alt={w.name} className="aspect-[16/10] w-full object-cover" />
                <div className="flex items-center justify-between p-4">
                  <span className="font-semibold">{w.name}</span>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatINR(w.basePrice)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
