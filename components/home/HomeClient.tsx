"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Truck,
} from "lucide-react";
import {
  CATEGORIES,
  FEATURED_SPOTLIGHTS,
  LIFECYCLE_STAGES,
} from "@/lib/mock-data/taxonomy";
import { getAllProducts, getProductById } from "@/lib/mock-data/catalog-service";
import { LifecycleStage } from "@/types/ecommerce";
import { useStore } from "@/components/providers/StoreProvider";
import { HomeProductCard } from "@/components/catalog/HomeProductCard";

export function HomeClient() {
  const { addBundle } = useStore();
  const [selectedStage, setSelectedStage] = useState<LifecycleStage | "all">(
    "all"
  );

  const allProducts = useMemo(() => getAllProducts(), []);

  const visibleProducts = useMemo(() => {
    if (selectedStage === "all") return allProducts.slice(0, 8);
    return allProducts
      .filter((p) => p.stages.includes(selectedStage))
      .slice(0, 8);
  }, [allProducts, selectedStage]);

  const handleAddSpotlightBundle = (productIds: string[]) => {
    const bundleEntries = productIds
      .map((id) => {
        const product = getProductById(id);
        if (!product || !product.variants[0]) return null;
        return { productId: product.id, variantId: product.variants[0].id };
      })
      .filter(
        (entry): entry is { productId: string; variantId: string } =>
          Boolean(entry)
      );
    if (bundleEntries.length > 0) {
      addBundle(bundleEntries);
    }
  };

  return (
    <div className="pb-6">
      {/* 1. HERO BANNER — Soft Powder Blue-Mist + Warm Baby Pink Palette */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#EEF4F6] text-[#1E293B]">
          {/* Subtle Decorative Corner Blobs matching reference */}
          <div
            className="pointer-events-none absolute -top-16 -right-12 h-64 w-64 rounded-full bg-[#FCE2E8]/85"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#E1ECEF]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-14">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-3.5 py-1 text-xs font-semibold text-[#1E293B]">
                <span className="h-2 w-2 rounded-full bg-[#EC8AA2]" />
                Premium Mother &amp; Baby Care
              </span>

              <h1 className="mt-5 text-4xl leading-[1.08] font-black tracking-tight text-[#1E293B] sm:text-5xl">
                Made for every
                <br />
                <span className="text-[#EB97AC]">Milestone</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#475569] sm:text-base">
                Maternity support, postpartum recovery kits, organic newborn
                apparel, feeding nutrition, and safe OTC care. Gentle enough for
                day one, solid enough to trust every day.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F28FA8] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#E57A96]"
                >
                  Shop
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#bundles"
                  className="inline-flex items-center gap-2 rounded-md border border-[#94A3B8] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1E293B] transition-colors hover:border-[#1E293B] hover:bg-white/60"
                >
                  View Featured
                </a>
              </div>

              {/* 3-Item Trust Strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#475569]" />
                  Free delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#475569]" />
                  Delivered in 1 to 3 days
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#475569]" />
                  Pediatrician-vetted safety
                </span>
              </div>
            </div>

            {/* Right Framed Photo Card — Drop your own hero image at public/images/products/hero-mother-baby.jpg */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/3.8] max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
                <img
                  src="/images/products/hero-mother-baby.jpg"
                  alt="Mother and baby care essentials"
                  className="h-full w-full object-cover"
                />

                {/* Top-right floating pill */}
                <div className="absolute top-4 right-4 rounded-xl border border-white/15 bg-[#1C1C1C]/90 px-3.5 py-2 text-left text-white shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Trophy className="h-3.5 w-3.5 text-[#F4A7C1]" />
                    Our best seller
                  </div>
                  <p className="text-[11px] text-neutral-300">
                    Postpartum Recovery Kit
                  </p>
                </div>

                {/* Bottom-left floating pill */}
                <div className="absolute bottom-4 left-4 rounded-xl border border-white/15 bg-[#1C1C1C]/90 px-3.5 py-2 text-left text-white shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Star className="h-3.5 w-3.5 fill-[#F4A7C1] text-[#F4A7C1]" />
                    4.9 on Google
                  </div>
                  <p className="text-[11px] text-neutral-300">
                    1,400+ parent reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXACT ZOOKTI 2-COL FEATURED SPOTLIGHT ("Mother & Baby Essentials") */}
      <section
        id="bundles"
        className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center">
          <span className="inline-block rounded-full bg-gray-100 px-3.5 py-1 text-xs font-semibold text-gray-600">
            Featured Products
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black">
            Mother &amp; Baby Essentials
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            The two kits most new families start with
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_SPOTLIGHTS.map((spotlight) => (
            <div
              key={spotlight.id}
              className="studio-gradient flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-gray-200 px-6 pt-8 pb-6 text-center shadow-xs"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 shadow-xs">
                  <Sparkles className="h-3 w-3 text-[#E67E9F]" />
                  {spotlight.eyebrow}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
                  {spotlight.title}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                  {spotlight.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <Link
                    href={`/products/${spotlight.targetSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
                  >
                    Shop Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddSpotlightBundle(spotlight.productIds)
                    }
                    className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black"
                  >
                    Add 3-Item Kit (-{spotlight.discountPercent}%)
                  </button>
                </div>
              </div>

              <div className="mt-6 h-56 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-sm">
                <img
                  src={spotlight.image}
                  alt={spotlight.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY STAGE SELECTOR — Clean Zookti Monochrome Cards */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              Shop by Stage
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-black">
              Filter by lifecycle milestone
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-bold text-black underline underline-offset-4 hover:text-gray-600"
          >
            Browse all 24 products →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <button
            type="button"
            onClick={() => setSelectedStage("all")}
            className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
              selectedStage === "all"
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-white text-black hover:border-black"
            }`}
          >
            <span className="text-[11px] font-medium opacity-70">
              All Stages
            </span>
            <span className="mt-0.5 text-sm font-bold">Everything</span>
          </button>

          {LIFECYCLE_STAGES.map((stage) => {
            const active = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(stage.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-gray-200 bg-white text-black hover:border-black"
                }`}
              >
                <span className="text-[11px] font-medium opacity-70">
                  {stage.ageRange}
                </span>
                <span className="mt-0.5 text-sm font-bold">{stage.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. EXACT ZOOKTI 4-COL MULTI-VARIANT PRODUCT GRID */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <HomeProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href={
              selectedStage === "all"
                ? "/shop"
                : `/shop?stage=${selectedStage}`
            }
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-2.5 text-xs font-bold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            View All Products in Shop
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 5. 6-CATEGORY QUICK AISLES */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-[#FAFAFA] p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-black">
                Shop by Care Category
              </h2>
              <p className="text-sm text-gray-500">
                Six dedicated aisles across pregnancy, postpartum, and baby care.
              </p>
            </div>
            <Link
              href="/shop"
              className="text-xs font-bold text-black underline underline-offset-4"
            >
              Open Full Filters
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-black"
              >
                <div>
                  <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
                    {cat.subcategories.length} Subcategories
                  </span>
                  <h3 className="mt-2 text-base font-bold text-black">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-3 text-xs font-bold text-black group-hover:underline">
                  Shop {cat.shortName} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
