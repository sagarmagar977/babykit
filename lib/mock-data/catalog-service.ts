import { PRODUCTS } from "@/lib/mock-data/products";
import { PROMO_CODES } from "@/lib/mock-data/taxonomy";
import {
  CategorySlug,
  LifecycleStage,
  Product,
  PromoCodeRule,
  SafetyTag,
} from "@/types/ecommerce";

export interface CatalogFilterParams {
  query?: string;
  categories?: CategorySlug[];
  stages?: LifecycleStage[];
  brands?: string[];
  safetyTags?: SafetyTag[];
  minPrice?: number;
  maxPrice?: number;
  currency?: "NPR" | "USD";
  sort?: "featured" | "newest" | "price-asc" | "price-desc" | "rating";
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getAllBrands(): string[] {
  return Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
}

export function getMinProductPrice(
  product: Product,
  currency: "NPR" | "USD"
): number {
  return Math.min(
    ...product.variants.map((v) =>
      currency === "USD" ? v.priceUsd : v.priceNpr
    )
  );
}

export function filterProducts(params: CatalogFilterParams): Product[] {
  const {
    query = "",
    categories = [],
    stages = [],
    brands = [],
    safetyTags = [],
    minPrice,
    maxPrice,
    currency = "NPR",
    sort = "featured",
  } = params;

  const q = query.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    if (q) {
      const haystack = [
        product.name,
        product.brand,
        product.subcategory,
        product.shortDescription,
        ...product.safetyTags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (categories.length > 0 && !categories.includes(product.category)) {
      return false;
    }

    if (
      stages.length > 0 &&
      !stages.some((st) => product.stages.includes(st))
    ) {
      return false;
    }

    if (brands.length > 0 && !brands.includes(product.brand)) {
      return false;
    }

    if (
      safetyTags.length > 0 &&
      !safetyTags.every((tag) => product.safetyTags.includes(tag))
    ) {
      return false;
    }

    const basePrice = getMinProductPrice(product, currency);
    if (minPrice !== undefined && basePrice < minPrice) return false;
    if (maxPrice !== undefined && basePrice > maxPrice) return false;

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return getMinProductPrice(a, currency) - getMinProductPrice(b, currency);
      case "price-desc":
        return getMinProductPrice(b, currency) - getMinProductPrice(a, currency);
      case "rating":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "featured":
      default:
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.reviewCount - a.reviewCount;
    }
  });
}

export function getBundleProducts(product: Product): Product[] {
  return product.bundleProductIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function validatePromoCode(
  code: string,
  subtotalNpr: number
): { valid: boolean; rule?: PromoCodeRule; error?: string } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, error: "Enter a promo code." };
  }
  const match = PROMO_CODES.find((p) => p.code === normalized);
  if (!match) {
    return {
      valid: false,
      error: "Invalid code. Try WELCOME10, BUNDLE5, or NEWMOM15.",
    };
  }
  if (subtotalNpr < match.minSubtotalNpr) {
    return {
      valid: false,
      error: `Requires minimum subtotal of Rs. ${match.minSubtotalNpr.toLocaleString("en-NP")}.`,
    };
  }
  return { valid: true, rule: match };
}

