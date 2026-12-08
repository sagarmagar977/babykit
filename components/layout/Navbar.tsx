"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function Navbar() {
  const router = useRouter();
  const { currency, setCurrency, cartCount, openCart } = useStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const regionRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (regionRef.current && !regionRef.current.contains(target)) {
        setRegionOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  const regionCode = currency === "NPR" ? "NP" : "US";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      {/* Exact Zookti Responsive Top Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Left Cluster: Mobile Hamburger (leftmost) + Babykit Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setMobileSearchOpen(false);
              setRegionOpen(false);
              setProfileOpen(false);
            }}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md text-black transition-colors hover:bg-gray-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex shrink-0 flex-col leading-none"
          >
            <span className="relative inline-flex items-baseline text-xl font-black tracking-tight text-black sm:text-2xl">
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
            <span className="mt-0.5 text-[9px] font-medium tracking-[0.2em] text-gray-500 sm:text-[10px] sm:tracking-[0.22em]">
              store.babykit.com
            </span>
          </Link>
        </div>

        {/* Center Nav (Desktop) */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-900 md:flex">
          <Link href="/shop" className="transition-colors hover:text-black">
            Shop
          </Link>
          <Link href="/#bundles" className="transition-colors hover:text-black">
            Bundles
          </Link>
          <Link href="/checkout" className="transition-colors hover:text-black">
            Track
          </Link>
          <Link href="/about" className="transition-colors hover:text-black">
            About
          </Link>
        </nav>

        {/* Right Utility Cluster: Search + Cart + Region Dropdown + Profile Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Desktop Search Bar */}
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

          {/* Mobile/Tablet Search Icon Trigger */}
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMobileMenuOpen(false);
              setRegionOpen(false);
              setProfileOpen(false);
            }}
            aria-label="Search products"
            className="flex h-9 w-9 items-center justify-center rounded-full text-black transition-colors hover:bg-gray-100 lg:hidden"
          >
            <Search className="h-4.5 w-4.5" />
          </button>

          {/* Cart Button with Black Count Pill */}
          <button
            type="button"
            onClick={() => {
              setRegionOpen(false);
              setProfileOpen(false);
              setMobileMenuOpen(false);
              openCart();
            }}
            aria-label="Open shopping cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-black transition-colors hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Region / Currency Click Dropdown (Matches Zookti NP -> Nepal NPR / US -> USD) */}
          <div ref={regionRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setRegionOpen((v) => !v);
                setProfileOpen(false);
                setMobileMenuOpen(false);
              }}
              aria-expanded={regionOpen}
              aria-label="Select region and currency"
              className="rounded-md px-2 py-1.5 text-xs font-extrabold tracking-wide text-black transition-colors hover:bg-gray-100"
            >
              {regionCode}
            </button>

            {regionOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("NPR");
                    setRegionOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                    currency === "NPR"
                      ? "bg-gray-100 font-bold text-black"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-extrabold text-black">NP</span>
                    <span>Nepal</span>
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
                    NPR
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurrency("USD");
                    setRegionOpen(false);
                  }}
                  className={`mt-0.5 flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                    currency === "USD"
                      ? "bg-gray-100 font-bold text-black"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-extrabold text-black">US</span>
                    <span>United States</span>
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
                    USD
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Profile Avatar Click Dropdown (Matches Zookti Profile Menu) */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((v) => !v);
                setRegionOpen(false);
                setMobileMenuOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-label="Account menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-gray-200 text-gray-600 transition-colors hover:bg-gray-300"
            >
              <User className="h-4 w-4" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl border border-gray-200 bg-white py-1.5 shadow-xl">
                <Link
                  href="/checkout"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50 hover:text-black"
                >
                  Track Order
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50 hover:text-black"
                >
                  Checkout
                </Link>
                <Link
                  href="/login"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50 hover:text-black"
                >
                  Sign In / Account
                </Link>
                <Link
                  href="/about"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50 hover:text-black"
                >
                  About Babykit
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Mobile Search Strip */}
      {mobileSearchOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          <form
            onSubmit={handleSearch}
            className="flex overflow-hidden rounded-md border border-gray-300 focus-within:border-black"
          >
            <input
              type="search"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-3 py-2 text-sm text-black focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="flex items-center justify-center bg-[#0A0A0A] px-3.5 text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </header>

      {/* Left Slide-In Mobile Drawer — Sibling outside <header> so backdrop-blur never traps fixed positioning */}
      <div
        className={`fixed inset-x-0 top-16 bottom-0 z-50 flex transition-opacity duration-300 ease-out md:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className={`relative z-10 flex h-full w-[80vw] max-w-xs flex-col overflow-y-auto bg-white px-5 py-5 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
            <form
              onSubmit={handleSearch}
              className="flex overflow-hidden rounded-md border border-gray-300 focus-within:border-black"
            >
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex w-9 items-center justify-center bg-[#0A0A0A] text-white"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Navigation Section */}
            <div className="mt-6">
              <p className="text-[11px] font-semibold text-gray-400">
                Navigation
              </p>
              <nav className="mt-2.5 flex flex-col space-y-3 text-sm font-medium text-gray-900">
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
                <Link href="/shop" onClick={() => setMobileMenuOpen(false)}>
                  Shop
                </Link>
                <Link
                  href="/#bundles"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Bundles
                </Link>
                <Link href="/checkout" onClick={() => setMobileMenuOpen(false)}>
                  Track Order
                </Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                  About
                </Link>
              </nav>
            </div>

            {/* Account Section */}
            <div className="mt-7 border-t border-gray-100 pt-5">
              <p className="text-[11px] font-semibold text-gray-400">Account</p>
              <nav className="mt-2.5 flex flex-col space-y-3 text-sm font-medium text-gray-900">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  Sign In / Register
                </Link>
                <Link href="/checkout" onClick={() => setMobileMenuOpen(false)}>
                  Checkout
                </Link>
              </nav>
            </div>

            {/* Region Section */}
            <div className="mt-7 border-t border-gray-100 pt-5">
              <p className="text-[11px] font-semibold text-gray-400">Region</p>
              <div className="mt-2.5 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("NPR");
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs ${
                    currency === "NPR"
                      ? "bg-gray-100 font-extrabold text-black"
                      : "font-medium text-gray-700"
                  }`}
                >
                  <span>NP · Nepal</span>
                  <span className="text-[10px] text-gray-500">NPR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("USD");
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs ${
                    currency === "USD"
                      ? "bg-gray-100 font-extrabold text-black"
                      : "font-medium text-gray-700"
                  }`}
                >
                  <span>US · United States</span>
                  <span className="text-[10px] text-gray-500">USD</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Dimmed Backdrop */}
          <div
            className="fixed inset-x-0 top-16 bottom-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
      </div>
    </>
  );
}
