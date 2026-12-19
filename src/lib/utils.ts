import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type CurrencyCode = "INR" | "USD" | "EUR";

const CURRENCY_RATES: Record<CurrencyCode, { rate: number; locale: string }> = {
  INR: { rate: 1, locale: "en-IN" },
  USD: { rate: 1 / 84, locale: "en-US" },
  EUR: { rate: 1 / 91, locale: "de-DE" },
};

export function formatINR(amount: number, currency: CurrencyCode = "INR") {
  const cfg = CURRENCY_RATES[currency] || CURRENCY_RATES.INR;
  const converted = amount * cfg.rate;
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(converted);
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
