"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How do AURA silhouettes fit?",
    a: "All silhouettes run true to UK/IND sizing with a gently sculpted midfoot lock. If you are between sizes or prefer extra toe splay, go half a size up.",
  },
  {
    q: "How long does express shipping take?",
    a: "Orders ship within 24 business hours. Metro deliveries arrive in 2–3 business days; rest of India in 3–5 business days. Free over ₹10,000.",
  },
  {
    q: "What is your return & exchange policy?",
    a: "Unworn pairs in original studio packaging can be exchanged or returned within 30 days of delivery at zero pickup cost.",
  },
  {
    q: "How do I care for engineered knit uppers?",
    a: "Brush off dry dust with a soft bristle brush and spot-clean with mild soap and cold water. Always air dry away from direct sunlight.",
  },
];

export default function SupportPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
    setSending(false);
    setStatus(res.ok ? data.message || "Sent!" : data.error || "Failed to send");
    if (res.ok) {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }
  };

  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-28 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
        Support
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">
        Sizing, care & studio help.
      </h1>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-xl font-semibold tracking-tight">Frequently Asked</h2>
          <div className="mt-5 divide-y divide-black/8 rounded-[28px] bg-[#f5f5f7] px-6">
            {FAQS.map((item, idx) => (
              <div key={item.q} className="py-4">
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#1d1d1f]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      openIdx === idx && "rotate-180"
                    )}
                  />
                </button>
                {openIdx === idx && (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6e6e73]">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div id="contact" className="lg:col-span-6">
          <h2 className="text-xl font-semibold tracking-tight">Contact Studio Concierge</h2>
          <form onSubmit={onSubmit} className="hairline-card mt-5 space-y-4 rounded-[28px] bg-white p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
              />
            </div>
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (e.g. Sizing question)"
              className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
            />
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-[#1d1d1f]"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-[#1d1d1f] py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send Message"}
            </button>
            {status && <p className="text-center text-xs font-medium text-[#6e6e73]">{status}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
