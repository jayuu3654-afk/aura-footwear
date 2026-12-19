"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/providers/StoreProvider";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser, refreshCart, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; user?: { role: string } };
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Sign in failed");
      return;
    }
    await Promise.all([refreshUser(), refreshCart()]);
    showToast("Welcome back!");
    router.push(data.user?.role === "ADMIN" ? "/admin" : "/account");
  };

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-md flex-col justify-center px-5 pt-24 pb-16">
      <div className="hairline-card rounded-[32px] bg-white p-8 shadow-xl shadow-black/[0.03]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
          AURA Account
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-[#6e6e73]">Track orders, wishlist drops, and manage addresses.</p>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
          />
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#1d1d1f] py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="mt-6 rounded-2xl bg-[#f5f5f7] p-4 text-[11px] leading-relaxed text-[#6e6e73]">
          <p className="font-semibold text-[#1d1d1f]">Demo Accounts</p>
          <p>Customer: alex@aura.store / user1234</p>
          <p>Admin: admin@aura.store / admin1234</p>
        </div>

        <p className="mt-6 text-center text-sm text-[#6e6e73]">
          New to AURA?{" "}
          <Link href="/register" className="font-semibold text-[#1d1d1f] hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
