import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#1d1d1f]">
        Page not found.
      </h1>
      <p className="mt-2 text-sm text-[#6e6e73]">
        The silhouette or page you&apos;re looking for has moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-medium text-white hover:opacity-90"
      >
        Return Home
      </Link>
    </div>
  );
}
