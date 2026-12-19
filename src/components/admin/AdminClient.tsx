"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Box,
  Check,
  IndianRupee,
  Mail,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Users,
} from "lucide-react";
import { formatINR, cn } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

interface AdminData {
  kpis: {
    revenue: number;
    ordersCount: number;
    productsCount: number;
    usersCount: number;
    subscribersCount: number;
    lowStockCount: number;
  };
  orders: {
    id: string;
    orderNumber: string;
    email: string;
    status: string;
    paymentMethod: string;
    total: number;
    createdAt: string;
    items: { id: string; productName: string; sizeLabel: string; quantity: number }[];
  }[];
  products: {
    id: string;
    name: string;
    slug: string;
    basePrice: number;
    category: string;
    badge: string | null;
    isFeatured: boolean;
    collection: { name: string };
  }[];
  lowStock: {
    id: string;
    productName: string;
    colorName: string;
    sizeLabel: string;
    stockQty: number;
    sku: string;
  }[];
  messages: {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    resolved: boolean;
    createdAt: string;
  }[];
}

interface PromoItem {
  id: string;
  code: string;
  discountType: string;
  discountValue: number;
  minOrder: number;
  active: boolean;
}

const ORDER_STATUSES = ["PLACED", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"];

export function AdminClient() {
  const { showToast } = useStore();
  const [data, setData] = useState<AdminData | null>(null);
  const [promos, setPromos] = useState<PromoItem[]>([]);
  const [tab, setTab] = useState<"orders" | "products" | "promos" | "messages">("orders");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // New Product form
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [pName, setPName] = useState("");
  const [pSub, setPSub] = useState("");
  const [pPrice, setPPrice] = useState("16990");
  const [pCat, setPCat] = useState("running");
  const [pImage, setPImage] = useState("/images/products/titanium-runner.png");

  // New Promo form
  const [promoCode, setPromoCode] = useState("");
  const [promoType, setPromoType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [promoValue, setPromoValue] = useState("15");
  const [promoMin, setPromoMin] = useState("10000");

  const load = async () => {
    setLoading(true);
    const [ovRes, prRes] = await Promise.all([
      fetch("/api/admin/overview", { cache: "no-store" }),
      fetch("/api/admin/promos", { cache: "no-store" }),
    ]);
    if (!ovRes.ok) {
      setError("Admin access required.");
      setLoading(false);
      return;
    }
    setData((await ovRes.json()) as AdminData);
    if (prRes.ok) {
      const pj = (await prRes.json()) as { promos: PromoItem[] };
      setPromos(pj.promos);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateOrderStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Order marked ${status}`);
      await load();
    }
  };

  const restock = async (variantSizeId: string, nextQty: number) => {
    const res = await fetch("/api/admin/stock", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ variantSizeId, stockQty: nextQty }),
    });
    if (res.ok) {
      showToast("Inventory updated");
      await load();
    }
  };

  const createProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: pName,
        subtitle: pSub,
        basePrice: Number(pPrice),
        category: pCat,
        imageUrl: pImage,
      }),
    });
    if (res.ok) {
      showToast("Product created!");
      setPName("");
      setPSub("");
      setShowNewProduct(false);
      await load();
    } else {
      showToast("Failed to create product");
    }
  };

  const deleteProduct = async (id: string) => {
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Product deleted");
      await load();
    }
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isFeatured: !current }),
    });
    if (res.ok) {
      showToast("Featured status updated");
      await load();
    }
  };

  const createPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/promos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: promoCode,
        discountType: promoType,
        discountValue: Number(promoValue),
        minOrder: Number(promoMin),
      }),
    });
    if (res.ok) {
      showToast("Promo created!");
      setPromoCode("");
      await load();
    } else {
      showToast("Promo code exists or invalid");
    }
  };

  const togglePromo = async (id: string, active: boolean) => {
    await fetch("/api/admin/promos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active: !active }),
    });
    await load();
  };

  const deletePromo = async (id: string) => {
    await fetch(`/api/admin/promos?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  };

  const toggleMessageResolved = async (id: string, resolved: boolean) => {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resolved: !resolved }),
    });
    await load();
  };

  if (loading) {
    return <div className="pt-32 text-center text-sm text-[#6e6e73]">Loading dashboard…</div>;
  }
  if (error || !data) {
    return (
      <div className="pt-32 text-center">
        <p className="text-lg font-semibold text-red-600">{error || "Access denied"}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
        AURA Studio Console
      </p>
      <h1 className="mt-1 text-4xl font-semibold tracking-tight">Admin Dashboard</h1>

      {/* KPIs */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Revenue", value: formatINR(data.kpis.revenue), icon: IndianRupee },
          { label: "Orders", value: String(data.kpis.ordersCount), icon: ShoppingBag },
          { label: "Silhouettes", value: String(data.kpis.productsCount), icon: Box },
          { label: "Customers", value: String(data.kpis.usersCount), icon: Users },
          { label: "Low Stock SKUs", value: String(data.kpis.lowStockCount), icon: AlertTriangle },
        ].map((k) => (
          <div key={k.label} className="hairline-card rounded-[24px] bg-white p-5">
            <k.icon className="h-5 w-5 text-[#6e6e73]" strokeWidth={1.6} />
            <p className="mt-4 text-2xl font-semibold tracking-tight tabular-nums">{k.value}</p>
            <p className="text-xs text-[#6e6e73]">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Category Catalog Analytics */}
      <div className="hairline-card mt-6 rounded-[24px] bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6e6e73]">
          Catalog Mix by Category
        </p>
        <div className="mt-4 space-y-3">
          {["running", "lifestyle", "performance", "trail", "limited"].map((cat) => {
            const count = data.products.filter((p) => p.category === cat).length;
            const pct = data.products.length > 0 ? Math.round((count / data.products.length) * 100) : 0;
            return (
              <div key={cat} className="flex items-center gap-4 text-xs">
                <span className="w-24 font-semibold capitalize text-[#1d1d1f]">{cat}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#f5f5f7]">
                  <div
                    className="h-full rounded-full bg-[#1d1d1f] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-16 text-right font-medium text-[#6e6e73] tabular-nums">
                  {count} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap gap-2">
        {(
          [
            { id: "orders", label: `Orders (${data.orders.length})` },
            { id: "products", label: `Products (${data.products.length})` },
            { id: "promos", label: `Promo Codes (${promos.length})` },
            { id: "messages", label: `Messages (${data.messages.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-full px-5 py-2 text-xs font-semibold transition",
              tab === t.id ? "bg-[#1d1d1f] text-white" : "bg-[#f5f5f7] text-[#4a4a4f] hover:bg-black/10"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="mt-6 space-y-10">
          <div className="hairline-card overflow-x-auto rounded-[24px] bg-white">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-black/8 bg-[#f5f5f7] text-xs uppercase tracking-wider text-[#6e6e73]">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {data.orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-4 font-semibold tabular-nums">{o.orderNumber}</td>
                    <td className="px-5 py-4 text-[#6e6e73]">{o.email}</td>
                    <td className="px-5 py-4">
                      {o.items.map((i) => `${i.productName} (${i.sizeLabel}) ×${i.quantity}`).join(", ")}
                    </td>
                    <td className="px-5 py-4 font-semibold tabular-nums">{formatINR(o.total)}</td>
                    <td className="px-5 py-4">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="rounded-full border border-black/15 bg-[#fbfbfd] px-3 py-1.5 text-xs font-semibold outline-none"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section>
            <h2 className="text-lg font-semibold">Low Stock Alerts</h2>
            <div className="hairline-card mt-3 divide-y divide-black/6 rounded-[24px] bg-white">
              {data.lowStock.length === 0 ? (
                <p className="p-6 text-sm text-[#6e6e73]">All sizes are comfortably stocked.</p>
              ) : (
                data.lowStock.slice(0, 10).map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm">
                    <div>
                      <p className="font-semibold">
                        {s.productName} · {s.sizeLabel}
                      </p>
                      <p className="text-xs text-[#6e6e73]">
                        {s.colorName} · {s.sku}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 tabular-nums">
                        {s.stockQty} left
                      </span>
                      <button
                        onClick={() => restock(s.id, s.stockQty + 10)}
                        className="rounded-full bg-[#1d1d1f] px-3 py-1 text-xs font-medium text-white hover:opacity-85"
                      >
                        +10
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {tab === "products" && (
        <div className="mt-6 space-y-6">
          <div className="flex justify-end">
            <button
              onClick={() => setShowNewProduct((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> New Silhouette
            </button>
          </div>

          {showNewProduct && (
            <form onSubmit={createProduct} className="hairline-card grid gap-4 rounded-[24px] bg-white p-6 sm:grid-cols-2">
              <input required value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Product Name" className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none" />
              <input required value={pPrice} type="number" onChange={(e) => setPPrice(e.target.value)} placeholder="Price (INR)" className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none" />
              <input required value={pSub} onChange={(e) => setPSub(e.target.value)} placeholder="Short subtitle" className="sm:col-span-2 rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none" />
              <select value={pCat} onChange={(e) => setPCat(e.target.value)} className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none">
                <option value="running">Running</option>
                <option value="lifestyle">Lifestyle</option>
                <option value="performance">Performance</option>
                <option value="trail">Trail</option>
                <option value="limited">Limited</option>
              </select>
              <input required value={pImage} onChange={(e) => setPImage(e.target.value)} placeholder="Image path" className="rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none" />
              <button type="submit" className="sm:col-span-2 rounded-full bg-[#1d1d1f] py-3 text-sm font-semibold text-white">
                Create Product
              </button>
            </form>
          )}

          <div className="hairline-card overflow-x-auto rounded-[24px] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-black/8 bg-[#f5f5f7] text-xs uppercase tracking-wider text-[#6e6e73]">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Collection</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Featured</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {data.products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3.5 font-semibold">{p.name}</td>
                    <td className="px-5 py-3.5 capitalize text-[#6e6e73]">{p.category}</td>
                    <td className="px-5 py-3.5 text-[#6e6e73]">{p.collection.name}</td>
                    <td className="px-5 py-3.5 font-semibold tabular-nums">{formatINR(p.basePrice)}</td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => toggleFeatured(p.id, p.isFeatured)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold",
                          p.isFeatured ? "bg-emerald-100 text-emerald-700" : "bg-[#f5f5f7] text-[#6e6e73]"
                        )}
                      >
                        {p.isFeatured ? "Featured" : "Standard"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="rounded-full p-1.5 text-[#86868b] hover:text-red-600"
                        aria-label="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "promos" && (
        <div className="mt-6 space-y-6">
          <form onSubmit={createPromo} className="hairline-card grid gap-3 rounded-[24px] bg-white p-5 sm:grid-cols-5">
            <input required value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="CODE (e.g. DROP20)" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm uppercase outline-none" />
            <select value={promoType} onChange={(e) => setPromoType(e.target.value as "PERCENT" | "FIXED")} className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none">
              <option value="PERCENT">Percent (%)</option>
              <option value="FIXED">Fixed (₹)</option>
            </select>
            <input required type="number" value={promoValue} onChange={(e) => setPromoValue(e.target.value)} placeholder="Value" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
            <input required type="number" value={promoMin} onChange={(e) => setPromoMin(e.target.value)} placeholder="Min Order" className="rounded-xl border border-black/10 px-3.5 py-2 text-sm outline-none" />
            <button type="submit" className="rounded-full bg-[#1d1d1f] px-4 py-2 text-xs font-semibold text-white">
              Add Promo
            </button>
          </form>

          <div className="hairline-card divide-y divide-black/6 rounded-[24px] bg-white">
            {promos.map((pr) => (
              <div key={pr.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
                <div className="flex items-center gap-3">
                  <Tag className="h-4 w-4 text-[#c8a97e]" />
                  <div>
                    <p className="font-semibold tracking-wider">{pr.code}</p>
                    <p className="text-xs text-[#6e6e73]">
                      {pr.discountType === "PERCENT" ? `${pr.discountValue}% off` : `${formatINR(pr.discountValue)} off`} · Min {formatINR(pr.minOrder)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePromo(pr.id, pr.active)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      pr.active ? "bg-emerald-100 text-emerald-700" : "bg-[#f5f5f7] text-[#6e6e73]"
                    )}
                  >
                    {pr.active ? "Active" : "Paused"}
                  </button>
                  <button onClick={() => deletePromo(pr.id)} className="p-1.5 text-[#86868b] hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="hairline-card mt-6 divide-y divide-black/6 rounded-[24px] bg-white">
          {data.messages.length === 0 ? (
            <p className="flex items-center gap-2 p-6 text-sm text-[#6e6e73]">
              <Mail className="h-4 w-4" /> No messages yet.
            </p>
          ) : (
            data.messages.map((m) => (
              <div key={m.id} className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6e6e73]">
                    <span className="font-semibold text-[#1d1d1f]">{m.name}</span>
                    <span>· {m.email}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold">{m.subject}</p>
                  <p className="mt-1 text-xs text-[#6e6e73]">{m.message}</p>
                </div>
                <button
                  onClick={() => toggleMessageResolved(m.id, m.resolved)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold",
                    m.resolved ? "bg-emerald-100 text-emerald-700" : "bg-[#f5f5f7] text-[#1d1d1f]"
                  )}
                >
                  <Check className="h-3.5 w-3.5" />
                  {m.resolved ? "Resolved" : "Mark Resolved"}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
