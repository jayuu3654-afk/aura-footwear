"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("Saving...");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
    setStatus(res.ok ? data.message || "Subscribed." : data.error || "Try again.");
    if (res.ok) setEmail("");
  };

  return (
    <footer className="border-t border-black/8 bg-[#f5f5f7] text-[#1d1d1f]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-lg font-semibold tracking-[0.22em]">AURA</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6e6e73]">
              Engineered for motion. Minimalist studio footwear crafted with carbon-tuned rebound
              and featherweight monofilament knit.
            </p>
            <form onSubmit={onSubscribe} className="mt-6 flex max-w-xs items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Join drop alerts"
                className="w-full rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#1d1d1f]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d1d1f] text-white transition hover:opacity-85"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {status && <p className="mt-2 text-xs text-[#6e6e73]">{status}</p>}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]">
                Collections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href="/shop" className="hover:underline">All Silhouettes</Link></li>
                <li><Link href="/collections/flagship" className="hover:underline">Flagship</Link></li>
                <li><Link href="/collections/pearl-atelier" className="hover:underline">Pearl Atelier</Link></li>
                <li><Link href="/collections/performance" className="hover:underline">Performance</Link></li>
                <li><Link href="/collections/limited" className="hover:underline">Limited Drops</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href="/story" className="hover:underline">Craftsmanship</Link></li>
                <li><Link href="/lookbook" className="hover:underline">Lookbook</Link></li>
                <li><Link href="/support" className="hover:underline">Size Guide</Link></li>
                <li><Link href="/support#contact" className="hover:underline">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]">
                Account
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href="/account" className="hover:underline">Orders & Tracking</Link></li>
                <li><Link href="/account#wishlist" className="hover:underline">Wishlist</Link></li>
                <li><Link href="/cart" className="hover:underline">Shopping Bag</Link></li>
                <li><Link href="/login" className="hover:underline">Sign In</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-black/8 bg-white px-6 py-6 text-center shadow-sm sm:flex sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold text-[#1d1d1f]">
              Want a custom website like this for your brand?
            </p>
            <p className="mt-0.5 text-xs text-[#6e6e73]">
              Agar kisi ko yeh website chahiye, seedhe email karein — click karke open ho jayega.
            </p>
          </div>
          <a
            href="mailto:jayuu3654@gmail.com?subject=Inquiry%3A%20I%20want%20this%20website%20(AURA%20Style)&body=Hi%20Jayu%2C%0A%0AI%20saw%20your%20website%20and%20would%20love%20to%20get%20one%20built.%20Let%E2%80%99s%20connect!"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-85 sm:mt-0"
          >
            jayuu3654@gmail.com
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-black/8 pt-6 text-xs text-[#6e6e73] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AURA Footwear Studio. All rights reserved.</p>
          <p>Complimentary Express Shipping over ₹10,000 · 30-Day Returns</p>
        </div>
      </div>
    </footer>
  );
}
