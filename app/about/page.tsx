import React from "react";
import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck, Star } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pb-10">
      {/* Exact Zookti about.pdf Hero */}
      <section className="studio-gradient border-b border-gray-200 px-4 py-16 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-gray-600 shadow-xs">
          About Babykit Store
        </span>
        <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-black sm:text-5xl">
          Empowering Parents with Safe, Vetted Care
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
          Maternity support, postpartum recovery, organic baby apparel, and
          gentle OTC care that are simple to use and built to trust.
        </p>
      </section>

      {/* Mission + 3 Metric Boxes — Exact Zookti about.pdf */}
      <section className="mx-auto mt-14 grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
            Our Mission
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-black sm:text-3xl">
            Making Quality Mother &amp; Baby Essentials Accessible
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            We believe every parent deserves essentials that simply work—with
            clean materials, transparent ingredients, and clear safety guidance
            from trimester one through toddlerhood.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-black">6</p>
              <p className="mt-0.5 text-xs text-gray-500">Care Categories</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-black">24+</p>
              <p className="mt-0.5 text-xs text-gray-500">Vetted Products</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-black">1000s</p>
              <p className="mt-0.5 text-xs text-gray-500">Happy Families</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="studio-gradient flex aspect-square items-center justify-center rounded-3xl border border-gray-200 p-8 shadow-sm">
            <div className="flex aspect-square w-4/5 items-center justify-center rounded-2xl bg-white shadow-md">
              <div className="text-center">
                <span className="relative inline-flex items-baseline text-5xl font-black tracking-tight text-black">
                  <span>Ba</span>
                  <span className="relative">
                    <span className="absolute -top-1 left-0 right-0 h-[5px] rounded-xs bg-[#F4A7C1]" />
                    byk
                  </span>
                  <span>it</span>
                </span>
                <p className="mt-2 text-xs font-medium tracking-[0.26em] text-gray-500">
                  store.babykit.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values — Exact Zookti about.pdf 3-Col Pillars */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
            Our Values
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-black">
            Why Choose Babykit Store?
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="p-4 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-black">
              Safety First
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Every product is carefully selected and tagged for clean fabrics,
              BPA-free materials, and clear OTC dosage guidance.
            </p>
          </div>

          <div className="p-4 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
              <Star className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-black">
              Trusted by Parents
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Thousands of families rely on Babykit from pregnancy prep and
              hospital bags to early-learning play.
            </p>
          </div>

          <div className="p-4 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-black">
              Care Support
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Need help picking a size, stage, or hospital bundle? Our care team
              helps you find the right essentials.
            </p>
          </div>
        </div>

        {/* Exact Zookti Dark CTA Banner */}
        <div className="mt-14 rounded-2xl bg-[#1F1F1F] px-6 py-12 text-center text-white">
          <h2 className="text-2xl font-extrabold">Have Questions?</h2>
          <p className="mt-2 text-sm text-gray-300">
            Explore our full catalog or build your mother &amp; baby starter kit
            today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-500 bg-transparent px-5 py-2.5 text-xs font-bold text-white hover:bg-white hover:text-black"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
