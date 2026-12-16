import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoryVideoCard } from "@/components/store/story-video-card";
import { CircularCategoryBar } from "@/components/store/circular-category-bar";
import { FeaturedCarousel } from "@/components/store/featured-carousel";
import { Footer } from "@/components/store/footer";
import { Header } from "@/components/store/header";
import type { StoreProductData } from "@/components/store/product-card";
import { connection } from "next/server";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";
import { container } from "@/infrastructure/di/container";
import { HeroCarousel } from "@/components/store/hero-carousel";
import { heroBannerRepository } from "@/infrastructure/hero-banner/hero-banner-repository";
import { offerCampaignRepository } from "@/infrastructure/offers/offer-campaign-repository";

export const instant = false;

export const metadata = {
  title: "Praha Luxe — Woven with Tradition, Styled for Today.",
  description:
    "Curated collection of handcrafted Indian sarees, bespoke festive ensembles and heritage textiles. Delivered across India.",
};

/**
 * Normalizes tag strings for consistent multi-tag matching
 * e.g. "New Arrival", "new_arrival", "new-arrival" => "new_arrival"
 * "bestseller", "Best Seller", "best_seller" => "bestseller"
 */
function normalizeTagKey(tag: string): string {
  const compact = tag.toLowerCase().trim().replace(/[\s-_]+/g, "");
  if (compact === "bestseller") return "bestseller";
  if (compact === "newarrival") return "new_arrival";
  if (compact === "limitededition") return "limited_edition";
  return tag.toLowerCase().trim().replace(/[\s-]+/g, "_");
}

function productMatchesTag(productTags: readonly string[], targetKey: string): boolean {
  const targetNorm = normalizeTagKey(targetKey);
  return productTags.some((t) => normalizeTagKey(t) === targetNorm);
}

function formatTagLabel(tagKey: string, originalTag?: string): string {
  if (originalTag && originalTag.trim().length > 0) {
    // If the original tag was "Bridal Wear", preserve capital words
    return originalTag
      .replace(/[_-]+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return tagKey
    .replace(/[_-]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function HomePage() {
  await connection();
  let storeProducts: StoreProductData[] = [];
  let campaigns: import("@/core/domain/entities/offer-campaign").OfferCampaign[] = [];
  let heroBanner: import("@/core/domain/entities/hero-banner").HeroBannerConfig | null = null;
  const categoryRepo = new CategoryRepository();
  const categories = await categoryRepo.list();

  try {
    campaigns = await offerCampaignRepository.list();
    heroBanner = await heroBannerRepository.get();
  } catch (err) {
    console.error("Storefront error loading campaigns or hero banner:", err);
  }

  try {
    const listUseCase = container.listProducts();
    const domainProducts = await listUseCase.execute({ status: "active" });

    storeProducts = domainProducts.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      slug: productSlug(p),
      priceMinor: p.price.minor,
      stock: p.stock,
      primaryImageUrl: p.primaryImageUrl,
      tags: p.tags,
      category: p.category ?? null,
      offer: p.offer
        ? {
          active: p.offer.active,
          type: p.offer.type,
          value:
            p.offer.type === "percent"
              ? p.offer.percent
              : Money.toMajor(p.offer.amount),
          label: p.offer.label,
        }
        : null,
    }));
  } catch (err: unknown) {
    console.error("Storefront error loading products:", err);
  }

  // 1. Primary tag showcases (strict matching, no fallbacks)
  const newArrivals = storeProducts.filter((p) => productMatchesTag(p.tags, "new_arrival"));
  const featured = storeProducts.filter((p) => productMatchesTag(p.tags, "featured"));
  const bestSellers = storeProducts.filter((p) => productMatchesTag(p.tags, "bestseller"));

  // 2. Dynamic tag sections: Any other tags that active products have (e.g. bridal, handcrafted, limited_edition)
  const standardKeys = new Set(["new_arrival", "featured", "bestseller"]);
  const dynamicTagMap = new Map<string, { label: string; products: StoreProductData[] }>();

  for (const product of storeProducts) {
    for (const rawTag of product.tags) {
      const key = normalizeTagKey(rawTag);
      if (!standardKeys.has(key) && key.length > 0) {
        if (!dynamicTagMap.has(key)) {
          const matching = storeProducts.filter((p) => productMatchesTag(p.tags, key));
          if (matching.length > 0) {
            dynamicTagMap.set(key, {
              label: formatTagLabel(key, rawTag),
              products: matching,
            });
          }
        }
      }
    }
  }

  const dynamicTagSections = Array.from(dynamicTagMap.entries()).map(([key, data]) => ({
    key,
    label: data.label,
    products: data.products,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background text-[#E8C77B] selection:bg-primary/20 selection:text-primary">
      {/* 1. STORE HEADER */}
      <Header products={storeProducts} categories={categories} />

      <main className="flex-1">
        {/* 2. HERO CAROUSEL (Edge-to-edge frame matching reference) */}
        <HeroCarousel campaigns={campaigns} heroBanner={heroBanner} />

        {/* 3. CATEGORY SECTION (Immediately attached to the banner with large circles) */}
        <CircularCategoryBar categories={categories} />

        {/* 3.5. THE STORY BEHIND PRAHA LUXE (Compact Full-Width Borderless Section) */}
        <section className="w-full bg-[#0A0806] mt-3 sm:mt-5">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 md:px-14 py-6 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="flex flex-col items-start text-left">
                <h2 className="font-serif italic text-xl sm:text-2xl lg:text-3xl font-semibold tracking-wide text-[#E8C77B] leading-tight">
                  The Story Behind{" "}
                  <span className="not-italic uppercase tracking-[0.06em] text-[#F3D999]">
                    PRAHA LUXE
                  </span>
                </h2>

                {/* Gold Line & Lotus Divider */}
                <div className="flex items-center gap-3 w-full max-w-xs my-2.5">
                  <div className="h-px flex-1 bg-gradient-to-r from-[#C9A87C]/60 to-[#C9A87C]/20" />
                  <svg
                    viewBox="0 0 32 20"
                    className="w-6 h-4 text-[#C9A87C] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M16 2c-2.5 4-2.5 9 0 13 2.5-4 2.5-9 0-13Z" />
                    <path d="M16 15c-4-1.5-7-5-7-9 3.5 1 5.5 3.5 7 9Z" />
                    <path d="M16 15c4-1.5 7-5 7-9-3.5 1-5.5 3.5-7 9Z" />
                    <path d="M16 15c-5.5 0-9.5-2-11-5 3.5 0 7 1.5 11 5Z" />
                    <path d="M16 15c5.5 0 9.5-2 11-5-3.5 0-7 1.5-11 5Z" />
                  </svg>
                  <div className="h-px flex-1 bg-gradient-to-l from-[#C9A87C]/60 to-[#C9A87C]/20" />
                </div>

                <p className="text-xs sm:text-sm text-[#E8DFD3] leading-relaxed font-sans">
                  PRAHA LUXE was founded by friends Smitha Rajesh and Sridevi Sriram, united by a passion for fashion, confidence and individuality. Combining experience in logistics, boutique management, marketing and education, they curate collections that celebrate style, culture and personal expression.
                </p>

                <p className="text-xs sm:text-sm text-[#C4B5A2] leading-relaxed font-sans mt-2.5">
                  Discover thoughtfully selected ethnic wear, western wear, kids&apos; collections, fashion jewellery, accessories and customised return gifts for special moments.
                </p>

                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C9A87C]/65 bg-transparent hover:bg-[#C9A87C] px-5 py-2 text-xs font-medium text-[#E8C77B] hover:text-[#0F0D0B] transition-all duration-300"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Right Framed Video */}
              <StoryVideoCard />
            </div>
          </div>
        </section>

        {/* 5. PRODUCT SHOWCASE SECTIONS */}
        {(newArrivals.length > 0 || featured.length > 0 || bestSellers.length > 0 || dynamicTagSections.length > 0) && (
          <div className="space-y-5 sm:space-y-8 py-6 sm:py-8">
          {/* NEW ARRIVALS */}
          {newArrivals.length > 0 && (
            <section className="container mx-auto px-4 sm:px-6">
              <FeaturedCarousel
                products={newArrivals}
                title="New Arrivals"
                viewAllHref="/collections?tag=new_arrival"
              />
            </section>
          )}

          {/* FEATURED */}
          {featured.length > 0 && (
            <section className="container mx-auto px-4 sm:px-6">
              <FeaturedCarousel
                products={featured}
                title="Featured"
                viewAllHref="/collections?tag=featured"
              />
            </section>
          )}

          {/* BEST SELLERS */}
          {bestSellers.length > 0 && (
            <section className="container mx-auto px-4 sm:px-6">
              <FeaturedCarousel
                products={bestSellers}
                title="Best Sellers"
                viewAllHref="/collections?tag=bestseller"
              />
            </section>
          )}

          {/* DYNAMIC TAG SECTIONS */}
          {dynamicTagSections.map((section) => (
            <section key={section.key} className="container mx-auto px-4 sm:px-6">
              <FeaturedCarousel
                products={section.products}
                title={section.label}
                viewAllHref={`/collections?tag=${encodeURIComponent(section.key)}`}
              />
            </section>
          ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
