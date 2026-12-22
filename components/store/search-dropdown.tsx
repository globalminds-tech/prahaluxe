"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Package, Search, X } from "lucide-react";
import type { StoreProductData } from "./product-card";

interface SearchDropdownProps {
  products: StoreProductData[];
}

export function SearchDropdown({ products }: SearchDropdownProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        const target = e.target as HTMLElement;
        if (
          target.isContentEditable ||
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement
        ) {
          return;
        }
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Filtered results based on query
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // If query is empty, show top 4 featured / new items as suggestions
      return products.slice(0, 4);
    }
    return products.filter((p) => {
      const nameMatch = p.name.toLowerCase().includes(q);
      const skuMatch = p.sku.toLowerCase().includes(q);
      const catMatch = (p.category || "").toLowerCase().includes(q);
      const tagMatch = p.tags.some((t) => t.toLowerCase().includes(q));
      return nameMatch || skuMatch || catMatch || tagMatch;
    });
  }, [products, query]);

  const handleSelect = (slug: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/products/${slug}`);
  };

  const quickCategories = ["Kanchipuram", "Banarasi", "Cotton", "Organza", "Linen"];

  return (
    <div ref={containerRef} className="relative">
      {/* Mobile & Tablet Search Icon Trigger (< 1024px) — Navigates to dedicated /search page */}
      <div className="lg:hidden">
        <Link
          href="/search"
          aria-label="Open search page"
          className="praha-search-field h-10 w-10 rounded-full flex items-center justify-center bg-[#FFFDF8] border border-[#D8CEBE] text-[#1C1712] hover:bg-[#EFE9DC] hover:text-[#9E7D45] transition-colors shadow-2xs active:scale-95"
        >
          <Search className="h-4.5 w-4.5" />
        </Link>
      </div>

      {/* Desktop Search Bar (>= 1024px) */}
      <div
        className={`praha-search-field hidden lg:flex items-center gap-2 h-9 sm:h-10 px-4 rounded-full border transition-all lg:w-52 xl:w-72 focus-within:lg:w-64 focus-within:xl:w-80 ${
          isOpen
            ? "bg-[#FFFDF8] border-[#B5945B] ring-2 ring-[#C6A778]/25 shadow-sm text-[#1C1712]"
            : "bg-[#FFFDF8] border-[#D8CEBE] text-[#1C1712] hover:border-[#B5945B] shadow-2xs"
        }`}
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-[#B5945B]" />
        <input
          ref={inputRef}
          type="search"
          name="search_query"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other"
          aria-autocomplete="none"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (document.activeElement === inputRef.current) {
              setIsOpen(true);
            }
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              setIsOpen(false);
              const target = query.trim() ? `/collections?q=${encodeURIComponent(query.trim())}` : "/collections";
              router.push(target);
            }
          }}
          placeholder="Search for sarees, collections..."
          className="w-full bg-transparent text-xs text-[#1C1712] placeholder:text-[#9E7D45]/75 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="text-neutral-400 hover:text-neutral-700 p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Dropdown Menu attached directly beneath search bar */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm md:w-96 bg-[#FAF6EE] rounded-2xl border border-[#D8CEBE] shadow-xl overflow-hidden z-50 flex flex-col animate-in fade-in-0 zoom-in-95 duration-150">
          {/* Quick Categories Bar (when query is empty) */}
          {!query.trim() && (
            <div className="p-3 border-b border-[#D8CEBE]/70 bg-[#EFE9DC]/60">
              <span className="text-[10px] font-mono text-[#9E7D45] uppercase tracking-wider block mb-2 font-medium">
                Popular Searches
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setQuery(cat);
                      inputRef.current?.focus();
                    }}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0f0f0f] border border-[#2a2a2a]/80 text-[#E2B85C] hover:border-[#E2B85C] hover:text-[#E2B85C] transition-colors shadow-2xs"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          <div className="max-h-[340px] overflow-y-auto divide-y divide-[#332B23]/40 p-1.5 scrollbar-thin">
            <div className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#E2B85C] font-medium">
              {query.trim()
                ? `Results (${filteredProducts.length})`
                : "Suggested Masterweaves"}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-1">
                <p className="text-xs font-medium text-neutral-700">
                  No sarees found for &quot;{query}&quot;
                </p>
                <p className="text-[11px] text-neutral-400">
                  Try searching by weave (e.g. Silk, Banarasi, Cotton) or SKU.
                </p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <button
                  key={product.sku}
                  type="button"
                  onClick={() => handleSelect(product.slug)}
                  className="w-full flex items-center justify-between gap-3 p-2 rounded-xl text-left hover:bg-[#E2B85C]/5 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[#221D17] border border-[#2a2a2a]/80 shrink-0">
                      {product.primaryImageUrl ? (
                        <Image
                          src={product.primaryImageUrl}
                          alt={product.name}
                          fill
                          unoptimized
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#E2B85C]">
                          <Package className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-neutral-800 group-hover:text-[#E2B85C] transition-colors truncate block">
                        {product.name}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-mono text-[9px] text-neutral-400">
                          {product.sku}
                        </span>
                        {product.category && (
                          <span className="text-[10px] text-[#E2B85C] font-medium truncate max-w-[100px]">
                            {product.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 pl-2">
                    <span className="font-mono text-xs font-semibold text-[#E8C77B]">
                      ₹{(product.priceMinor / 100).toLocaleString("en-IN")}
                    </span>
                    {product.offer?.active && (
                      <span className="inline-flex items-center text-[9px] font-semibold text-[#B87333]">
                        {product.offer.label || `${product.offer.value}% OFF`}
                      </span>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Footer of Dropdown */}
          <div className="p-2 border-t border-[#2a2a2a]/60 bg-[#161310] flex items-center justify-between text-[11px] text-[#3d5a5e] px-3">
            <span>Press Esc to close</span>
            <Link
              href={query.trim() ? `/collections?q=${encodeURIComponent(query.trim())}` : "/collections"}
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
              className="font-medium text-[#E2B85C] hover:text-[#E2B85C] hover:underline"
            >
              {query.trim() ? `View all results for "${query.trim()}" →` : "View all collections →"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
