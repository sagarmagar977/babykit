import React, { Suspense } from "react";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#5F6B67]">
          Loading Babykit catalog...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}

