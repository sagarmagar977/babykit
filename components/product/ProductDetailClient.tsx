"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Package,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { Product } from "@/types/ecommerce";
import { CATEGORIES } from "@/lib/mock-data/taxonomy";
import { useStore } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/currency";
import { PlpProductCard } from "@/components/catalog/PlpProductCard";

interface ProductDetailClientProps {
  product: Product;
  bundleProducts: Product[];
  relatedProducts: Product[];
}

type DetailTab = "overview" | "ingredients" | "usage" | "specs" | "faq";

export function ProductDetailClient({
  product,
  bundleProducts,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { currency, addItem, addBundle } = useStore();

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>(
    bundleProducts.map((bp) => bp.id)
  );

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const categoryMeta = CATEGORIES.find((c) => c.slug === product.category);

  const toggleBundleProduct = (id: string) => {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bundleSummary = useMemo(() => {
    const extras = bundleProducts.filter((bp) =>
      selectedBundleIds.includes(bp.id)
    );
    const rawNpr =
      selectedVariant.priceNpr +
      extras.reduce((sum, bp) => sum + (bp.variants[0]?.priceNpr ?? 0), 0);
    const rawUsd =
      selectedVariant.priceUsd +
      extras.reduce((sum, bp) => sum + (bp.variants[0]?.priceUsd ?? 0), 0);
    const hasDiscount = extras.length > 0;
    const discountNpr = hasDiscount ? Math.round(rawNpr * 0.05) : 0;
    const discountUsd = hasDiscount ? Number((rawUsd * 0.05).toFixed(2)) : 0;

    return {
      extras,
      rawNpr,
      rawUsd,
      discountNpr,
      discountUsd,
      finalNpr: rawNpr - discountNpr,
      finalUsd: Number((rawUsd - discountUsd).toFixed(2)),
    };
  }, [bundleProducts, selectedBundleIds, selectedVariant]);

  const handleBuyNow = () => {
    addItem(product.id, selectedVariant.id, 1, false);
    router.push("/checkout");
  };

  const handleAddCompleteBundle = () => {
    const items = [
      { productId: product.id, variantId: selectedVariant.id },
      ...bundleSummary.extras.map((bp) => ({
        productId: bp.id,
        variantId: bp.variants[0].id,
      })),
    ];
    addBundle(items);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb — Exact Zookti Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-gray-500"
      >
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-black">
          Products
        </Link>
        {categoryMeta && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/shop?category=${categoryMeta.slug}`}
              className="hover:text-black"
            >
              {categoryMeta.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-black">{product.name}</span>
      </nav>

      {/* Main 2-Col Split — Exact Zookti PDP Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Real Product Image Gallery */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 space-y-4">
            <div className="studio-gradient relative aspect-square overflow-hidden rounded-2xl border border-gray-200">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Safety Tag Chips */}
            <div className="flex flex-wrap gap-2">
              {product.safetyTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-800"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Buy Box + Kit Builder — Exact Zookti Styling */}
        <div className="lg:col-span-6">
          {product.badge && (
            <span className="inline-block rounded-full bg-black px-2.5 py-0.5 text-[11px] font-semibold text-white">
              {product.badge}
            </span>
          )}

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
            {product.name}
          </h1>

          {/* Rating Row */}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1 font-bold text-black">
              <Star className="h-4 w-4 fill-[#F4A7C1] text-[#E67E9F]" />
              {product.rating.toFixed(1)} on Google
            </span>
            <span>·</span>
            <span>Trusted by {product.reviewCount} parents</span>
          </div>

          {/* Price Box — Exact Zookti Gray Box + Green In Stock */}
          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <p className="text-3xl font-extrabold tracking-tight text-black">
              {formatPrice(
                selectedVariant.priceNpr,
                selectedVariant.priceUsd,
                currency
              )}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" />
              {selectedVariant.stockStatus === "pre-order"
                ? "Pre-Order"
                : "In Stock"}
            </div>
          </div>

          {/* OTC Health Disclaimer */}
          {product.isOtcHealth && product.otcDisclaimer && (
            <div className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold">Safety &amp; Dosage Notice</p>
                <p className="mt-0.5">{product.otcDisclaimer}</p>
              </div>
            </div>
          )}

          {/* Select Variant — Exact Zookti Bordered Variant Tiles */}
          <div className="mt-5">
            <p className="text-xs font-bold text-black">Select Variant</p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`flex items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                      active
                        ? "border-black bg-white ring-1 ring-black"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        <img
                          src={product.image}
                          alt={variant.label}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-black">
                          {variant.label}
                        </p>
                        <p className="text-xs text-gray-600">
                          {formatPrice(
                            variant.priceNpr,
                            variant.priceUsd,
                            currency
                          )}
                        </p>
                      </div>
                    </div>
                    {active && <Check className="h-4 w-4 shrink-0 text-black" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exact Zookti Action Buttons: Outline Add to Cart + Solid Black Buy Now */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => addItem(product.id, selectedVariant.id, 1, true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-black bg-white py-3 text-sm font-bold text-black transition-colors hover:bg-gray-50"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex items-center justify-center rounded-lg bg-[#0A0A0A] py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800"
            >
              Buy Now
            </button>
          </div>

          {/* Exact Zookti 2x2 Policy Box */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gray-700" />
              <div className="text-xs">
                <p className="font-bold text-black">Free delivery</p>
                <p className="text-gray-500">Delivered in 1 to 3 days</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gray-700" />
              <div className="text-xs">
                <p className="font-bold text-black">Safety-verified batch</p>
                <p className="text-gray-500">Tamper-evident hygiene seal</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:col-span-2 sm:border-t sm:border-gray-100 sm:pt-3">
              <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-gray-700" />
              <div className="text-xs">
                <p className="font-bold text-black">15-day returns</p>
                <p className="text-gray-500">
                  Unopened hygiene-sealed items eligible for full refund
                </p>
              </div>
            </div>
          </div>

          {/* Highlights & In the Box */}
          <div className="mt-6">
            <h2 className="text-xs font-bold text-black">Highlights</h2>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-gray-700"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-black">
              <Package className="h-3.5 w-3.5 text-gray-500" />
              In the box
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.inTheBox.map((entry) => (
                <span
                  key={entry}
                  className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                >
                  {entry}
                </span>
              ))}
            </div>
          </div>

          {/* Exact Zookti Kit Builder ("Frequently Bought Together") */}
          {bundleProducts.length > 0 && (
            <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-black">
                  Everything to Start Caring (Mother + Baby Kit)
                </h2>
                <span className="text-xs font-semibold text-gray-500">
                  Save 5%
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-black">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        {formatPrice(
                          selectedVariant.priceNpr,
                          selectedVariant.priceUsd,
                          currency
                        )}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-gray-500">
                    <Check className="h-3.5 w-3.5 text-gray-400" />
                    Included
                  </span>
                </div>

                {bundleProducts.map((bp) => {
                  const checked = selectedBundleIds.includes(bp.id);
                  const bpVariant = bp.variants[0];
                  return (
                    <div
                      key={bp.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                          <img
                            src={bp.image}
                            alt={bp.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/products/${bp.slug}`}
                            className="block truncate text-xs font-bold text-black hover:underline"
                          >
                            {bp.name}
                          </Link>
                          <p className="text-[11px] text-gray-500">
                            {formatPrice(
                              bpVariant.priceNpr,
                              bpVariant.priceUsd,
                              currency
                            )}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBundleProduct(bp.id)}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                          checked
                            ? "bg-black text-white"
                            : "border border-gray-300 bg-white text-gray-700"
                        }`}
                      >
                        {checked ? "✓ Add" : "+ Add"}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-gray-200 pt-3 text-xs">
                {bundleSummary.discountNpr > 0 && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Kit discount (5% OFF)</span>
                    <span className="font-bold">
                      -
                      {formatPrice(
                        bundleSummary.discountNpr,
                        bundleSummary.discountUsd,
                        currency
                      )}
                    </span>
                  </div>
                )}
                <div className="mt-1 flex items-center justify-between text-sm font-extrabold text-black">
                  <span>Total</span>
                  <span>
                    {formatPrice(
                      bundleSummary.finalNpr,
                      bundleSummary.finalUsd,
                      currency
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddCompleteBundle}
                className="mt-4 w-full rounded-lg bg-[#0A0A0A] py-3 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
              >
                Add Complete Kit to Cart
              </button>
              <p className="mt-1.5 text-center text-[11px] text-gray-500">
                Ships together as one package
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Anchored Detail Tabs — Exact Zookti Horizontal Tab Strip */}
      <section className="mt-16 border-t border-gray-200 pt-6">
        <div
          className="flex flex-wrap gap-6 border-b border-gray-200 pb-3"
          role="tablist"
        >
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "ingredients", label: "Ingredients & Safety" },
              { id: "usage", label: "Usage & Dosage" },
              { id: "specs", label: "Specs" },
              { id: "faq", label: "FAQ" },
            ] as Array<{ id: DetailTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 pb-1 text-xs font-bold transition-colors ${
                activeTab === tab.id
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
          {activeTab === "overview" && (
            <div className="max-w-3xl space-y-3">
              <h3 className="text-lg font-extrabold text-black">
                More about it
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                {product.description}
              </p>
              <p className="text-sm leading-relaxed text-gray-500">
                {product.shortDescription}
              </p>
            </div>
          )}

          {activeTab === "ingredients" && (
            <div className="max-w-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-black">
                Ingredients &amp; Material Safety
              </h3>
              <ul className="space-y-2.5">
                {product.ingredientsOrMaterials.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              {product.otcDisclaimer && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                  <strong>Clinical Notice:</strong> {product.otcDisclaimer}
                </p>
              )}
            </div>
          )}

          {activeTab === "usage" && (
            <div className="max-w-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-black">
                Usage &amp; Dosage Instructions
              </h3>
              <ol className="space-y-2.5">
                {product.usageAndDosage.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-gray-700"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-2xl divide-y divide-gray-200">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-3 gap-4 py-3 text-sm"
                >
                  <span className="text-gray-500">{spec.label}</span>
                  <span className="col-span-2 font-semibold text-black">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "faq" && (
            <div className="max-w-3xl divide-y divide-gray-200">
              {product.faqs.map((faq, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      className="flex w-full items-center justify-between text-left text-sm font-bold text-black"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-gray-500 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* You May Also Like — Exact Zookti 4-Col Grid */}
      <section className="mt-16">
        <h2 className="text-xl font-extrabold text-black">You May Also Like</h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <PlpProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
