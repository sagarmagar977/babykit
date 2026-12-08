"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDownUp,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Filter,
  Layers,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import {
  ALL_SAFETY_TAGS,
  CATEGORIES,
  LIFECYCLE_STAGES,
} from "@/lib/mock-data/taxonomy";
import {
  CatalogFilterParams,
  filterProducts,
  getAllBrands,
} from "@/lib/mock-data/catalog-service";
import { CategorySlug, LifecycleStage, SafetyTag } from "@/types/ecommerce";
import { useStore } from "@/components/providers/StoreProvider";
import { PlpProductCard } from "@/components/catalog/PlpProductCard";

const PAGE_SIZE = 9;

interface FilterAccordionProps {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function FilterAccordion({
  title,
  icon,
  defaultOpen = true,
  children,
}: FilterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-gray-100 bg-[#FAFAFA] p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left text-xs font-bold text-black"
      >
        <span className="inline-flex items-center gap-2">
          {icon}
          {title}
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-gray-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-500" />
        )}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const { currency } = useStore();
  const allBrands = useMemo(() => getAllBrands(), []);

  const initialCategory = searchParams.get("category") as CategorySlug | null;
  const initialStage = searchParams.get("stage") as LifecycleStage | null;
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(
    initialCategory && CATEGORIES.some((c) => c.slug === initialCategory)
      ? [initialCategory]
      : []
  );
  const [selectedStages, setSelectedStages] = useState<LifecycleStage[]>(
    initialStage && LIFECYCLE_STAGES.some((s) => s.id === initialStage)
      ? [initialStage]
      : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSafetyTags, setSelectedSafetyTags] = useState<SafetyTag[]>([]);
  const [minPriceInput, setMinPriceInput] = useState("");
  const [maxPriceInput, setMaxPriceInput] = useState("");
  const [sort, setSort] =
    useState<NonNullable<CatalogFilterParams["sort"]>>("newest");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = <T,>(list: T[], item: T, setter: (next: T[]) => void) => {
    setPage(1);
    if (list.includes(item)) {
      setter(list.filter((i) => i !== item));
    } else {
      setter([...list, item]);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedStages([]);
    setSelectedBrands([]);
    setSelectedSafetyTags([]);
    setMinPriceInput("");
    setMaxPriceInput("");
    setSort("newest");
    setPage(1);
  };

  const results = useMemo(() => {
    const minPrice =
      minPriceInput.trim() !== "" && !Number.isNaN(Number(minPriceInput))
        ? Number(minPriceInput)
        : undefined;
    const maxPrice =
      maxPriceInput.trim() !== "" && !Number.isNaN(Number(maxPriceInput))
        ? Number(maxPriceInput)
        : undefined;

    return filterProducts({
      query,
      categories: selectedCategories,
      stages: selectedStages,
      brands: selectedBrands,
      safetyTags: selectedSafetyTags,
      minPrice,
      maxPrice,
      currency,
      sort,
    });
  }, [
    query,
    selectedCategories,
    selectedStages,
    selectedBrands,
    selectedSafetyTags,
    minPriceInput,
    maxPriceInput,
    currency,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedResults = results.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const activeFilterCount =
    selectedCategories.length +
    selectedStages.length +
    selectedBrands.length +
    selectedSafetyTags.length +
    (minPriceInput ? 1 : 0) +
    (maxPriceInput ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const filterSidebarContent = (
    <div className="space-y-4">
      {/* Zookti-style Filters Heading + Sidebar Search Input */}
      <div>
        <h2 className="text-base font-extrabold text-black">Filters</h2>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search products..."
            className="w-full rounded-md border border-gray-300 bg-white py-2 pr-3 pl-9 text-xs text-black placeholder:text-gray-400 focus:border-black focus:outline-none"
          />
        </div>
      </div>

      {/* Price Card — Exact Zookti Sidebar Card */}
      <FilterAccordion
        title={`Price (${currency})`}
        icon={<CircleDollarSign className="h-3.5 w-3.5 text-gray-700" />}
      >
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            value={minPriceInput}
            onChange={(e) => {
              setMinPriceInput(e.target.value);
              setPage(1);
            }}
            placeholder="Min"
            className="w-full rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-black focus:border-black focus:outline-none"
          />
          <span className="text-xs text-gray-400">to</span>
          <input
            type="number"
            min={0}
            value={maxPriceInput}
            onChange={(e) => {
              setMaxPriceInput(e.target.value);
              setPage(1);
            }}
            placeholder="Max"
            className="w-full rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-black focus:border-black focus:outline-none"
          />
        </div>
      </FilterAccordion>

      {/* Stage / Age */}
      <FilterAccordion
        title="Stage / Age"
        icon={<Sparkles className="h-3.5 w-3.5 text-gray-700" />}
      >
        <div className="flex flex-wrap gap-1.5">
          {LIFECYCLE_STAGES.map((stage) => {
            const active = selectedStages.includes(stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() =>
                  toggleItem(selectedStages, stage.id, setSelectedStages)
                }
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-gray-800 hover:border-black"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Category */}
      <FilterAccordion
        title="Category"
        icon={<Layers className="h-3.5 w-3.5 text-gray-700" />}
      >
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategories.includes(cat.slug);
            return (
              <label
                key={cat.slug}
                className="flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-xs font-medium text-gray-800 hover:bg-white"
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() =>
                    toggleItem(
                      selectedCategories,
                      cat.slug,
                      setSelectedCategories
                    )
                  }
                  className="h-3.5 w-3.5 rounded border-gray-300 accent-black"
                />
                <span>{cat.name}</span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Brand */}
      <FilterAccordion
        title="Brand"
        icon={<Tag className="h-3.5 w-3.5 text-gray-700" />}
        defaultOpen={false}
      >
        <div className="flex flex-wrap gap-1.5">
          {allBrands.map((brand) => {
            const active = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() =>
                  toggleItem(selectedBrands, brand, setSelectedBrands)
                }
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-gray-800 hover:border-black"
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Safe Ingredients & Materials */}
      <FilterAccordion
        title="Safe Materials & Tags"
        icon={<ShieldCheck className="h-3.5 w-3.5 text-gray-700" />}
      >
        <div className="flex flex-wrap gap-1.5">
          {ALL_SAFETY_TAGS.map((tag) => {
            const active = selectedSafetyTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  toggleItem(selectedSafetyTags, tag, setSelectedSafetyTags)
                }
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-gray-800 hover:border-black"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Exact Zookti Black Button + Reset All */}
      <button
        type="button"
        onClick={() => setMobileFiltersOpen(false)}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] py-2.5 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
      >
        <Filter className="h-3.5 w-3.5" />
        Showing {results.length} Products
      </button>

      <button
        type="button"
        onClick={resetFilters}
        className="flex w-full items-center justify-center gap-1.5 py-1 text-xs font-semibold text-gray-600 hover:text-black"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset All {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Sticky Scrollable Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            {filterSidebarContent}
          </div>
        </aside>

        {/* Right Product Listing Column */}
        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
            <h1 className="text-2xl font-black tracking-tight text-black">
              Browse Products
            </h1>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-black lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
              </button>

              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-black">
                <ArrowDownUp className="h-3.5 w-3.5 text-gray-700" />
                <span>Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(
                      e.target.value as NonNullable<CatalogFilterParams["sort"]>
                    );
                    setPage(1);
                  }}
                  className="cursor-pointer bg-transparent py-1 pr-1 text-xs font-semibold text-black focus:outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {selectedCategories.map((slug) => {
                const cat = CATEGORIES.find((c) => c.slug === slug);
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() =>
                      toggleItem(
                        selectedCategories,
                        slug,
                        setSelectedCategories
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    {cat?.shortName}
                    <X className="h-3 w-3" />
                  </button>
                );
              })}
              {selectedStages.map((stageId) => {
                const stage = LIFECYCLE_STAGES.find((s) => s.id === stageId);
                return (
                  <button
                    key={stageId}
                    type="button"
                    onClick={() =>
                      toggleItem(selectedStages, stageId, setSelectedStages)
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-black"
                  >
                    {stage?.label}
                    <X className="h-3 w-3" />
                  </button>
                );
              })}
              {selectedSafetyTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    toggleItem(
                      selectedSafetyTags,
                      tag,
                      setSelectedSafetyTags
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold text-black"
                >
                  {tag}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-gray-500 underline hover:text-black"
              >
                Clear all
              </button>
            </div>
          )}

          {paginatedResults.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-16 text-center">
              <Filter className="mx-auto h-8 w-8 text-gray-400" />
              <h2 className="mt-3 text-lg font-bold text-black">
                No matching products found
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Try removing a filter or widening your price range.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg bg-black px-5 py-2.5 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedResults.map((product) => (
                <PlpProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 disabled:opacity-40"
              >
                «
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={`rounded-md border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      currentPage === num
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white text-black hover:border-black"
                    }`}
                  >
                    {num}
                  </button>
                )
              )}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 disabled:opacity-40"
              >
                »
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-full flex-col bg-gray-50 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-3">
              <span className="text-sm font-bold text-black">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full p-1 text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              {filterSidebarContent}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
