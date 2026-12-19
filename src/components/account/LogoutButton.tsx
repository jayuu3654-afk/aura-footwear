"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function LogoutButton() {
  const router = useRouter();
  const { setUser, refreshCart, showToast } = useStore();

  const onLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    await refreshCart();
    showToast("Signed out");
    router.push("/");
  };

  return (
    <button
      onClick={onLogout}
      className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold hover:bg-[#f5f5f7]"
    >
      <LogOut className="h-3.5 w-3.5" /> Sign Out
    </button>
  );
}
