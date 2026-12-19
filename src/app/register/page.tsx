"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/providers/StoreProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser, refreshCart, showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Registration failed");
      return;
    }
    await Promise.all([refreshUser(), refreshCart()]);
    showToast("Account created!");
    router.push("/account");
  };

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-md flex-col justify-center px-5 pt-24 pb-16">
      <div className="hairline-card rounded-[32px] bg-white p-8 shadow-xl shadow-black/[0.03]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
          Join AURA
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Create account</h1>
        <p className="mt-1 text-sm text-[#6e6e73]">Access early drops and faster studio checkout.</p>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
          />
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
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min. 6 characters)"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
          />
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#1d1d1f] py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Creating…" : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6e6e73]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#1d1d1f] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
