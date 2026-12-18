"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, X } from "lucide-react";
import type { Category } from "@/core/domain/entities/category";

interface CircularCategoryBarProps {
  categories?: Category[];
}

/**
 * Fallback cover images mapped by fabric keyword for Zoho categories
 * in case imageUrl is missing on any item.
 */
const FABRIC_IMAGE_MAP: Record<string, string> = {
  kanchipuram: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/kanchipuram-silk-sarees.jpg",
  banarasi: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/banarasi-silk-sarees.jpg",
  cotton: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/cotton-sarees.jpg",
  organza: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/organza-sarees.jpg",
  linen: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/linen-sarees.jpg",
  silk: "https://pub-603a291ba647417fbd757fbd40d1b708.r2.dev/categories/kanchipuram-silk-sarees.jpg",
};

function resolveCategoryImageUrl(category: Category): string | null {
  if (category.imageUrl && category.imageUrl.trim().length > 0) {
    return category.imageUrl;
  }
  const searchKey = `${category.slug || ""} ${category.name || ""}`.toLowerCase();
  for (const [fabric, url] of Object.entries(FABRIC_IMAGE_MAP)) {
    if (searchKey.includes(fabric)) {
      return url;
    }
  }
  return null;
}

export function CircularCategoryBar({ categories = [] }: CircularCategoryBarProps) {
  const [activeCategoryId, setActiveCategoryId] = React.useState<string | null>(null);
  const containerRef = React.useRef<HTMLElement>(null);

  // Only display genuine categories from Zoho Books (no hardcoded dummy categories)
  const displayCategories = React.useMemo(() => {
    if (!categories || categories.length === 0) return [];

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug || cat.id,
      description: cat.description || null,
      parentId: cat.parentId || null,
      imageUrl: resolveCategoryImageUrl(cat),
    }));
  }, [categories]);

  const mainCategories = React.useMemo(
    () => displayCategories.filter((c) => !c.parentId),
    [displayCategories],
  );

  const subCategoriesByParent = React.useMemo(() => {
    const map = new Map<string, typeof displayCategories>();
    for (const cat of displayCategories) {
      if (cat.parentId) {
        const list = map.get(cat.parentId) || [];
        list.push(cat);
        map.set(cat.parentId, list);
      }
    }
    return map;
  }, [displayCategories]);

  React.useEffect(() => {
    if (!activeCategoryId) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveCategoryId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCategoryId(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCategoryId]);

  if (mainCategories.length === 0) return null;

  const activeCategory = activeCategoryId
    ? mainCategories.find((c) => c.id === activeCategoryId) || null
    : null;
  const activeSubCategories = activeCategory
    ? subCategoriesByParent.get(activeCategory.id) || []
    : [];

  return (
    <section ref={containerRef} className="relative w-full pt-1.5 sm:pt-2 pb-2.5 sm:pb-3 bg-[#000000] z-30">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex items-start justify-center gap-4 sm:gap-6 md:gap-8 overflow-x-auto no-scrollbar py-0.5">
          {mainCategories.map((category) => {
            const subs = subCategoriesByParent.get(category.id) || [];
            const hasSubs = subs.length > 0;
            const isOpen = activeCategoryId === category.id;
            const href = `/collections?category=${encodeURIComponent(category.name)}`;

            const circleVisual = (
              <>
                <div
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-[#120F0C] border shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300 flex items-center justify-center p-2 ${
                    isOpen
                      ? "border-[#E8C77B] ring-2 ring-[#E8C77B]/40"
                      : "border-[#C9A87C]/40 group-hover:border-[#E8C77B]"
                  }`}
                >
                  {category.imageUrl ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={category.imageUrl}
                        alt={category.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
                        className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#C4A25E]/60 group-hover:text-[#E8C77B] transition-colors">
                      <Layers className="w-6 h-6" />
                    </div>
                  )}
                </div>
                <span
                  className={`mt-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-center leading-tight line-clamp-1 max-w-[80px] sm:max-w-[96px] transition-colors ${
                    isOpen ? "text-[#E8C77B]" : "text-[#F2E8D5] group-hover:text-[#E8C77B]"
                  }`}
                >
                  {category.name}
                </span>
              </>
            );

            if (hasSubs) {
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(isOpen ? null : category.id)}
                  aria-expanded={isOpen}
                  aria-label={category.name}
                  title={category.name}
                  className="group flex flex-col items-center shrink-0 focus:outline-none cursor-pointer"
                >
                  {circleVisual}
                </button>
              );
            }

            return (
              <Link
                key={category.id}
                href={href}
                aria-label={category.name}
                title={category.name}
                className="group flex flex-col items-center shrink-0 focus:outline-none"
              >
                {circleVisual}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Floating Sub-Categories Card (matching reference mega-card layout) */}
      {activeCategory && activeSubCategories.length > 0 && (
        <div className="absolute left-0 right-0 top-full px-4 sm:px-6 md:px-10 pt-2 z-40">
          <div className="relative max-w-[1060px] mx-auto rounded-2xl bg-[#14100C] border border-[#C9A87C]/35 shadow-[0_24px_60px_rgba(0,0,0,0.88)] p-4 sm:p-6 animate-in fade-in-0 zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setActiveCategoryId(null)}
              aria-label="Close sub-categories"
              className="absolute top-3.5 right-3.5 h-8 w-8 rounded-full bg-[#1E1812] text-[#C9A87C] hover:text-[#E8C77B] hover:bg-[#2A2118] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-5 sm:gap-6 items-stretch">
              {/* Left Featured Collection Panel */}
              <div className="rounded-xl bg-[#090705] border border-[#C9A87C]/20 p-5 sm:p-6 flex flex-col justify-between min-h-[240px]">
                <div>
                  {activeCategory.imageUrl && (
                    <div className="relative w-full h-36 sm:h-40 rounded-lg overflow-hidden bg-[#120F0C] border border-[#C9A87C]/25 mb-4 flex items-center justify-center p-2">
                      <div className="relative w-full h-full">
                        <Image
                          src={activeCategory.imageUrl}
                          alt={activeCategory.name}
                          fill
                          unoptimized
                          sizes="240px"
                          className="object-contain object-center"
                        />
                      </div>
                    </div>
                  )}
                  <span className="inline-block text-[10px] font-cinzel uppercase tracking-[0.22em] text-[#C9A87C]">
                    Featured Collection
                  </span>
                  <h3 className="font-bodoni text-2xl sm:text-3xl font-bold text-[#F2E8D5] mt-1.5 leading-tight">
                    {activeCategory.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C9A87C]/85 mt-2 leading-relaxed line-clamp-2">
                    {activeCategory.description ||
                      `Explore our curated ${activeCategory.name} styles, handcrafted weaves, and signature pieces.`}
                  </p>
                </div>

                <Link
                  href={`/collections?category=${encodeURIComponent(activeCategory.name)}`}
                  onClick={() => setActiveCategoryId(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E8C77B] hover:text-[#F3D999] mt-4 w-fit transition-colors"
                >
                  <span>Explore {activeCategory.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Right Sub-Categories Grid (Circular style matching top category circles) */}
              <div className="flex flex-col justify-center">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C9A87C]/15 border border-[#C9A87C]/35 text-[10px] font-cinzel font-semibold uppercase tracking-[0.18em] text-[#E8C77B]">
                    {activeCategory.name} Sub-Categories
                  </span>
                </div>

                <div className="flex flex-wrap items-start gap-5 sm:gap-7">
                  {activeSubCategories.map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/collections?category=${encodeURIComponent(sub.name)}`}
                      onClick={() => setActiveCategoryId(null)}
                      className="group flex flex-col items-center shrink-0 focus:outline-none"
                    >
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-[#120F0C] border border-[#C9A87C]/40 group-hover:border-[#E8C77B] shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300 flex items-center justify-center p-2">
                        {sub.imageUrl ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={sub.imageUrl}
                              alt={sub.name}
                              fill
                              unoptimized
                              sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
                              className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#C4A25E]/60 group-hover:text-[#E8C77B] transition-colors">
                            <Layers className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <span className="mt-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-[#F2E8D5] group-hover:text-[#E8C77B] text-center leading-tight line-clamp-1 max-w-[80px] sm:max-w-[96px] transition-colors">
                        {sub.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
