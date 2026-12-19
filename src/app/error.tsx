"use client";

import Link from "next/link";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
        Something went wrong
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f]">
        We hit a snag loading this view.
      </h1>
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full bg-[#f5f5f7] px-6 py-2.5 text-sm font-medium text-[#1d1d1f] hover:bg-black/10"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
