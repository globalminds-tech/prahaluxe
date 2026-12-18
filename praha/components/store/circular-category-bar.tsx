"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers } from "lucide-react";
import type { Category } from "@/core/domain/entities/category";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { GoldText } from "./gold-text";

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
  // Only display genuine categories from Zoho Books (no hardcoded dummy categories)
  const displayCategories = React.useMemo(() => {
    if (!categories || categories.length === 0) return [];

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug || cat.id,
      imageUrl: resolveCategoryImageUrl(cat),
    }));
  }, [categories]);

  if (displayCategories.length === 0) return null;

  return (
    <section className="w-full pt-4 sm:pt-6 pb-4 sm:pb-8">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Header: Explore Categories in Brand Script & Gold */}
        <div className="relative flex flex-col items-center justify-center text-center mb-4 sm:mb-7">
          <GoldText>Explore Categories</GoldText>
        </div>

        {/* Arched Luxury Category Cards */}
        <Carousel
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            loop: false,
          }}
          className="w-full relative"
        >
          <CarouselContent className="-ml-3 sm:-ml-4 lg:-ml-5">
            {displayCategories.map((category) => {
              const href = `/collections?category=${encodeURIComponent(category.name)}`;

              return (
                <CarouselItem
                  key={category.id}
                  className="pl-3 sm:pl-4 lg:pl-5 basis-[64%] sm:basis-[46%] md:basis-[33.333%] lg:basis-[25%]"
                >
                  <Link
                    href={href}
                    className="group relative block w-full aspect-[4/5] rounded-t-[999px] rounded-b-sm overflow-hidden bg-[#161310] border border-[#C9A87C]/30 hover:border-[#C9A87C]/80 shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-all duration-500 focus:outline-none"
                  >
                    {/* Arch Image */}
                    {category.imageUrl ? (
                      <Image
                        src={category.imageUrl}
                        alt={category.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 64vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1A1612] text-[#C4A25E]/60 group-hover:text-[#E8C77B] transition-colors">
                        <Layers className="w-10 h-10" />
                      </div>
                    )}

                    {/* Moody Obsidian Vignette for Crisp Gold Typography */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(15,13,11,0.12) 0%, rgba(15,13,11,0.22) 42%, rgba(15,13,11,0.82) 76%, rgba(15,13,11,0.96) 100%)",
                      }}
                    />

                    {/* Centered Category Name Only */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col items-center text-center z-10">
                      <h3
                        title={category.name}
                        className="font-serif text-lg sm:text-xl font-medium uppercase tracking-[0.14em] text-[#E8C77B] leading-tight line-clamp-1"
                      >
                        {category.name}
                      </h3>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Previous & Next arrows: Only appear when items overflow screen bounds */}
          <CarouselPrevious
            className="hidden sm:inline-flex inset-y-auto top-[48%] -translate-y-1/2 -left-2 sm:-left-3 lg:-left-4 h-9 w-9 lg:h-10 lg:w-10 rounded-full bg-[#1A1612]/95 backdrop-blur-md border border-[#C9A87C]/40 shadow-md hover:bg-[#C9A87C] hover:text-[#0F0D0B] hover:border-[#C9A87C] text-[#E8C77B] transition-all z-20"
          />
          <CarouselNext
            className="hidden sm:inline-flex inset-y-auto top-[48%] -translate-y-1/2 -right-2 sm:-right-3 lg:-right-4 h-9 w-9 lg:h-10 lg:w-10 rounded-full bg-[#1A1612]/95 backdrop-blur-md border border-[#C9A87C]/40 shadow-md hover:bg-[#C9A87C] hover:text-[#0F0D0B] hover:border-[#C9A87C] text-[#E8C77B] transition-all z-20"
          />
        </Carousel>
      </div>
    </section>
  );
}
