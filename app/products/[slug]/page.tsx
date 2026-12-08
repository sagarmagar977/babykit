import React from "react";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getBundleProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/mock-data/catalog-service";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const bundleProducts = getBundleProducts(product);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailClient
      product={product}
      bundleProducts={bundleProducts}
      relatedProducts={relatedProducts}
    />
  );
}

