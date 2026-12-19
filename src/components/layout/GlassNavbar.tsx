"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, User, Menu, X, Sun, Moon } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { cn, type CurrencyCode } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/studio", label: "Studio" },
  { href: "/compare", label: "Compare" },
  { href: "/size-finder", label: "Size Finder" },
  { href: "/journal", label: "Journal" },
  { href: "/story", label: "Craft" },
  { href: "/lookbook", label: "Lookbook" },
];

export function GlassNavbar() {
  const pathname = usePathname();
  const { cart, user, setCartOpen, setSearchOpen, currency, setCurrency, theme, toggleTheme } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute = (pathname === "/" && !scrolled) || theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const cycleCurrency = () => {
    const order: CurrencyCode[] = ["INR", "USD", "EUR"];
    const next = order[(order.indexOf(currency) + 1) % order.length];
    setCurrency(next);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-8 z-50 h-14 transition-colors duration-300",
          isDarkHeroRoute ? "glass-nav-dark text-[#f5f5f7]" : "glass-nav-light text-[#1d1d1f]"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className="text-base font-semibold tracking-[0.22em] transition-opacity hover:opacity-75"
          >
            AURA
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-[13px] font-medium tracking-tight transition-opacity hover:opacity-100",
                    active ? "opacity-100" : "opacity-70"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="rounded-full bg-[#c8a97e]/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#c8a97e]"
              >
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2.5 md:gap-3">
            <button
              onClick={cycleCurrency}
              title="Switch currency"
              className="rounded-full border border-current/15 px-2.5 py-1 text-[11px] font-semibold tracking-wider opacity-85 transition hover:opacity-100"
            >
              {currency}
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle dark/light mode"
              className="rounded-full p-1.5 opacity-80 transition hover:opacity-100"
            >
              {theme === "dark" ? (
                <Sun className="h-[17px] w-[17px]" strokeWidth={1.7} />
              ) : (
                <Moon className="h-[17px] w-[17px]" strokeWidth={1.7} />
              )}
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search (Cmd+K)"
              className="rounded-full p-1.5 opacity-80 transition hover:opacity-100"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </button>

            <Link
              href={user ? "/account" : "/login"}
              aria-label="Account"
              className="rounded-full p-1.5 opacity-80 transition hover:opacity-100"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative rounded-full p-1.5 opacity-80 transition hover:opacity-100"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.7} />
              {cart.itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0071e3] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {cart.itemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="rounded-full p-1.5 opacity-80 transition hover:opacity-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#fbfbfd] pt-28 px-6 lg:hidden">
          <nav className="flex flex-col gap-4 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-black/5 pb-3 transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/cart" className="border-b border-black/5 pb-3">
              Bag ({cart.itemCount})
            </Link>
            <Link href={user ? "/account" : "/login"} className="border-b border-black/5 pb-3">
              {user ? `Account (${user.name.split(" ")[0]})` : "Sign In"}
            </Link>
            {user?.role === "ADMIN" && (
              <Link href="/admin" className="text-[#0071e3]">
                Admin Dashboard
              </Link>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
