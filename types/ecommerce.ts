export type CurrencyCode = "NPR" | "USD";

export type CategorySlug =
  | "pregnancy-maternity"
  | "postpartum-mother-care"
  | "baby-apparel"
  | "feeding-nutrition"
  | "health-otc-care"
  | "early-learning-toys";

export type LifecycleStage =
  | "trimester-1-3"
  | "postpartum"
  | "newborn"
  | "infant-3-12m"
  | "toddler";

export type SafetyTag =
  | "Organic Cotton"
  | "BPA-Free"
  | "Pediatrician Tested"
  | "Fragrance-Free"
  | "Hypoallergenic"
  | "Non-Toxic"
  | "Hospital Grade"
  | "Dermatologist Tested";

export type ProductSilhouette =
  | "pillow"
  | "apparel"
  | "balm"
  | "kit"
  | "pump"
  | "onesie"
  | "blanket"
  | "formula"
  | "bottle"
  | "utensils"
  | "thermometer"
  | "remedy"
  | "hygiene"
  | "book"
  | "toy";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  subcategories: string[];
  accentBg: string;
  accentText: string;
}

export interface StageMeta {
  id: LifecycleStage;
  label: string;
  ageRange: string;
  description: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  sublabel?: string;
  priceNpr: number;
  priceUsd: number;
  stockStatus: "in-stock" | "low-stock" | "pre-order";
  swatchHex?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductVisual {
  silhouette: ProductSilhouette;
  bgFrom: string;
  bgTo: string;
  accent: string;
  labelTag: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  subcategory: string;
  stages: LifecycleStage[];
  badge?: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  inTheBox: string[];
  safetyTags: SafetyTag[];
  isOtcHealth?: boolean;
  otcDisclaimer?: string;
  ingredientsOrMaterials: string[];
  usageAndDosage: string[];
  specs: ProductSpec[];
  faqs: ProductFaq[];
  variants: ProductVariant[];
  visual: ProductVisual;
  image: string;
  bundleProductIds: string[];
  featured?: boolean;
  createdAt: string;
}

export interface FeaturedBundleSpotlight {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetSlug: string;
  productIds: string[];
  discountPercent: number;
  silhouette: ProductSilhouette;
  image: string;
  accent: string;
}

export interface CartItem {
  key: string; // `${productId}__${variantId}`
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PromoCodeRule {
  code: string;
  description: string;
  discountPercent: number;
  minSubtotalNpr: number;
}

export interface CheckoutShipping {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  landmark: string;
  address: string;
  specialInstructions: string;
  giftWrap: boolean;
}

export interface DeliveryOption {
  id: "standard" | "express" | "hospital";
  label: string;
  eta: string;
  priceNpr: number;
  priceUsd: number;
  note: string;
}

export interface SimulatedOrder {
  orderId: string;
  createdAt: string;
  currency: CurrencyCode;
  items: Array<{
    productId: string;
    productName: string;
    variantLabel: string;
    quantity: number;
    unitPriceNpr: number;
    unitPriceUsd: number;
  }>;
  subtotalNpr: number;
  subtotalUsd: number;
  discountNpr: number;
  discountUsd: number;
  deliveryNpr: number;
  deliveryUsd: number;
  totalNpr: number;
  totalUsd: number;
  promoCode?: string;
  shipping: CheckoutShipping;
  deliveryOption: DeliveryOption;
}

