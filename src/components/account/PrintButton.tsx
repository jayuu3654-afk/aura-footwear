"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-85"
    >
      <Printer className="h-4 w-4" /> Download / Print PDF Invoice
    </button>
  );
}
