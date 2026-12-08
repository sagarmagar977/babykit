"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { DELIVERY_OPTIONS } from "@/lib/mock-data/taxonomy";
import { getProductById } from "@/lib/mock-data/catalog-service";
import { formatPrice } from "@/lib/currency";
import {
  CheckoutShipping,
  DeliveryOption,
  SimulatedOrder,
} from "@/types/ecommerce";

type CheckoutStep = 1 | 2 | 3 | 4;

const STEP_LABELS: Array<{ num: CheckoutStep; label: string }> = [
  { num: 1, label: "SHIPPING" },
  { num: 2, label: "DELIVERY" },
  { num: 3, label: "SUMMARY" },
  { num: 4, label: "SUCCESS" },
];

export function CheckoutClient() {
  const {
    cartItems,
    currency,
    subtotalNpr,
    subtotalUsd,
    discountNpr,
    discountUsd,
    appliedPromo,
    applyPromo,
    removePromo,
    clearCart,
    saveOrder,
    lastOrder,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [shipping, setShipping] = useState<CheckoutShipping>({
    fullName: "",
    email: "",
    phone: "",
    city: "Kathmandu",
    landmark: "",
    address: "",
    specialInstructions: "",
    giftWrap: false,
  });
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [deliveryId, setDeliveryId] =
    useState<DeliveryOption["id"]>("standard");
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<SimulatedOrder | null>(
    null
  );

  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryId) ?? DELIVERY_OPTIONS[0];

  const totalNpr = Math.max(
    0,
    subtotalNpr - discountNpr + selectedDelivery.priceNpr
  );
  const totalUsd = Math.max(
    0,
    Number((subtotalUsd - discountUsd + selectedDelivery.priceUsd).toFixed(2))
  );

  const handleShippingNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !shipping.fullName.trim() ||
      !shipping.phone.trim() ||
      !shipping.address.trim()
    ) {
      setShippingError(
        "Please complete Full Name, Phone Number, and Street Address."
      );
      return;
    }
    setShippingError(null);
    setStep(2);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    if (res.valid) {
      setPromoFeedback("Promo applied.");
      setPromoInput("");
    } else {
      setPromoFeedback(res.error || "Invalid promo code.");
    }
  };

  const handleConfirmSimulatedOrder = () => {
    const orderItems = cartItems
      .map((item) => {
        const product = getProductById(item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        if (!product || !variant) return null;
        return {
          productId: product.id,
          productName: product.name,
          variantLabel: variant.label,
          quantity: item.quantity,
          unitPriceNpr: variant.priceNpr,
          unitPriceUsd: variant.priceUsd,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const order: SimulatedOrder = {
      orderId: `BK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      createdAt: new Date().toLocaleString(),
      currency,
      items: orderItems,
      subtotalNpr,
      subtotalUsd,
      discountNpr,
      discountUsd,
      deliveryNpr: selectedDelivery.priceNpr,
      deliveryUsd: selectedDelivery.priceUsd,
      totalNpr,
      totalUsd,
      promoCode: appliedPromo?.code,
      shipping,
      deliveryOption: selectedDelivery,
    };

    saveOrder(order);
    setConfirmedOrder(order);
    clearCart();
    setStep(4);
  };

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-black">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-black">
          Your checkout cart is empty
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Add products to your cart to preview the Babykit checkout flow.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-bold text-white"
          >
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {lastOrder && (
          <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-5 text-left">
            <p className="text-xs font-bold tracking-wide text-gray-500 uppercase">
              Last Simulated Order
            </p>
            <p className="mt-1 text-sm font-bold text-black">
              Order #{lastOrder.orderId} ·{" "}
              {formatPrice(
                lastOrder.totalNpr,
                lastOrder.totalUsd,
                lastOrder.currency
              )}
            </p>
            <p className="text-xs text-gray-500">
              {lastOrder.shipping.fullName} — {lastOrder.deliveryOption.label}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Exact Zookti Horizontal Black Stepper */}
      <div className="mb-10">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          {STEP_LABELS.map((s, idx) => {
            const done = step > s.num;
            const active = step === s.num;
            return (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                      done || active
                        ? "bg-black text-white"
                        : "border border-gray-300 bg-white text-gray-400"
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : s.num}
                  </div>
                  <span
                    className={`text-[10px] font-bold tracking-wider sm:text-[11px] ${
                      active || done ? "text-black" : "text-gray-400"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEP_LABELS.length - 1 && (
                  <div
                    className={`mx-2 mb-5 h-[2px] flex-1 ${
                      step > s.num ? "bg-black" : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step 4: Confirmed Receipt */}
      {step === 4 && confirmedOrder ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                Order Confirmed (Phase 1 Preview)
              </p>
              <h1 className="text-2xl font-extrabold text-black">
                Thank you, {confirmedOrder.shipping.fullName}!
              </h1>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 text-xs sm:grid-cols-2">
            <div>
              <p className="text-gray-500">Order Reference</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-black">
                #{confirmedOrder.orderId}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Delivery Method</p>
              <p className="mt-0.5 font-bold text-black">
                {confirmedOrder.deliveryOption.label} (
                {confirmedOrder.deliveryOption.eta})
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-gray-500">Shipping Address</p>
              <p className="mt-0.5 font-semibold text-black">
                {confirmedOrder.shipping.address}, {confirmedOrder.shipping.city}{" "}
                · {confirmedOrder.shipping.phone}
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200 py-2">
            {confirmedOrder.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <div>
                  <p className="font-semibold text-black">{item.productName}</p>
                  <p className="text-xs text-gray-500">
                    {item.variantLabel} × {item.quantity}
                  </p>
                </div>
                <p className="font-bold text-black">
                  {formatPrice(
                    item.unitPriceNpr * item.quantity,
                    item.unitPriceUsd * item.quantity,
                    confirmedOrder.currency
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-base font-extrabold text-black">
            <span>Simulated Total</span>
            <span>
              {formatPrice(
                confirmedOrder.totalNpr,
                confirmedOrder.totalUsd,
                confirmedOrder.currency
              )}
            </span>
          </div>

          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            No live payment was processed. Real payment gateways (QR, Khalti,
            eSewa, Card) will be connected in Phase 2.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-black px-5 py-2.5 text-xs font-bold text-white"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-xs font-bold text-black"
            >
              Return Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <div className="space-y-5 lg:col-span-7">
            {step === 1 && (
              <form
                onSubmit={handleShippingNext}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 text-lg font-extrabold text-black">
                  <MapPin className="h-5 w-5 text-black" />
                  <h2>Shipping Details</h2>
                </div>

                {shippingError && (
                  <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {shippingError}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={shipping.fullName}
                      onChange={(e) =>
                        setShipping({ ...shipping, fullName: e.target.value })
                      }
                      placeholder="Aarohi Sharma"
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Email
                    </label>
                    <input
                      type="email"
                      value={shipping.email}
                      onChange={(e) =>
                        setShipping({ ...shipping, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={shipping.phone}
                      onChange={(e) =>
                        setShipping({ ...shipping, phone: e.target.value })
                      }
                      placeholder="98XXXXXXXX"
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Landmark
                    </label>
                    <input
                      type="text"
                      value={shipping.landmark}
                      onChange={(e) =>
                        setShipping({ ...shipping, landmark: e.target.value })
                      }
                      placeholder="Near Hospital / Temple"
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700">
                      Address *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={shipping.address}
                      onChange={(e) =>
                        setShipping({ ...shipping, address: e.target.value })
                      }
                      placeholder="Start typing your address..."
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700">
                      Special Instructions
                    </label>
                    <input
                      type="text"
                      value={shipping.specialInstructions}
                      onChange={(e) =>
                        setShipping({
                          ...shipping,
                          specialInstructions: e.target.value,
                        })
                      }
                      placeholder="Any special requests for this order?"
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={shipping.giftWrap}
                    onChange={(e) =>
                      setShipping({ ...shipping, giftWrap: e.target.checked })
                    }
                    className="h-4 w-4 rounded accent-black"
                  />
                  Include complimentary gift card &amp; hygiene seal
                </label>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800"
                >
                  Continue to Delivery
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-lg font-extrabold text-black">
                  <Truck className="h-5 w-5 text-black" />
                  <h2>Delivery Method</h2>
                </div>

                <div className="mt-5 space-y-3">
                  {DELIVERY_OPTIONS.map((opt) => {
                    const active = opt.id === deliveryId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDeliveryId(opt.id)}
                        className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                          active
                            ? "border-black bg-gray-50 ring-1 ring-black"
                            : "border-gray-200 bg-white hover:border-gray-400"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-bold text-black">
                            {opt.label}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-gray-700">
                            {opt.eta}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {opt.note}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-extrabold text-black">
                          {opt.priceNpr === 0
                            ? "Free"
                            : formatPrice(opt.priceNpr, opt.priceUsd, currency)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2.5 text-xs font-bold text-black"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3 text-sm font-bold text-white hover:bg-neutral-800"
                  >
                    Review Order
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-lg font-extrabold text-black">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <h2>Order Summary (Simulated Checkout)</h2>
                </div>

                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                  <strong>Phase 1 Preview:</strong> Live payments are disabled.
                  Confirm below to test the full end-to-end checkout flow.
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-black">Shipping To</span>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="font-semibold text-black underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="mt-2 font-semibold text-black">
                      {shipping.fullName}
                    </p>
                    <p className="text-gray-600">{shipping.phone}</p>
                    <p className="mt-1 text-gray-600">
                      {shipping.address}, {shipping.city}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-black">Delivery</span>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="font-semibold text-black underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="mt-2 font-semibold text-black">
                      {selectedDelivery.label}
                    </p>
                    <p className="text-gray-600">{selectedDelivery.eta}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2.5 text-xs font-bold text-black"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmSimulatedOrder}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3 text-sm font-bold text-white hover:bg-neutral-800"
                  >
                    Place Order →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Order Summary — Exact Zookti Order Summary Card */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-black">
                Order Summary
              </h2>

              <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                {cartItems.map((item) => {
                  const product = getProductById(item.productId);
                  const variant = product?.variants.find(
                    (v) => v.id === item.variantId
                  );
                  if (!product || !variant) return null;
                  return (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-100">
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
                            ({variant.label}) · Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="shrink-0 text-xs font-bold text-black">
                        {formatPrice(
                          variant.priceNpr * item.quantity,
                          variant.priceUsd * item.quantity,
                          currency
                        )}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 border-t border-gray-200 pt-4">
                {appliedPromo ? (
                  <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <Tag className="h-3.5 w-3.5" />
                      {appliedPromo.code} ({appliedPromo.discountPercent}% OFF)
                    </span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="font-semibold underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Have a coupon? (WELCOME10)"
                      className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-black focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg border border-black px-3.5 py-2 text-xs font-bold text-black hover:bg-black hover:text-white"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoFeedback && (
                  <p className="mt-1.5 text-[11px] text-gray-500">
                    {promoFeedback}
                  </p>
                )}
              </div>

              <div className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">
                    {formatPrice(subtotalNpr, subtotalUsd, currency)}
                  </span>
                </div>
                {discountNpr > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-bold">
                      -{formatPrice(discountNpr, discountUsd, currency)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="rounded bg-black px-2 py-0.5 text-[10px] font-bold text-white">
                    {selectedDelivery.priceNpr === 0
                      ? "Free"
                      : formatPrice(
                          selectedDelivery.priceNpr,
                          selectedDelivery.priceUsd,
                          currency
                        )}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-gray-200 pt-3 text-base font-extrabold text-black">
                  <span>Total</span>
                  <span className="text-2xl">
                    {formatPrice(totalNpr, totalUsd, currency)}
                  </span>
                </div>
                <p className="text-right text-[10px] text-gray-400">
                  including VAT · {currency}
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
