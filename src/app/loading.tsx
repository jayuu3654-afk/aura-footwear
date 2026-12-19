export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fbfbfd]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-black/10 border-t-[#1d1d1f]" />
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#86868b]">
        Loading Studio
      </p>
    </div>
  );
}
