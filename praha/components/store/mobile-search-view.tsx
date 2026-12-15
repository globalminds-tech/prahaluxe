"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Search, X, Package, TrendingUp, Sparkles } from "lucide-react";
import type { StoreProductData } from "./product-card";

interface MobileSearchViewProps {
  products: StoreProductData[];
}

const QUICK_CATEGORIES = [
  "Kanchipuram",
  "Banarasi",
  "Cotton",
  "Organza",
  "Linen",
  "Soft Silk",
  "Kanchi Cotton",
];

export function MobileSearchView({ products }: MobileSearchViewProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Auto-focus search input immediately on page load like Amazon/Flipkart
  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Filtered live results
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Show top 8 available curated sarees when empty
      return products.slice(0, 8);
    }
    return products.filter((p) => {
      const nameMatch = p.name.toLowerCase().includes(q);
      const skuMatch = p.sku.toLowerCase().includes(q);
      const catMatch = (p.category ?? "").toLowerCase().includes(q);
      const tagMatch = p.tags.some((t) => t.toLowerCase().includes(q));
      return nameMatch || skuMatch || catMatch || tagMatch;
    });
  }, [products, query]);

  const handleSearchSubmit = (keyword?: string) => {
    const term = (keyword ?? query).trim();
    if (term) {
      router.push(`/collections?q=${encodeURIComponent(term)}`);
    } else {
      router.push("/collections");
    }
  };

  const handleSelectProduct = (slug: string) => {
    router.push(`/products/${slug}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#30251F] flex flex-col">
      {/* Top Search Bar (Amazon / Flipkart Style) */}
      <header
        className="sticky top-0 z-40 border-b border-[#D5CCBB] px-3 py-2.5 flex items-center gap-2 shadow-xs"
        style={{
          background: "linear-gradient(180deg, #FFFCF5 0%, #F9F4EB 100%)",
        }}
      >
        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="h-10 w-10 flex items-center justify-center rounded-full text-[#073C35] hover:bg-[#073C35]/8 transition-colors shrink-0 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        {/* Input Bar */}
        <div className="flex-1 flex items-center gap-2 h-11 px-3.5 rounded-full bg-white border border-[#073C35]/30 ring-2 ring-[#073C35]/10 shadow-xs focus-within:border-[#073C35] focus-within:ring-[#073C35]/20">
          <Search className="h-4 w-4 text-[#073C35] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            name="q"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearchSubmit();
              }
            }}
            placeholder="Search sarees, SKU, weave, color..."
            className="w-full bg-transparent text-sm text-[#221811] placeholder:text-[#6B5A4A]/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search input"
              className="p-1 rounded-full text-[#6B5A4A] hover:text-[#221811] hover:bg-neutral-100 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Search Action Button */}
        {query.trim() && (
          <button
            type="button"
            onClick={() => handleSearchSubmit()}
            className="px-3 py-1.5 text-xs font-semibold text-[#073C35] hover:bg-[#073C35]/8 rounded-lg shrink-0 transition-colors"
          >
            Search
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Popular Searches Pills */}
        <div className="p-4 border-b border-[#D5CCBB]/50 bg-[#F5EFE3]/40">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#073C35] font-semibold mb-2.5">
            <TrendingUp className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span>Popular Searches</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setQuery(cat);
                  handleSearchSubmit(cat);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#D5CCBB] text-[#30251F] hover:border-[#073C35] hover:text-[#073C35] transition-all shadow-2xs active:scale-95"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Live Matching / Suggested Sarees */}
        <div className="p-3">
          <div className="px-1 py-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#073C35] font-semibold">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#C9A45C]" />
              {query.trim() ? `Matching Sarees (${filteredProducts.length})` : "Suggested Masterweaves"}
            </span>
            {query.trim() && filteredProducts.length > 0 && (
              <button
                type="button"
                onClick={() => handleSearchSubmit()}
                className="text-xs text-[#073C35] font-sans font-medium hover:underline"
              >
                View all &rarr;
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2">
              <p className="text-sm font-semibold text-[#30251F]">
                No sarees found for &quot;{query}&quot;
              </p>
              <p className="text-xs text-[#6B5A4A]">
                Try searching by weave (e.g. Silk, Banarasi, Cotton) or SKU number.
              </p>
              <button
                type="button"
                onClick={() => handleSearchSubmit()}
                className="mt-3 inline-flex items-center px-4 py-2 rounded-xl bg-[#073C35] text-white text-xs font-medium shadow-xs"
              >
                Browse All Collections
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#D5CCBB]/40">
              {filteredProducts.map((product) => (
                <div
                  key={product.sku}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectProduct(product.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSelectProduct(product.slug);
                    }
                  }}
                  className="flex items-center justify-between gap-3 py-3 px-2 rounded-xl hover:bg-[#073C35]/5 active:bg-[#073C35]/10 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#EDE7D8] border border-[#D5CCBB] shrink-0">
                      {product.primaryImageUrl ? (
                        <Image
                          src={product.primaryImageUrl}
                          alt={product.name}
                          fill
                          unoptimized
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#073C35]">
                          <Package className="w-5 h-5" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-semibold text-[#221811] line-clamp-1 block">
                        {product.name}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                        <span className="font-mono text-[10px] text-[#6B5A4A] bg-[#D5CCBB]/30 px-1.5 py-0.2 rounded-xs">
                          {product.sku}
                        </span>
                        {product.category && (
                          <span className="text-[#073C35] font-medium truncate">
                            {product.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 pl-2">
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#221811]">
                      ₹{(product.priceMinor / 100).toLocaleString("en-IN")}
                    </span>
                    {product.offer?.active && (
                      <span className="text-[10px] font-semibold text-[#B87333]">
                        {product.offer.label || `${product.offer.value}% OFF`}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
