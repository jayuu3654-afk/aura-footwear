"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateCartQty, removeFromCart } = useStore();
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#fbfbfd] text-[#1d1d1f] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/8 px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.7} />
                <h2 className="text-base font-semibold tracking-tight">
                  Your Bag ({cart.itemCount})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="rounded-full p-1.5 hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.items.length > 0 && (
              <div className="border-b border-black/6 bg-[#f5f5f7] px-6 py-3">
                <p className="text-xs font-medium text-[#4a4a4f]">
                  {cart.freeShippingRemaining === 0
                    ? "You've unlocked complimentary express shipping."
                    : `Add ${formatINR(cart.freeShippingRemaining)} more for complimentary express shipping.`}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[#1d1d1f] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-black/20" strokeWidth={1.3} />
                  <p className="text-base font-medium">Your bag is empty.</p>
                  <p className="mt-1 text-sm text-[#6e6e73]">
                    Explore our flagship silhouettes engineered for motion.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Shop All Shoes
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-black/6">
                  {cart.items.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <Link
                        href={`/products/${item.productSlug}`}
                        onClick={() => setCartOpen(false)}
                        className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#f5f5f7]"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.productSlug}`}
                              onClick={() => setCartOpen(false)}
                              className="text-sm font-semibold tracking-tight hover:underline"
                            >
                              {item.productName}
                            </Link>
                            <span className="text-sm font-semibold tabular-nums">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#6e6e73]">
                            {item.colorName} · {item.sizeLabel}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
                            <button
                              onClick={() => updateCartQty(item.id, item.quantity - 1)}
                              className="p-1.5 hover:opacity-60"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQty(item.id, item.quantity + 1)}
                              className="p-1.5 hover:opacity-60"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 text-[#6e6e73] transition hover:text-red-600"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.items.length > 0 && (
              <div className="border-t border-black/8 bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6e6e73]">Subtotal</span>
                  <span className="font-semibold tabular-nums">{formatINR(cart.subtotal)}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-sm">
                  <span className="text-[#6e6e73]">Shipping</span>
                  <span className="font-medium">
                    {cart.shipping === 0 ? "Free" : formatINR(cart.shipping)}
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="flex w-full items-center justify-center rounded-full bg-[#1d1d1f] py-3 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Checkout · {formatINR(cart.total)}
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="flex w-full items-center justify-center rounded-full bg-[#f5f5f7] py-2.5 text-sm font-medium text-[#1d1d1f] transition hover:bg-black/10"
                  >
                    View Full Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
