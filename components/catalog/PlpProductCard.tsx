"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, Star } from "lucide-react";
import { Product } from "@/types/ecommerce";
import { useStore } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/currency";

interface PlpProductCardProps {
  product: Product;
}

export function PlpProductCard({ product }: PlpProductCardProps) {
  const { currency, addItem } = useStore();
  const primaryVariant = product.variants[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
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
          <span className="absolute top-3 left-3 rounded-full bg-black px-2.5 py-1 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}
        {product.isOtcHealth && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-gray-900 shadow-xs">
            <ShieldAlert className="h-3 w-3 text-amber-600" />
            OTC Safety
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
          <span className="font-medium text-gray-500">{product.brand}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-black">
            <Star className="h-3.5 w-3.5 fill-[#F4A7C1] text-[#E67E9F]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-gray-400">
              ({product.reviewCount})
            </span>
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1 line-clamp-2 text-[15px] leading-snug font-bold text-black hover:underline"
        >
          {product.name}
        </Link>

        <p className="mt-2 text-base font-extrabold text-black">
          {formatPrice(
            primaryVariant.priceNpr,
            primaryVariant.priceUsd,
            currency
          )}
          {product.variants.length > 1 && (
            <span className="ml-1.5 text-xs font-normal text-gray-400">
              · {product.variants.length} options
            </span>
          )}
        </p>

        {/* Bottom Tags + Buy Pill — Exact Zookti PLP Card Footer */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div className="flex flex-wrap gap-1">
            {product.safetyTags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => addItem(product.id, primaryVariant.id, 1, true)}
            className="shrink-0 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            Buy
          </button>
        </div>
      </div>
    </article>
  );
}
