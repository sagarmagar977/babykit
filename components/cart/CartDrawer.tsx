"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/mock-data/catalog-service";
import { formatPrice } from "@/lib/currency";

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartCount,
    currency,
    subtotalNpr,
    subtotalUsd,
    discountNpr,
    discountUsd,
    appliedPromo,
    applyPromo,
    removePromo,
    updateQuantity,
    removeItem,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const finalNpr = Math.max(0, subtotalNpr - discountNpr);
  const finalUsd = Math.max(0, Number((subtotalUsd - discountUsd).toFixed(2)));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    if (res.valid) {
      setPromoMessage({ type: "success", text: "Promo code applied!" });
      setPromoInput("");
    } else {
      setPromoMessage({
        type: "error",
        text: res.error || "Unable to apply code.",
      });
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ease-out ${
        isCartOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      aria-hidden={!isCartOpen}
    >
      {/* Dimmed Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={closeCart}
      />

      {/* Right Slide-In Panel — Leaves dimmed page visible on mobile left edge */}
      <aside
        className={`relative z-10 flex h-full w-[86vw] max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header — Exact Zookti Cart Drawer Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-black" />
            <h2 className="text-base font-bold text-black">Your Cart</h2>
            <span className="rounded-full bg-black px-2.5 py-0.5 text-xs font-semibold text-white">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <p className="text-base font-bold text-black">
                Your Babykit cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-gray-500">
                Add maternity, newborn, or baby care items to get started.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {cartItems.map((item) => {
                const product = getProductById(item.productId);
                const variant = product?.variants.find(
                  (v) => v.id === item.variantId
                );
                if (!product || !variant) return null;

                return (
                  <li
                    key={item.key}
                    className="flex gap-3.5 rounded-xl border border-gray-200 bg-white p-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeCart}
                      className="h-18 w-18 shrink-0 overflow-hidden rounded-lg bg-gray-100"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeCart}
                            className="line-clamp-1 text-sm font-bold text-black hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-gray-500">
                            ({variant.label})
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="text-gray-400 transition-colors hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-gray-200 bg-gray-50">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="px-2 py-1 text-gray-600 hover:text-black"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold text-black">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="px-2 py-1 text-gray-600 hover:text-black"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-black">
                          {formatPrice(
                            variant.priceNpr * item.quantity,
                            variant.priceUsd * item.quantity,
                            currency
                          )}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer — Exact Zookti Cart Bottom */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 bg-white px-5 py-4">
            {/* Zookti Kit Upsell Pill */}
            <div className="mb-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-700">
              Complete your kit: use{" "}
              <strong className="font-bold text-black">WELCOME10</strong> or{" "}
              <strong className="font-bold text-black">BUNDLE5</strong> to save
              up to 10%.
            </div>

            {appliedPromo ? (
              <div className="mb-3 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Tag className="h-3.5 w-3.5" />
                  {appliedPromo.code} ({appliedPromo.discountPercent}% off)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removePromo();
                    setPromoMessage(null);
                  }}
                  className="font-semibold underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="mb-3 flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (WELCOME10)"
                  className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-xs text-black placeholder:text-gray-400 focus:border-black focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md border border-black px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white"
                >
                  Apply
                </button>
              </form>
            )}

            {promoMessage && (
              <p
                className={`mb-2.5 text-xs ${
                  promoMessage.type === "error"
                    ? "text-red-600"
                    : "text-emerald-700"
                }`}
              >
                {promoMessage.text}
              </p>
            )}

            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-black">
                  {formatPrice(subtotalNpr, subtotalUsd, currency)}
                </span>
              </div>
              {discountNpr > 0 && (
                <div className="flex items-center justify-between text-emerald-700">
                  <span>Discount ({appliedPromo?.code})</span>
                  <span>
                    -{formatPrice(discountNpr, discountUsd, currency)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-1 text-base font-extrabold text-black">
                <span>Total</span>
                <span>{formatPrice(finalNpr, finalUsd, currency)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800"
            >
              <ArrowRight className="h-4 w-4" />
              Checkout Now
            </Link>

            <Link
              href="/shop"
              onClick={closeCart}
              className="mt-2.5 block text-center text-xs font-semibold text-gray-700 hover:text-black"
            >
              View Full Catalog
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
