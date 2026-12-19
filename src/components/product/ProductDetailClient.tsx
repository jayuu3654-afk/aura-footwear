"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Heart,
  Play,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR, cn } from "@/lib/utils";
import { ProductCard, type ProductCardData } from "./ProductCard";

interface PdpProps {
  product: {
    id: string;
    name: string;
    slug: string;
    subtitle: string;
    description: string;
    basePrice: number;
    compareAtPrice: number | null;
    material: string;
    weightGrams: number;
    dropMm: number;
    badge: string | null;
    collection: { name: string; slug: string };
    specs: { label: string; value: string }[];
    variants: {
      id: string;
      colorName: string;
      colorHex: string;
      images: string[];
      videoUrl: string | null;
      sizes: { id: string; sizeLabel: string; stockQty: number; sku: string }[];
    }[];
    reviews: {
      id: string;
      rating: number;
      title: string;
      comment: string;
      verifiedPurchase: boolean;
      createdAt: string;
      userName: string;
    }[];
  };
  related: ProductCardData[];
  initialWishlisted: boolean;
}

const SIZE_CHART = [
  { uk: "UK 6", us: "7", eu: "40", cm: "25.0" },
  { uk: "UK 7", us: "8", eu: "41", cm: "26.0" },
  { uk: "UK 8", us: "9", eu: "42.5", cm: "27.0" },
  { uk: "UK 9", us: "10", eu: "44", cm: "28.0" },
  { uk: "UK 10", us: "11", eu: "45", cm: "29.0" },
  { uk: "UK 11", us: "12", eu: "46", cm: "29.5" },
  { uk: "UK 12", us: "13", eu: "47.5", cm: "30.5" },
];

export function ProductDetailClient({ product, related, initialWishlisted }: PdpProps) {
  const { addToCart, showToast, user } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [mediaIdx, setMediaIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(initialWishlisted);

  // Review state
  const [reviews, setReviews] = useState(product.reviews);
  const [rating, setRating] = useState(5);
  const [rTitle, setRTitle] = useState("");
  const [rComment, setRComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const activeVariant = product.variants[variantIdx] || product.variants[0];
  const selectedSize =
    activeVariant.sizes.find((s) => s.id === selectedSizeId) || null;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)
      : "5.0";

  const handleVariantChange = (idx: number) => {
    setVariantIdx(idx);
    setMediaIdx(0);
    setShowVideo(false);
    setSelectedSizeId(null);
  };

  const handleAdd = async () => {
    if (!selectedSize) {
      showToast("Please select a size first");
      return;
    }
    setAdding(true);
    await addToCart(selectedSize.id, 1);
    setAdding(false);
  };

  const toggleWishlist = async () => {
    if (!user) {
      showToast("Sign in to save favorites");
      return;
    }
    const res = await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id }),
    });
    if (res.ok) {
      const data = (await res.json()) as { saved: boolean };
      setWishlisted(data.saved);
      showToast(data.saved ? "Saved to wishlist" : "Removed from wishlist");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast("Sign in to post a review");
      return;
    }
    setSubmittingReview(true);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        rating,
        title: rTitle,
        comment: rComment,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      review?: {
        id: string;
        rating: number;
        title: string;
        comment: string;
        verifiedPurchase: boolean;
        createdAt: string;
        user: { name: string };
      };
    };
    setSubmittingReview(false);
    if (!res.ok) {
      showToast(data.error || "Could not submit review");
      return;
    }
    if (data.review) {
      setReviews([
        {
          id: data.review.id,
          rating: data.review.rating,
          title: data.review.title,
          comment: data.review.comment,
          verifiedPurchase: data.review.verifiedPurchase,
          createdAt: data.review.createdAt,
          userName: data.review.user.name,
        },
        ...reviews,
      ]);
    }
    setRTitle("");
    setRComment("");
    showToast("Thank you for your review!");
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-24 md:px-8">
      <div className="mb-6 flex items-center gap-2 text-xs text-[#6e6e73]">
        <Link href="/shop" className="hover:text-[#1d1d1f]">Shop</Link>
        <span>/</span>
        <Link
          href={`/collections/${product.collection.slug}`}
          className="hover:text-[#1d1d1f]"
        >
          {product.collection.name}
        </Link>
        <span>/</span>
        <span className="text-[#1d1d1f]">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* GALLERY */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[32px] bg-[#111113]">
            {showVideo && activeVariant.videoUrl ? (
              <video
                src={activeVariant.videoUrl}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={activeVariant.images[mediaIdx] || activeVariant.images[0]}
                alt={`${product.name} - ${activeVariant.colorName}`}
                className="h-full w-full object-cover"
              />
            )}
            {product.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-black/75 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {activeVariant.images.map((img, i) => (
              <button
                key={img + i}
                onClick={() => {
                  setShowVideo(false);
                  setMediaIdx(i);
                }}
                className={cn(
                  "h-20 w-28 shrink-0 overflow-hidden rounded-2xl border-2 transition",
                  !showVideo && mediaIdx === i
                    ? "border-[#1d1d1f]"
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <img src={img} alt="Thumbnail" className="h-full w-full object-cover" />
              </button>
            ))}
            {activeVariant.videoUrl && (
              <button
                onClick={() => setShowVideo(true)}
                className={cn(
                  "flex h-20 w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border-2 bg-[#1d1d1f] text-xs font-medium text-white transition",
                  showVideo ? "border-[#c8a97e]" : "border-transparent opacity-85 hover:opacity-100"
                )}
              >
                <Play className="h-5 w-5" />
                360° Film
              </button>
            )}
          </div>
        </div>

        {/* BUY BOX */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6e6e73]">
            <div className="flex items-center gap-0.5 text-[#c8a97e]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="tabular-nums text-[#1d1d1f]">{avgRating}</span>
            <span>({reviews.length} reviews)</span>
          </div>

          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#1d1d1f]">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-[#6e6e73]">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="text-3xl font-semibold">{formatINR(product.basePrice)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-[#86868b] line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
            <span className="text-xs text-[#6e6e73]">Incl. of all taxes</span>
          </div>

          {/* COLORWAY */}
          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
              Finish — <span className="text-[#1d1d1f]">{activeVariant.colorName}</span>
            </p>
            <div className="mt-3 flex items-center gap-3">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  onClick={() => handleVariantChange(idx)}
                  aria-label={v.colorName}
                  className={cn(
                    "h-9 w-9 rounded-full border transition",
                    idx === variantIdx
                      ? "ring-2 ring-[#1d1d1f] ring-offset-2"
                      : "border-black/20 hover:scale-105"
                  )}
                  style={{ backgroundColor: v.colorHex }}
                />
              ))}
            </div>
          </div>

          {/* SIZE SELECTOR */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                Select Size (UK / IND)
              </p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" /> Size Guide
              </button>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {activeVariant.sizes.map((s) => {
                const disabled = s.stockQty <= 0;
                const active = selectedSizeId === s.id;
                return (
                  <button
                    key={s.id}
                    disabled={disabled}
                    onClick={() => setSelectedSizeId(s.id)}
                    className={cn(
                      "rounded-2xl border py-3 text-sm font-medium transition tabular-nums",
                      active
                        ? "border-[#1d1d1f] bg-[#1d1d1f] text-white"
                        : disabled
                        ? "cursor-not-allowed border-black/5 bg-[#f5f5f7] text-black/25 line-through"
                        : "border-black/10 bg-white hover:border-[#1d1d1f]"
                    )}
                  >
                    {s.sizeLabel}
                  </button>
                );
              })}
            </div>
            {selectedSize && (
              <p className="mt-2.5 text-xs font-medium text-[#6e6e73]">
                {selectedSize.stockQty <= 5
                  ? `Only ${selectedSize.stockQty} pairs left in ${selectedSize.sizeLabel}`
                  : `In stock — SKU ${selectedSize.sku}`}
              </p>
            )}
          </div>

          {/* CTA */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAdd}
              disabled={adding}
              className="flex-1 rounded-full bg-[#1d1d1f] py-4 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {adding
                ? "Adding to Bag…"
                : selectedSize
                ? `Add to Bag · ${formatINR(product.basePrice)}`
                : "Select a Size"}
            </button>
            <button
              onClick={toggleWishlist}
              aria-label="Wishlist"
              className={cn(
                "flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border transition",
                wishlisted
                  ? "border-red-500 bg-red-50 text-red-500"
                  : "border-black/15 bg-white hover:border-[#1d1d1f]"
              )}
            >
              <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3 rounded-2xl bg-[#f5f5f7] p-4 text-center text-[11px] font-medium text-[#4a4a4f]">
            <div className="flex flex-col items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#1d1d1f]" />
              <span>Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <RotateCcw className="h-4 w-4 text-[#1d1d1f]" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#1d1d1f]" />
              <span>2-Yr Warranty</span>
            </div>
          </div>

          <p className="mt-7 text-sm leading-relaxed text-[#4a4a4f]">{product.description}</p>

          {/* SPECS */}
          <div className="mt-8 border-t border-black/8 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
              Technical Specifications
            </h2>
            <dl className="mt-4 divide-y divide-black/6 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between py-3">
                  <dt className="text-[#6e6e73]">{spec.label}</dt>
                  <dd className="font-medium text-[#1d1d1f]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* REVIEWS */}
      <section className="mt-24 border-t border-black/8 pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
              Reviews
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Verified impressions.
            </h2>
            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 space-y-4 rounded-[28px] bg-[#f5f5f7] p-6"
            >
              <p className="text-sm font-semibold">Write a review</p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="p-0.5"
                  >
                    <Star
                      className={cn(
                        "h-5 w-5",
                        n <= rating ? "fill-[#c8a97e] text-[#c8a97e]" : "text-black/20"
                      )}
                    />
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                value={rTitle}
                onChange={(e) => setRTitle(e.target.value)}
                placeholder="Headline (e.g. Incredible bounce)"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none"
              />
              <textarea
                required
                rows={3}
                value={rComment}
                onChange={(e) => setRComment(e.target.value)}
                placeholder="Share how they fit and feel..."
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none"
              />
              <button
                type="submit"
                disabled={submittingReview}
                className="rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
              >
                {submittingReview ? "Posting…" : "Submit Review"}
              </button>
            </form>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {reviews.length === 0 ? (
              <p className="rounded-[24px] bg-[#f5f5f7] p-8 text-sm text-[#6e6e73]">
                Be the first to review {product.name}.
              </p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="hairline-card rounded-[24px] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#c8a97e]">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#86868b]">
                      {new Date(r.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a4f]">{r.comment}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#6e6e73]">
                    <span className="font-medium text-[#1d1d1f]">{r.userName}</span>
                    {r.verifiedPurchase && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        <Check className="h-3 w-3" /> Verified Buyer
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight">You may also like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* SIZE GUIDE MODAL */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Size Conversion Guide</h3>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="rounded-full p-1.5 hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-[#6e6e73]">
              True to size. If between sizes, choose half a size up for extra forefoot room.
            </p>
            <table className="mt-5 w-full text-left text-sm tabular-nums">
              <thead className="border-b border-black/10 text-xs uppercase text-[#6e6e73]">
                <tr>
                  <th className="py-2">UK / IND</th>
                  <th className="py-2">US</th>
                  <th className="py-2">EU</th>
                  <th className="py-2">Foot Length (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {SIZE_CHART.map((row) => (
                  <tr key={row.uk}>
                    <td className="py-2.5 font-semibold">{row.uk}</td>
                    <td className="py-2.5">{row.us}</td>
                    <td className="py-2.5">{row.eu}</td>
                    <td className="py-2.5">{row.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
