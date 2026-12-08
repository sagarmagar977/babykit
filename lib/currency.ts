import { CurrencyCode } from "@/types/ecommerce";

export function formatPrice(
  priceNpr: number,
  priceUsd: number,
  currency: CurrencyCode
): string {
  if (currency === "USD") {
    return `$${priceUsd.toLocaleString("en-US", {
      minimumFractionDigits: priceUsd % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `Rs. ${Math.round(priceNpr).toLocaleString("en-NP")}`;
}

export function getPriceAmount(
  priceNpr: number,
  priceUsd: number,
  currency: CurrencyCode
): number {
  return currency === "USD" ? priceUsd : priceNpr;
}

