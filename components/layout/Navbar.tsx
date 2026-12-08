"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { CATEGORIES } from "@/lib/mock-data/taxonomy";
import { useStore } from "@/components/providers/StoreProvider";

export function Navbar() {
  const router = useRouter();
  const { currency, setCurrency, cartCount, openCart } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      {/* Single Clean Top Bar — Exact Zookti Header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Babykit Logo with Baby Pink Top Bar */}
        <Link href="/" className="group flex shrink-0 flex-col leading-none">
          <span className="relative inline-flex items-baseline text-2xl font-black tracking-tight text-black">
            <span>Ba</span>
            <span className="relative">
              <span
                className="absolute -top-0.5 left-0 right-0 h-[3.5px] rounded-xs bg-[#F4A7C1]"
                aria-hidden="true"
              />
              byk
            </span>
            <span>it</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-gray-500">
            store.babykit.com
          </span>
        </Link>

        {/* Center Nav */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-900 md:flex">
          <Link href="/shop" className="transition-colors hover:text-black">
            Shop
          </Link>
          <Link href="/#bundles" className="transition-colors hover:text-black">
            Bundles
          </Link>
          <Link href="/checkout" className="transition-colors hover:text-black">
            Track &amp; Checkout
          </Link>
          <Link href="/about" className="transition-colors hover:text-black">
            About
          </Link>
        </nav>

        {/* Right Utility Cluster: Search + Cart + Currency (NP/USD) + Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <form
            onSubmit={handleSearch}
            className="hidden items-center overflow-hidden rounded-md border border-gray-300 bg-white focus-within:border-black lg:flex"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-48 bg-transparent px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none xl:w-56"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="flex h-9 w-9 items-center justify-center bg-[#0A0A0A] text-white transition-colors hover:bg-neutral-800"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Cart Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-900 transition-colors hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Currency Switcher (NP / USD) */}
          <div
            className="inline-flex items-center rounded-md border border-gray-200 bg-gray-100 p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Currency selector"
          >
            <button
              type="button"
              onClick={() => setCurrency("NPR")}
              className={`rounded px-2 py-1 transition-colors ${
                currency === "NPR"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              NP
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded px-2 py-1 transition-colors ${
                currency === "USD"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              USD
            </button>
          </div>

          {/* Profile Avatar -> Login Prototype */}
          <Link
            href="/login"
            title="Sign In / Register"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-colors hover:bg-gray-300 sm:flex"
          >
            <User className="h-4 w-4" />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-gray-900 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex overflow-hidden rounded-md border border-gray-300"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-3 py-2 text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-black px-3.5 text-white"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
          <div className="mb-3 flex flex-wrap gap-2">
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-semibold text-black"
            >
              Shop All
            </Link>
            <Link
              href="/checkout"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-semibold text-black"
            >
              Checkout
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-semibold text-black"
            >
              Sign In
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-semibold text-black"
            >
              About
            </Link>
          </div>
          <p className="mb-2 text-xs font-bold tracking-wider text-gray-500 uppercase">
            Categories
          </p>
          <div className="grid grid-cols-1 gap-1">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2.5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
