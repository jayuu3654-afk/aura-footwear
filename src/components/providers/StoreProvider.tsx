"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CartItemView } from "@/lib/cart-server";
import type { CurrencyCode } from "@/lib/utils";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string | null;
}

interface CartState {
  items: CartItemView[];
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  freeShippingRemaining: number;
  promo: {
    id: string;
    code: string;
    discountType: string;
    discountValue: number;
    minOrder: number;
  } | null;
}

interface StoreContextValue {
  cart: CartState;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  refreshCart: (promo?: string | null) => Promise<void>;
  refreshUser: () => Promise<void>;
  addToCart: (variantSizeId: string, quantity?: number) => Promise<boolean>;
  updateCartQty: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  toast: string | null;
  showToast: (msg: string) => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const emptyCart: CartState = {
  items: [],
  itemCount: 0,
  subtotal: 0,
  discount: 0,
  shipping: 0,
  tax: 0,
  total: 0,
  freeShippingRemaining: 10000,
  promo: null,
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>(emptyCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("aura-dark", next === "dark");
      return next;
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2800);
  }, []);

  const refreshCart = useCallback(async (promo?: string | null) => {
    try {
      const qs = promo ? `?promo=${encodeURIComponent(promo)}` : "";
      const res = await fetch(`/api/cart${qs}`, { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(data);
      }
    } catch {
      // silent
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { user: AuthUser | null };
        setUser(data.user);
      }
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    refreshCart();
    refreshUser();
  }, [refreshCart, refreshUser]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addToCart = useCallback(
    async (variantSizeId: string, quantity = 1) => {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantSizeId, quantity }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(err.error || "Could not add item");
        return false;
      }
      const data = (await res.json()) as CartState;
      setCart(data);
      setCartOpen(true);
      showToast("Added to your bag");
      return true;
    },
    [showToast]
  );

  const updateCartQty = useCallback(async (itemId: string, quantity: number) => {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity }),
    });
    if (res.ok) {
      const data = (await res.json()) as CartState;
      setCart(data);
    }
  }, []);

  const removeFromCart = useCallback(
    async (itemId: string) => {
      const res = await fetch(`/api/cart?itemId=${encodeURIComponent(itemId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(data);
        showToast("Removed from bag");
      }
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        user,
        setUser,
        refreshCart,
        refreshUser,
        addToCart,
        updateCartQty,
        removeFromCart,
        toast,
        showToast,
        currency,
        setCurrency,
        theme,
        toggleTheme,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-medium text-white shadow-xl backdrop-blur-md">
          {toast}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
