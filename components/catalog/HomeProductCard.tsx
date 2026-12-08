"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Product } from "@/types/ecommerce";
import { useStore } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/currency";

interface HomeProductCardProps {
  product: Product;
}

export function HomeProductCard({ product }: HomeProductCardProps) {
  const { currency, addItem } = useStore();
  const primaryVariant = product.variants[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      {/* Studio Image Slot */}
      <Link
        href={`/products/${product.slug}`}
        className="studio-gradient relative block aspect-square w-full overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-black px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
            {product.badge}
          </span>
        )}
        {product.isOtcHealth && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-gray-900 shadow-xs">
            <ShieldAlert className="h-3 w-3 text-amber-600" />
            OTC Info
          </span>
        )}
      </Link>

      {/* Single Clean Price + Buy Row (Variants shown on PDP) */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-[15px] leading-snug font-bold text-black hover:underline"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="text-base font-extrabold text-black">
            {formatPrice(
              primaryVariant.priceNpr,
              primaryVariant.priceUsd,
              currency
            )}
          </p>

          <button
            type="button"
            onClick={() => addItem(product.id, primaryVariant.id, 1, true)}
            className="shrink-0 rounded-full border border-gray-300 bg-white px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            {primaryVariant.stockStatus === "pre-order" ? "Pre-Order" : "Buy"}
          </button>
        </div>
      </div>
    </article>
  );
}
