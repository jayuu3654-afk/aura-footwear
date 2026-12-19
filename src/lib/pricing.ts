export const FREE_SHIPPING_THRESHOLD = 10000; // INR
export const STANDARD_SHIPPING_FEE = 499;

export interface PricingPromo {
  discountType: string;
  discountValue: number;
  minOrder: number;
  active: boolean;
}

export function calculateTotals(subtotal: number, promo?: PricingPromo | null) {
  let discount = 0;
  if (promo && promo.active && subtotal >= promo.minOrder) {
    if (promo.discountType === "PERCENT") {
      discount = Math.round((subtotal * promo.discountValue) / 100);
    } else {
      discount = Math.min(promo.discountValue, subtotal);
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const tax = 0; // Prices inclusive of GST
  const total = afterDiscount + shipping + tax;

  return {
    subtotal,
    discount,
    shipping,
    tax,
    total,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
  };
}

export function generateOrderNumber() {
  const num = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  const suffix = Date.now().toString(36).slice(-3).toUpperCase();
  return `AURA-${year}-${num}${suffix}`;
}
