import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard, type StoreProductData } from "./product-card";
import { GoldText } from "./gold-text";
import { SectionHeading } from "./section-heading";

interface FeaturedCarouselProps {
  products: StoreProductData[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
  compact?: boolean;
  darkSurface?: boolean;
  /** Serif maroon title with a lotus divider (the home page look) instead of the gold script */
  maroonTitle?: boolean;
}

export function FeaturedCarousel({
  products,
  title = "Curator's Highlights",
  viewAllHref,
  compact = false,
  darkSurface = false,
  maroonTitle = false,
}: FeaturedCarouselProps) {
  if (products.length === 0) return null;

  return (
    <section className={compact ? "space-y-1.5 sm:space-y-3" : "space-y-2.5 sm:space-y-6"}>
      {/* Header */}
      <div className={`flex flex-col items-center gap-0.5 ${compact ? "mb-1 sm:mb-2.5" : "mb-2 sm:mb-6"}`}>
        {maroonTitle ? (
          <SectionHeading title={title} />
        ) : darkSurface ? (
          <h2 className="font-script text-3xl sm:text-4xl md:text-5xl text-[#F7D174] leading-tight py-1">
            {title}
          </h2>
        ) : (
          <GoldText className={compact ? "!text-2xl sm:!text-3xl md:!text-4xl" : undefined}>
            {title}
          </GoldText>
        )}

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className={`inline-flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-semibold transition-colors shrink-0 ${
              darkSurface
                ? "text-[#F7D174]/90 hover:text-[#FFF0C2]"
                : "text-[#9E7D45] hover:text-[#1C1712]"
            }`}
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </Link>
        )}
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
          containScroll: "trimSnaps",
        }}
        className="w-full relative"
      >
        <CarouselContent className={compact ? "-ml-2 sm:-ml-2.5 lg:-ml-3" : "-ml-2.5 sm:-ml-3 lg:-ml-3.5"}>
          {products.map((product) => (
            <CarouselItem
              key={product.sku}
              className={
                compact
                  ? "pl-2 sm:pl-2.5 lg:pl-3 basis-[33%] sm:basis-[24%] md:basis-[19%] lg:basis-[15%]"
                  : "pl-2.5 sm:pl-3 lg:pl-3.5 basis-[39%] sm:basis-[30%] md:basis-[28.5%] lg:basis-[20%]"
              }
            >
              <ProductCard product={product} darkSurface={darkSurface} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Previous & Next arrows vertically aligned with saree image center */}
        <CarouselPrevious
          className={`hidden sm:inline-flex inset-y-auto top-[40%] -translate-y-1/2 -left-3 sm:-left-4 lg:-left-5 h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full backdrop-blur-md border shadow-md transition-all z-20 ${
            darkSurface
              ? "bg-[#111111]/95 border-[#F7D174]/40 text-[#F7D174] hover:bg-[#F7D174] hover:text-[#111111] hover:border-[#F7D174]"
              : "bg-[#FFFDF8]/95 border-[#D8CEBE] text-[#9E7D45] hover:bg-[#C6A778] hover:text-[#1C1712] hover:border-[#C6A778]"
          }`}
        />
        <CarouselNext
          className={`hidden sm:inline-flex inset-y-auto top-[40%] -translate-y-1/2 -right-3 sm:-right-4 lg:-right-5 h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full backdrop-blur-md border shadow-md transition-all z-20 ${
            darkSurface
              ? "bg-[#111111]/95 border-[#F7D174]/40 text-[#F7D174] hover:bg-[#F7D174] hover:text-[#111111] hover:border-[#F7D174]"
              : "bg-[#FFFDF8]/95 border-[#D8CEBE] text-[#9E7D45] hover:bg-[#C6A778] hover:text-[#1C1712] hover:border-[#C6A778]"
          }`}
        />
      </Carousel>
    </section>
  );
}
