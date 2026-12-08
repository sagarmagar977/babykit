import {
  CategoryMeta,
  DeliveryOption,
  FeaturedBundleSpotlight,
  PromoCodeRule,
  SafetyTag,
  StageMeta,
} from "@/types/ecommerce";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "pregnancy-maternity",
    name: "Pregnancy & Maternity",
    shortName: "Pregnancy",
    description: "Support pillows, prenatal wellness, and breathable maternity wear.",
    subcategories: ["Maternity Apparel", "Prenatal Wellness", "Support Gear"],
    accentBg: "#F4ECE4",
    accentText: "#7C4A2D",
  },
  {
    slug: "postpartum-mother-care",
    name: "Postpartum & Mother Care",
    shortName: "Postpartum",
    description: "Hospital-grade recovery kits, nursing essentials, and soothing balms.",
    subcategories: ["Recovery Essentials", "Nursing & Pumping", "Postpartum Skincare"],
    accentBg: "#F3E8E6",
    accentText: "#8A3F3B",
  },
  {
    slug: "baby-apparel",
    name: "Baby Apparel",
    shortName: "Baby Apparel",
    description: "GOTS-certified organic cotton rompers, swaddles, and sleep sacks (0–24m+).",
    subcategories: ["0–3m Newborn", "3–12m Bodysuits", "Swaddles & Sleep"],
    accentBg: "#EBF2EE",
    accentText: "#1E4D3E",
  },
  {
    slug: "feeding-nutrition",
    name: "Feeding & Nutrition",
    shortName: "Feeding",
    description: "Anti-colic bottles, clean-label organic baby foods, and silicone weaning sets.",
    subcategories: ["Infant Formula", "Organic Baby Food", "Bottles & Utensils"],
    accentBg: "#F5F0E3",
    accentText: "#7A5B1F",
  },
  {
    slug: "health-otc-care",
    name: "Health & OTC Care",
    shortName: "Health & OTC",
    description: "Pediatrician-vetted remedies, digital thermometers, and gentle daily hygiene.",
    subcategories: ["Baby-Safe Remedies", "Thermometers", "Daily Hygiene"],
    accentBg: "#E8F1F4",
    accentText: "#1F5466",
  },
  {
    slug: "early-learning-toys",
    name: "Early Learning & Toys",
    shortName: "Toys & Books",
    description: "Montessori sensory toys, high-contrast board books, and developmental gyms.",
    subcategories: ["Sensory Toys", "Board Books", "Developmental Gear"],
    accentBg: "#EFEBF5",
    accentText: "#4C3B6E",
  },
];

export const LIFECYCLE_STAGES: StageMeta[] = [
  {
    id: "trimester-1-3",
    label: "Trimester 1–3",
    ageRange: "Expecting",
    description: "Prenatal comfort, belly support & hospital bag prep",
  },
  {
    id: "postpartum",
    label: "Postpartum",
    ageRange: "0–12 weeks",
    description: "Fourth-trimester recovery, lactation & nursing care",
  },
  {
    id: "newborn",
    label: "Newborn",
    ageRange: "0–3 months",
    description: "Swaddles, gentle bath, anti-colic & thermometer basics",
  },
  {
    id: "infant-3-12m",
    label: "Infant",
    ageRange: "3–12 months",
    description: "First foods, teething relief, crawling & sensory play",
  },
  {
    id: "toddler",
    label: "Toddler",
    ageRange: "1–3 years",
    description: "Independent feeding, board books & active cotton wear",
  },
];

export const ALL_SAFETY_TAGS: SafetyTag[] = [
  "Organic Cotton",
  "BPA-Free",
  "Pediatrician Tested",
  "Fragrance-Free",
  "Hypoallergenic",
  "Non-Toxic",
  "Hospital Grade",
  "Dermatologist Tested",
];

export const FEATURED_SPOTLIGHTS: FeaturedBundleSpotlight[] = [
  {
    id: "spotlight-hospital-bag",
    eyebrow: "Hospital-Ready Mother & Baby Kit",
    title: "Fourth-Trimester Recovery Bundle",
    subtitle:
      "Peri-care recovery kit, cooling soothing balm, and breathable organic newborn kimono set—packed to go.",
    ctaLabel: "Explore Bundle",
    targetSlug: "fourth-trimester-postpartum-recovery-kit",
    productIds: [
      "prod-postpartum-kit",
      "prod-nipple-balm",
      "prod-organic-kimono",
    ],
    discountPercent: 10,
    silhouette: "kit",
    image: "/images/products/prod-postpartum-kit.jpg",
    accent: "#111111",
  },
  {
    id: "spotlight-newborn-health",
    eyebrow: "Pediatrician-Vetted Daily Care",
    title: "Newborn Feeding & Wellness Starter",
    subtitle:
      "Anti-colic glass bottle set, 1-second infrared thermometer, and gentle saline mist for calm first months.",
    ctaLabel: "Shop Essentials",
    targetSlug: "non-contact-infrared-baby-thermometer",
    productIds: [
      "prod-infrared-thermometer",
      "prod-anticolic-bottle-set",
      "prod-saline-nasal-mist",
    ],
    discountPercent: 8,
    silhouette: "thermometer",
    image: "/images/products/prod-infrared-thermometer.jpg",
    accent: "#111111",
  },
];

export const PROMO_CODES: PromoCodeRule[] = [
  {
    code: "WELCOME10",
    description: "10% off your first Babykit order",
    discountPercent: 10,
    minSubtotalNpr: 1500,
  },
  {
    code: "BUNDLE5",
    description: "5% off any order with mother & baby essentials",
    discountPercent: 5,
    minSubtotalNpr: 0,
  },
  {
    code: "NEWMOM15",
    description: "15% off orders above Rs. 6,000 ($45)",
    discountPercent: 15,
    minSubtotalNpr: 6000,
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "standard",
    label: "Standard Home Delivery",
    eta: "1–3 business days",
    priceNpr: 0,
    priceUsd: 0,
    note: "Free across Kathmandu Valley & major cities",
  },
  {
    id: "express",
    label: "Same-Day Priority Courier",
    eta: "Within 4–6 hours",
    priceNpr: 250,
    priceUsd: 2,
    note: "Ideal for urgent OTC remedies, formula & nursing care",
  },
  {
    id: "hospital",
    label: "Maternity Ward / Hospital Drop",
    eta: "Scheduled 2-hour window",
    priceNpr: 350,
    priceUsd: 3,
    note: "Direct reception hand-off with gift-safe hygiene seal",
  },
];

